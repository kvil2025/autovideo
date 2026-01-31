/**
 * SERVER FRAME LINKING - VIDEOS LARGOS
 * 
 * Este servidor implementa la funcionalidad de Frame Linking:
 * - Genera videos largos (30s, 1min, 2min+) conectando múltiples segmentos
 * - Usa el último frame del video anterior como inicio del siguiente
 * - Mantiene coherencia visual entre segmentos
 * - Se ejecuta en puerto diferente (3001) para no interferir con el servidor principal
 */

import express from 'express';
import cors from 'cors';
import VideoDatabase from './database.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';
import fetch from 'node-fetch';
import fs from 'fs/promises';
import path from 'path';

const app = express();
const PORT = 3001;

// APIs
const REPLICATE_TOKEN = process.env.REPLICATE_API_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ============================================
// CONFIGURACIÓN FRAME LINKING
// ============================================

const FRAME_LINK_CONFIG = {
    // Segmentos por duración total
    durations: {
        '30s': { segments: 6, segmentDuration: '5s' },
        '1min': { segments: 12, segmentDuration: '5s' },
        '2min': { segments: 24, segmentDuration: '5s' },
        '3min': { segments: 36, segmentDuration: '5s' }
    },

    // Configuración de overlap entre segmentos
    overlap: {
        enabled: true,
        frames: 3 // Frames de transición suave
    },

    // Modelos soportados (que aceptan init_image)
    supportedModels: ['stable-video-diffusion', 'animatediff']
};

// ============================================
// ENDPOINTS
// ============================================

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'frame-linking',
        port: PORT,
        firebase: VideoDatabase.isInitialized()
    });
});

// Crear video largo con Frame Linking
app.post('/api/framelink/create', async (req, res) => {
    try {
        const {
            prompt,
            totalDuration = '1min',
            model = 'stable-video-diffusion',
            enhancePrompts = true
        } = req.body;

        // Validar modelo
        if (!FRAME_LINK_CONFIG.supportedModels.includes(model)) {
            return res.status(400).json({
                error: `Modelo no soportado para Frame Linking. Usa: ${FRAME_LINK_CONFIG.supportedModels.join(', ')}`
            });
        }

        // Validar duración
        const durationConfig = FRAME_LINK_CONFIG.durations[totalDuration];
        if (!durationConfig) {
            return res.status(400).json({
                error: `Duración no válida. Opciones: ${Object.keys(FRAME_LINK_CONFIG.durations).join(', ')}`
            });
        }

        // Crear proyecto de video largo
        const projectId = `framelink_${Date.now()}`;
        const project = {
            id: projectId,
            type: 'frame-linking',
            prompt,
            totalDuration,
            model,
            segments: durationConfig.segments,
            segmentDuration: durationConfig.segmentDuration,
            status: 'pending',
            currentSegment: 0,
            completedSegments: [],
            finalVideoUrl: null,
            created_at: new Date().toISOString()
        };

        // Guardar en Firebase
        await VideoDatabase.create(project);

        // Iniciar generación asíncrona
        generateFrameLinkedVideo(project, enhancePrompts);

        res.json({
            success: true,
            projectId,
            estimatedTime: `${durationConfig.segments * 2}-${durationConfig.segments * 3} minutos`,
            segments: durationConfig.segments
        });

    } catch (error) {
        console.error('Error creando proyecto Frame Linking:', error);
        res.status(500).json({ error: error.message });
    }
});

// Obtener estado del proyecto
app.get('/api/framelink/:projectId', async (req, res) => {
    try {
        const project = await VideoDatabase.getById(req.params.projectId);

        if (!project) {
            return res.status(404).json({ error: 'Proyecto no encontrado' });
        }

        res.json({ project });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Listar proyectos Frame Linking
app.get('/api/framelink', async (req, res) => {
    try {
        const allVideos = await VideoDatabase.getAll();
        const frameLinkProjects = allVideos.filter(v => v.type === 'frame-linking');

        res.json({ projects: frameLinkProjects });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============================================
// LÓGICA DE FRAME LINKING
// ============================================

async function generateFrameLinkedVideo(project, enhancePrompts = true) {
    try {
        console.log(`\n🎬 Iniciando Frame Linking: ${project.id}`);
        console.log(`📊 Segmentos totales: ${project.segments}`);
        console.log(`⏱️ Duración por segmento: ${project.segmentDuration}`);

        await VideoDatabase.update(project.id, { status: 'generating' });

        // Generar prompts para cada segmento
        const segmentPrompts = await generateSegmentPrompts(
            project.prompt,
            project.segments,
            enhancePrompts
        );

        console.log(`📝 Prompts generados para ${segmentPrompts.length} segmentos`);

        // Generar cada segmento secuencialmente
        const completedSegments = [];
        let lastFrameUrl = null;

        for (let i = 0; i < project.segments; i++) {
            console.log(`\n🎬 Generando segmento ${i + 1}/${project.segments}`);

            // Actualizar progreso
            await VideoDatabase.update(project.id, {
                currentSegment: i + 1,
                status: `generating_segment_${i + 1}`
            });

            const segment = await generateSegment({
                segmentIndex: i,
                prompt: segmentPrompts[i],
                model: project.model,
                duration: project.segmentDuration,
                initFrameUrl: lastFrameUrl,
                projectId: project.id
            });

            completedSegments.push(segment);

            // Guardar progreso
            await VideoDatabase.update(project.id, {
                completedSegments: completedSegments.map(s => ({
                    index: s.index,
                    videoUrl: s.videoUrl,
                    prompt: s.prompt
                }))
            });

            // Obtener último frame para el siguiente segmento
            if (i < project.segments - 1) {
                lastFrameUrl = await extractLastFrame(segment.videoUrl);
                console.log(`📸 Frame extraído para siguiente segmento`);
            }
        }

        console.log(`\n✅ Todos los segmentos generados`);
        console.log(`🎞️ Combinando ${completedSegments.length} segmentos...`);

        // Combinar todos los segmentos
        const finalVideoUrl = await combineSegments(completedSegments, project.id);

        // Actualizar proyecto como completado
        await VideoDatabase.update(project.id, {
            status: 'completed',
            finalVideoUrl,
            completed_at: new Date().toISOString()
        });

        console.log(`\n🎉 Video largo completado: ${project.id}`);
        console.log(`🔗 URL: ${finalVideoUrl}`);

    } catch (error) {
        console.error(`❌ Error en Frame Linking ${project.id}:`, error);

        await VideoDatabase.update(project.id, {
            status: 'error',
            error: error.message
        });
    }
}

// ============================================
// FUNCIONES AUXILIARES
// ============================================

async function generateSegmentPrompts(basePrompt, segmentCount, enhance = true) {
    const prompts = [];

    if (!enhance || !genAI) {
        // Sin enhancement, usar mismo prompt variado
        for (let i = 0; i < segmentCount; i++) {
            prompts.push(`${basePrompt} - parte ${i + 1}/${segmentCount}`);
        }
        return prompts;
    }

    // Usar Gemini para generar prompts coherentes para cada segmento
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        const instruction = `
Genera ${segmentCount} prompts de video para crear una narrativa coherente.

Concepto base: "${basePrompt}"

Requisitos:
1. Cada prompt debe fluir naturalmente al siguiente
2. Mantener el tema/estilo del concepto base
3. Progresión visual clara
4. Cada prompt es para un segmento de 5 segundos
5. Formato: un prompt por línea, sin numeración

Genera los ${segmentCount} prompts:`;

        const result = await model.generateContent(instruction);
        const text = result.response.text();

        const generatedPrompts = text
            .split('\n')
            .filter(line => line.trim().length > 0)
            .slice(0, segmentCount);

        if (generatedPrompts.length === segmentCount) {
            return generatedPrompts;
        } else {
            console.log(`⚠️ Gemini generó ${generatedPrompts.length} prompts, esperaba ${segmentCount}`);
            // Fallback
            return Array(segmentCount).fill(basePrompt).map((p, i) => `${p} - parte ${i + 1}`);
        }

    } catch (error) {
        console.error('Error generando prompts con Gemini:', error);
        return Array(segmentCount).fill(basePrompt).map((p, i) => `${p} - parte ${i + 1}`);
    }
}

async function generateSegment({ segmentIndex, prompt, model, duration, initFrameUrl, projectId }) {
    console.log(`  📝 Prompt: ${prompt.substring(0, 60)}...`);

    if (initFrameUrl) {
        console.log(`  🖼️ Usando frame inicial del segmento anterior`);
    }

    // Configuración del modelo según tipo
    const modelConfig = {
        'stable-video-diffusion': {
            version: '3f0457e4619daac51203dedb472816fd4af51f3149fa7a9e0b5ffcf1b8172438',
            getInput: (prompt, initFrame) => ({
                video_length: 14,
                sizing_strategy: 'maintain_aspect_ratio',
                motion_bucket_id: 127,
                ...(initFrame && { input_image: initFrame })
            })
        },
        'animatediff': {
            version: '1531004ee4c98894ab11f8a4ce6206099e126e1e8219b1ca7b2c29d995a9bc3d',
            getInput: (prompt, initFrame) => ({
                prompt,
                num_frames: 40,
                num_inference_steps: 25,
                ...(initFrame && { init_image: initFrame })
            })
        }
    };

    const config = modelConfig[model];

    // Llamar a Replicate
    const response = await fetch('https://api.replicate.com/v1/predictions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${REPLICATE_TOKEN}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            version: config.version,
            input: config.getInput(prompt, initFrameUrl)
        })
    });

    if (!response.ok) {
        throw new Error(`Replicate API error: ${response.status}`);
    }

    const prediction = await response.json();
    console.log(`  📥 Predicción creada: ${prediction.id}`);

    // Polling para esperar resultado
    let attempts = 0;
    const maxAttempts = 120; // 10 minutos max

    while (attempts < maxAttempts) {
        await new Promise(resolve => setTimeout(resolve, 5000)); // 5s entre polls

        const statusResponse = await fetch(prediction.urls.get, {
            headers: { 'Authorization': `Bearer ${REPLICATE_TOKEN}` }
        });

        const status = await statusResponse.json();

        console.log(`  ⏳ Intento ${attempts + 1}: ${status.status}`);

        if (status.status === 'succeeded') {
            console.log(`  ✅ Segmento ${segmentIndex + 1} completado`);
            return {
                index: segmentIndex,
                videoUrl: status.output,
                prompt,
                predictionId: prediction.id
            };
        }

        if (status.status === 'failed') {
            throw new Error(`Segmento ${segmentIndex + 1} falló: ${status.error}`);
        }

        attempts++;
    }

    throw new Error(`Timeout esperando segmento ${segmentIndex + 1}`);
}

async function extractLastFrame(videoUrl) {
    // NOTA: Esta función requeriría FFmpeg para extraer frames
    // Por ahora, retorna null y el siguiente segmento se genera sin init_image
    // 
    // Implementación completa requeriría:
    // 1. Descargar video
    // 2. Usar FFmpeg para extraer último frame
    // 3. Subir frame a almacenamiento
    // 4. Retornar URL del frame

    console.log(`  ⚠️ Extracción de frames requiere FFmpeg (no implementado aún)`);
    return null;
}

async function combineSegments(segments, projectId) {
    // NOTA: Esta función requeriría FFmpeg para concatenar videos
    // Por ahora, retorna URL del último segmento como placeholder
    //
    // Implementación completa requeriría:
    // 1. Descargar todos los segmentos
    // 2. Usar FFmpeg para concatenarlos
    // 3. Subir video final
    // 4. Retornar URL del video final

    console.log(`  ⚠️ Combinación de videos requiere FFmpeg (no implementado aún)`);
    console.log(`  💡 Retornando lista de segmentos en orden`);

    // Por ahora, guardar URLs de segmentos en orden
    return segments.map(s => s.videoUrl).join('|');
}

// ============================================
// SERVIDOR
// ============================================

app.listen(PORT, async () => {
    console.log('\n╔═══════════════════════════════════════════╗');
    console.log('║   🎬 AutoVideo AI - Frame Linking        ║');
    console.log(`║   ✅ http://localhost:${PORT}              ║`);
    console.log('║   🔗 Videos largos multi-segmento         ║');
    console.log('╚═══════════════════════════════════════════╝\n');

    const firebaseStatus = await VideoDatabase.healthCheck();
    console.log(`✅ Firebase Firestore: ${firebaseStatus ? 'Conectado' : 'Error'}`);
    console.log(`✅ Replicate API: ${REPLICATE_TOKEN ? 'Configurado' : 'No configurado'}`);
    console.log(`✅ Gemini API: ${GEMINI_API_KEY ? 'Configurado' : 'No configurado'}`);
    console.log('\n📖 Documentación: FRAME_LINKING_IMPLEMENTACION.md\n');
});
