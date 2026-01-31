import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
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

// Luma Dream Machine - Videos PROFESIONALES GRATIS
const LUMA_API_KEY = process.env.LUMA_API_KEY;

// Google Gemini - Prompts GRATIS
const genAI = process.env.GEMINI_API_KEY
    ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
    : null;

// ============================================
// API ENDPOINTS
// ============================================

// 1. Crear solicitud de video (GRATIS con Luma)
app.post('/api/videos/create', async (req, res) => {
    try {
        const { prompt, duration = '5s' } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'El prompt es requerido' });
        }

        if (!LUMA_API_KEY) {
            return res.status(500).json({
                error: 'LUMA_API_KEY no configurada',
                help: 'Obtén tu API key gratis en: https://lumalabs.ai/'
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
            message: 'Video en cola. Luma Dream genera videos en 1-2 minutos.'
        });

    } catch (error) {
        console.error('Error creating video:', error);
        res.status(500).json({
            error: 'Error al crear el video',
            details: error.message
        });
    }
});

// Función para generar video con Luma Dream Machine
async function generateVideoAsync(videoId, userPrompt, duration) {
    try {
        let video = await VideoDatabase.getById(videoId);  // 🔥 Firebase
        if (!video) return;

        video.status = 'generating';
        await VideoDatabase.update(videoId, { status: 'generating' });  // 🔥 Firebase

        // Paso 1: Optimizar prompt con Gemini (GRATIS)
        let optimizedPrompt = userPrompt;

        if (genAI) {
            try {
                const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
                const result = await model.generateContent(
                    `Optimiza este prompt para generar un video cinematográfico de ${duration}. 
                    Incluye detalles visuales: composición, iluminación, movimiento de cámara, atmósfera.
                    Hazlo descriptivo pero conciso (máximo 200 caracteres).
                    
                    Prompt original: ${userPrompt}
                    
                    Devuelve SOLO el prompt optimizado, sin explicaciones.`
                );
                optimizedPrompt = result.response.text().trim();
                await VideoDatabase.update(videoId, { optimized_prompt: optimizedPrompt });  // 🔥 Firebase
                console.log('✅ Prompt optimizado con Gemini');
            } catch (e) {
                console.warn('⚠️ Error optimizando prompt con Gemini:', e.message);
            }
        }

        // Paso 2: Generar video con Luma Dream Machine
        console.log(`🎬 Generando video con Luma para: "${videoId}"...`);

        try {
            // Crear generación en Luma
            const lumaResponse = await axios.post(
                'https://api.lumalabs.ai/dream-machine/v1/generations',
                {
                    prompt: optimizedPrompt,
                    aspect_ratio: '16:9',
                    loop: false
                },
                {
                    headers: {
                        'Authorization': `Bearer ${LUMA_API_KEY}`,
                        'Content-Type': 'application/json'
                    }
                }
            );

            const generationId = lumaResponse.data.id;
            console.log(`📝 Luma Generation ID: ${generationId}`);

            // Polling para esperar la generación (cada 10 segundos)
            let attempts = 0;
            const maxAttempts = 30; // 5 minutos máximo
            let completed = false;

            while (attempts < maxAttempts && !completed) {
                await new Promise(resolve => setTimeout(resolve, 10000)); // Esperar 10s

                try {
                    const statusResponse = await axios.get(
                        `https://api.lumalabs.ai/dream-machine/v1/generations/${generationId}`,
                        {
                            headers: {
                                'Authorization': `Bearer ${LUMA_API_KEY}`
                            }
                        }
                    );

                    const state = statusResponse.data.state;
                    console.log(`📊 Estado Luma: ${state}`);

                    if (state === 'completed') {
                        // Video completado - guardar en Firebase
                        await VideoDatabase.update(videoId, {
                            video_url: statusResponse.data.assets.video,
                            status: 'completed'
                        });  // 🔥 Firebase
                        completed = true;
                        console.log(`✅ Video completado: ${statusResponse.data.assets.video}`);
                    } else if (state === 'failed') {
                        throw new Error('Luma generation failed');
                    }
                } catch (pollError) {
                    console.error('Error polling Luma:', pollError.message);
                }

                attempts++;
            }

            if (!completed) {
                throw new Error('Timeout esperando generación de Luma');
            }

            // Paso 3: Generar título con Gemini (GRATIS)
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
                        
                        Devuelve SOLO el título, sin comillas ni explicaciones.`
                    );
                    const title = result.response.text().trim().replace(/["']/g, '');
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

            console.log(`✅ Video completado exitosamente: ${videoId}`);

        } catch (error) {
            console.error('❌ Error generando video con Luma:', error);
            await VideoDatabase.update(videoId, {
                status: 'error',
                error: error.response?.data?.detail || error.message
            });  // 🔥 Firebase
        }

    } catch (error) {
        console.error('Error en generateVideoAsync:', error);
    }
}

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

    const deleted = await VideoDatabase.delete(id);  // 🔥 Firebase

    if (deleted) {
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
            luma: LUMA_API_KEY ? '✅ Configurada' : '❌ No configurada',
            gemini: genAI ? '✅ Configurada' : '⚠️ Opcional',
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║     🌟 AutoVideo AI - LUMA DREAM MACHINE             ║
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
  ║     Luma Dream:   ${LUMA_API_KEY ? '✅ Configurada' : '❌ Falta LUMA_API_KEY'}          ║
  ║     Gemini 2.0:   ${genAI ? '✅ Configurada' : '⚠️  Opcional'}          ║
  ║                                                       ║
  ║  💡 Costo Total: $0 (30 videos/mes GRATIS)           ║
  ║  ⭐ Calidad: PROFESIONAL                             ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);

    if (!LUMA_API_KEY) {
        console.log(`
  ⚠️  IMPORTANTE: Necesitas configurar LUMA_API_KEY
     
     1. Ve a: https://lumalabs.ai/
     2. Crea una cuenta (GRATIS)
     3. Obtén tu API key
     4. Agrégala al archivo .env:
        LUMA_API_KEY=luma_tu_key_aqui
    `);
    }

    if (!genAI) {
        console.log(`
  💡 OPCIONAL: Configura GEMINI_API_KEY para:
     - Prompts optimizados automáticamente
     - Títulos inteligentes para videos
     
     Ya tienes Gemini configurado ✅
    `);
    }
});
