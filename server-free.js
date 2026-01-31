import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { HfInference } from '@huggingface/inference';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs/promises';
import VideoDatabase from './database.js';  // 🔥 Firebase Database

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ============================================
// INICIALIZAR APIs GRATUITAS
// ============================================

// Debug: Verificar variables de entorno
console.log('🔍 Debug - Variables de entorno:');
console.log('  HF_TOKEN:', process.env.HF_TOKEN ? `✅ Configurado (${process.env.HF_TOKEN.substring(0, 10)}...)` : '❌ No encontrado');
console.log('  GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? `✅ Configurado (${process.env.GEMINI_API_KEY.substring(0, 10)}...)` : '❌ No encontrado');

// Hugging Face - Videos GRATIS (con nueva URL del router)
const hf = process.env.HF_TOKEN ? new HfInference(process.env.HF_TOKEN, {
    baseUrl: "https://router.huggingface.co"
}) : null;

// Google Gemini - Prompts GRATIS
const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

// ============================================
// API ENDPOINTS
// ============================================

// 1. Crear solicitud de video (GRATIS)
app.post('/api/videos/create', async (req, res) => {
    try {
        const { prompt, duration = '5s' } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'El prompt es requerido' });
        }

        if (!hf) {
            return res.status(500).json({
                error: 'HF_TOKEN no configurada',
                help: 'Obtén tu token gratis en: https://huggingface.co/settings/tokens'
            });
        }

        const videoId = Date.now().toString();

        // Guardar con estado inicial en Firebase
        const videoData = {
            id: videoId,
            prompt,
            duration,
            status: 'pending'
        };

        await VideoDatabase.create(videoData);  // 🔥 Firebase

        // Generar de forma asíncrona
        generateVideoAsync(videoId, prompt, duration);

        res.json({
            success: true,
            video: videoData,
            message: 'Video en cola. Generación gratis puede tomar 2-5 minutos.'
        });

    } catch (error) {
        console.error('Error creating video:', error);
        res.status(500).json({
            error: 'Error al crear el video',
            details: error.message
        });
    }
});

// Función para generar video de forma asíncrona
async function generateVideoAsync(videoId, userPrompt, duration) {
    try {
        let video = await VideoDatabase.getById(videoId);  // 🔥 Firebase
        if (!video) return;

        await VideoDatabase.update(videoId, { status: 'generating' });  // 🔥 Firebase

        // Paso 1: Optimizar prompt con Gemini (GRATIS)
        let optimizedPrompt = userPrompt;

        if (genAI) {
            try {
                const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
                const result = await model.generateContent(
                    `Optimiza y expande este prompt para generar un video de ${duration}. 
          Haz que sea visualmente rico, cinemático y detallado. 
          Incluye: composición, iluminación, movimiento de cámara, atmósfera.
          
          Prompt original: ${userPrompt}
          
          Devuelve SOLO el prompt optimizado, sin explicaciones adicionales.`
                );
                optimizedPrompt = result.response.text().trim();
                await VideoDatabase.update(videoId, { optimized_prompt: optimizedPrompt });  // 🔥 Firebase
                console.log('✅ Prompt optimizado con Gemini');
            } catch (e) {
                console.warn('⚠️ Error optimizando prompt con Gemini:', e.message);
            }
        }

        // Paso 2: Generar video con Hugging Face (GRATIS)
        console.log(`🎬 Generando video para: \"${videoId}\"...`);

        try {
            // Modelo gratuito: Stable Video Diffusion
            const videoBlob = await hf.textToImage({
                model: "ali-vilab/text-to-video-ms-1.7b",
                inputs: optimizedPrompt,
                parameters: {
                    num_frames: duration === '10s' ? 16 : 8,
                    fps: 8
                }
            });

            // Convertir blob a buffer
            const buffer = Buffer.from(await videoBlob.arrayBuffer());

            // Guardar temporalmente
            const filename = `video_${videoId}.mp4`;
            const filepath = join(__dirname, 'temp', filename);

            // Crear directorio temp si no existe
            await fs.mkdir(join(__dirname, 'temp'), { recursive: true });
            await fs.writeFile(filepath, buffer);

            // Actualizar video con URL local en Firebase
            await VideoDatabase.update(videoId, {
                video_url: `/temp/${filename}`,
                file_name: filename,
                status: 'completed'
            });  // 🔥 Firebase

            // Generar título con Gemini (GRATIS)
            if (genAI) {
                try {
                    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
                    const result = await model.generateContent(
                        `Genera un título optimizado para YouTube (máximo 60 caracteres) 
            basado en este prompt de video: ${userPrompt}
            
            El título debe ser:
            - Llamativo y clickeable
            - Con palabras clave relevantes
            - En el mismo idioma que el prompt
            - Sin clickbait excesivo
            
            Devuelve SOLO el título, sin explicaciones.`
                    );
                    const title = result.response.text().trim().replace(/[\"']/g, '');
                    await VideoDatabase.update(videoId, { title });  // 🔥 Firebase
                    console.log('✅ Título generado con Gemini');
                } catch (e) {
                    const fallbackTitle = `Video: ${userPrompt.substring(0, 50)}...`;
                    await VideoDatabase.update(videoId, { title: fallbackTitle });  // 🔥 Firebase
                }
            } else {
                const fallbackTitle = `Video: ${userPrompt.substring(0, 50)}...`;
                await VideoDatabase.update(videoId, { title: fallbackTitle });  // 🔥 Firebase
            }

            console.log(`✅ Video completado: ${videoId}`);

        } catch (error) {
            console.error('❌ Error generando video:', error);
            await VideoDatabase.update(videoId, {
                status: 'error',
                error: error.message
            });  // 🔥 Firebase
        }

    } catch (error) {
        console.error('Error en generateVideoAsync:', error);
    }
}

// Servir archivos temporales de video
app.use('/temp', express.static(join(__dirname, 'temp')));

// 2. Obtener estado del video
app.get('/api/videos/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const video = await VideoDatabase.getById(id);  // 🔥 Firebase

        if (!video) {
            return res.status(404).json({ error: 'Video no encontrado' });
        }

        res.json({ video });

    } catch (error) {
        console.error('Error checking status:', error);
        res.status(500).json({
            error: 'Error al verificar el estado',
            details: error.message
        });
    }
});

// 3. Listar todos los videos
app.get('/api/videos', async (req, res) => {
    const allVideos = await VideoDatabase.getAll();  // 🔥 Firebase (ya ordenado)
    res.json({ videos: allVideos });
});

// 4. Eliminar video
app.delete('/api/videos/:id', async (req, res) => {
    const { id } = req.params;

    const video = await VideoDatabase.getById(id);  // 🔥 Firebase

    if (video) {
        // Eliminar archivo físico si existe
        if (video.file_name) {
            try {
                await fs.unlink(join(__dirname, 'temp', video.file_name));
            } catch (e) {
                console.warn('No se pudo eliminar archivo:', e.message);
            }
        }

        await VideoDatabase.delete(id);  // 🔥 Firebase
        res.json({ success: true });
    } else {
        res.status(404).json({ error: 'Video no encontrado' });
    }
});

// Servir la aplicación
app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Health check
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        apis: {
            huggingface: hf ? '✅ Configurada' : '❌ No configurada',
            gemini: genAI ? '✅ Configurada' : '⚠️ Opcional',
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║          🎬 AutoVideo AI Server - GRATIS              ║
  ║                                                       ║
  ║  ✅ Servidor corriendo en http://localhost:${PORT}      ║
  ║                                                       ║
  ║  📝 API Endpoints:                                    ║
  ║     POST   /api/videos/create   (Crear video)        ║
  ║     GET    /api/videos          (Listar todos)       ║
  ║     GET    /api/videos/:id/status                    ║
  ║     DELETE /api/videos/:id                           ║
  ║     GET    /health              (Estado de APIs)     ║
  ║                                                       ║
  ║  🔑 APIs GRATUITAS:                                  ║
  ║     Hugging Face: ${hf ? '✅ Configurada' : '❌ Falta HF_TOKEN'}          ║
  ║     Gemini:       ${genAI ? '✅ Configurada' : '⚠️  Opcional'}          ║
  ║                                                       ║
  ║  💡 Costo Total: $0 (100% GRATIS)                    ║
  ║  📊 Límite: ~30 videos/día por API key               ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);

    if (!hf) {
        console.log(`
  ⚠️  IMPORTANTE: Necesitas configurar HF_TOKEN
     
     1. Ve a: https://huggingface.co/settings/tokens
     2. Crea un token (GRATIS)
     3. Agrégalo al archivo .env:
        HF_TOKEN=tu_token_aqui
    `);
    }

    if (!genAI) {
        console.log(`
  💡 OPCIONAL: Configura GEMINI_API_KEY para:
     - Prompts optimizados automáticamente
     - Títulos inteligentes para videos
     
     1. Ve a: https://aistudio.google.com/app/apikey
     2. Crea una API key (GRATIS - 2M tokens/día)
     3. Agrégala al archivo .env:
        GEMINI_API_KEY=tu_key_aqui
    `);
    }
});
