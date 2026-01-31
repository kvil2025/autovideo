import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';
import VideoDatabase from './database.js';

const app = express();
const PORT = process.env.PORT || 3000;

// APIs
const REPLICATE_TOKEN = process.env.REPLICATE_API_TOKEN;
const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Crear video
app.post('/api/videos/create', async (req, res) => {
    try {
        const { prompt, duration = '5s', model = 'zeroscope-v2-xl' } = req.body;

        if (!REPLICATE_TOKEN) {
            return res.status(500).json({
                error: 'Replicate no configurado'
            });
        }

        const videoId = Date.now().toString();
        await VideoDatabase.create({
            id: videoId,
            prompt,
            duration,
            model: model || 'zeroscope-v2-xl',
            status: 'pending'
        });

        generateVideo(videoId, prompt, model, duration);

        res.json({ success: true, videoId });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Configuración de modelos
const MODEL_CONFIG = {
    'zeroscope-v2-xl': {
        version: '9f747673945c62801b13b84701c783929c0ee784e4748ec062204894dda1a351',
        name: 'Zeroscope v2 XL',
        getInput: (prompt, duration) => ({
            prompt,
            num_frames: duration === '5s' ? 24 : 16,
            num_inference_steps: 50
        })
    },
    'animatediff': {
        version: '1531004ee4c98894ab11f8a4ce6206099e126e1e8219b1ca7b2c29d995a9bc3d',
        name: 'AnimateDiff',
        getInput: (prompt, duration) => ({
            prompt,
            num_frames: parseInt(duration) * 8, // 8 fps aprox
            num_inference_steps: 25
        })
    },
    'stable-video-diffusion': {
        version: '3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438',
        name: 'Stable Video Diffusion',
        getInput: (prompt, duration) => ({
            video_length: duration === '5s' ? 14 : 25,
            sizing_strategy: 'maintain_aspect_ratio',
            motion_bucket_id: 127,
            cond_aug: 0.02,
            decoding_t: 14,
            frames_per_second: 6
        })
    },
    'luma-ray': {
        version: 'a4df89636aa88d7a0f1053ea14ba4ab4ec1f9b55bf0c0cd4b4af67ed5aef47b2',
        name: 'Luma Ray',
        getInput: (prompt, duration) => ({
            prompt,
            aspect_ratio: '16:9',
            loop: false
        })
    }
};

async function generateVideo(videoId, prompt, model = 'zeroscope-v2-xl', duration = '5s') {
    try {
        console.log(`🎬 Generando: ${videoId} con ${model}`);

        // Optimizar con Gemini
        let optimized = prompt;
        if (genAI) {
            const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
            const result = await model.generateContent(
                `Optimiza para video: "${prompt}". Solo el prompt optimizado.`
            );
            optimized = result.response.text().trim();
        }

        await VideoDatabase.update(videoId, { status: 'generating' });

        // Obtener configuración del modelo
        const modelConfig = MODEL_CONFIG[model] || MODEL_CONFIG['zeroscope-v2-xl'];
        console.log(`📡 Llamando a Replicate con ${modelConfig.name}...`);

        const response = await fetch('https://api.replicate.com/v1/predictions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${REPLICATE_TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                version: modelConfig.version,
                input: modelConfig.getInput(optimized, duration)
            })
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Replicate API error: ${response.status} - ${error}`);
        }

        const prediction = await response.json();
        console.log('📥 Predicción creada:', prediction.id);

        if (!prediction.urls || !prediction.urls.get) {
            throw new Error('Formato de respuesta de Replicate inválido');
        }

        // Esperar resultado
        let output = null;
        let attempts = 0;
        const maxAttempts = 60; // 5 minutos máx

        while (!output && attempts < maxAttempts) {
            await new Promise(r => setTimeout(r, 5000));
            attempts++;

            const check = await fetch(prediction.urls.get, {
                headers: { 'Authorization': `Bearer ${REPLICATE_TOKEN}` }
            });
            const status = await check.json();

            console.log(`⏳ Intento ${attempts}: ${status.status}`);

            if (status.status === 'succeeded') {
                output = status.output;
            } else if (status.status === 'failed') {
                throw new Error('Generación falló: ' + (status.error || 'Unknown error'));
            }
        }

        if (!output) {
            throw new Error('Timeout esperando resultado');
        }

        await VideoDatabase.update(videoId, {
            status: 'completed',
            video_url: output,
            optimized_prompt: optimized
        });

        console.log('✅ Video completado:', videoId);

    } catch (error) {
        console.error('❌ Error:', error);
        await VideoDatabase.update(videoId, {
            status: 'error',
            error: error.message
        });
    }
}

// Endpoints restantes
app.get('/api/videos/:id/status', async (req, res) => {
    const video = await VideoDatabase.getById(req.params.id);
    res.json({ video: video || null });
});

app.get('/api/videos', async (req, res) => {
    const videos = await VideoDatabase.getAll();
    res.json({ videos });
});

app.delete('/api/videos/:id', async (req, res) => {
    await VideoDatabase.delete(req.params.id);
    res.json({ success: true });
});

app.get('/health', async (req, res) => {
    res.json({
        status: 'ok',
        apis: {
            replicate: REPLICATE_TOKEN ? '✅' : '❌',
            gemini: genAI ? '✅' : '⚠️',
            firebase: await VideoDatabase.healthCheck() ? '✅' : '❌'
        }
    });
});

app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════════╗
  ║   🎬 AutoVideo AI - Replicate             ║
  ║   ✅ http://localhost:${PORT}              ║
  ║   🎯 Google Veo 3.1 Fast                  ║
  ║   💰 $0.03/video                          ║
  ╚═══════════════════════════════════════════╝
  `);
});
