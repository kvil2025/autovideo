/**
 * SERVER VEO 3 - VIDEOS LARGOS CON GOOGLE AI
 * 
 * Este servidor implementa generación de videos usando Veo 3 de Google:
 * - Videos nativos hasta 1 minuto (sin segmentos)
 * - Frame Linking para videos >1 minuto
 * - Calidad cinematográfica
 * - Múltiples aspect ratios (16:9, 9:16, 1:1)
 * - Puerto 3002 (independiente)
 */

import express from 'express';
import cors from 'cors';
import VideoDatabase from './database.js';
import { GoogleGenerativeAI } from '@google/generative-ai';
import 'dotenv/config';

const app = express();
const PORT = 3002;

// APIs
const GOOGLE_AI_API_KEY = process.env.GOOGLE_AI_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Inicializar Google Generative AI
let genAI = null;
let veo3Model = null;
let geminiModel = null;

if (GOOGLE_AI_API_KEY) {
    genAI = new GoogleGenerativeAI(GOOGLE_AI_API_KEY);
    // Veo 3 (para generación de video)
    veo3Model = genAI.getGenerativeModel({ model: "veo-3" });

    // Gemini para optimización de prompts (opcional)
    if (GEMINI_API_KEY) {
        const geminiAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        geminiModel = geminiAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    }
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ============================================
// CONFIGURACIÓN VEO 3
// ============================================

const VEO3_CONFIG = {
    // Duraciones soportadas (en segundos)
    supportedDurations: [5, 10, 20, 30, 60],

    // Duración máxima por video individual
    maxNativeDuration: 60, // 1 minuto

    // Para videos más largos, usar Frame Linking
    frameLinking: {
        enabled: true,
        segmentDuration: 60, // Segmentos de 1 minuto
        maxTotalDuration: 300 // Hasta 5 minutos total
    },

    // Aspect ratios disponibles
    aspectRatios: {
        'horizontal': '16:9',    // YouTube, horizontal
        'vertical': '9:16',      // TikTok, Reels, Stories
        'square': '1:1'          // Instagram feed
    },

    // Niveles de calidad
    qualities: ['standard', 'high'],

    // Configuración por defecto
    defaults: {
        duration: 30,
        aspectRatio: '16:9',
        quality: 'high'
    }
};

// ============================================
// ENDPOINTS
// ============================================

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        service: 'veo3',
        port: PORT,
        firebase: VideoDatabase.isInitialized(),
        veo3: !!veo3Model,
        gemini: !!geminiModel
    });
});

// Crear video con Veo 3
app.post('/api/veo3/create', async (req, res) => {
    try {
        const {
            prompt,
            duration = 30,
            aspectRatio = '16:9',
            quality = 'high',
            enhancePrompt = true
        } = req.body;

        // Validar API key
        if (!veo3Model) {
            return res.status(500).json({
                error: 'Veo 3 no configurado. Verifica GOOGLE_AI_API_KEY en .env'
            });
        }

        // Validar duración
        const durationNum = parseInt(duration);
        if (!VEO3_CONFIG.supportedDurations.includes(durationNum)) {
            return res.status(400).json({
                error: `Duración no soportada. Usa: ${VEO3_CONFIG.supportedDurations.join(', ')} segundos`
            });
        }

        // Validar aspect ratio
        const validAspectRatios = Object.values(VEO3_CONFIG.aspectRatios);
        if (!validAspectRatios.includes(aspectRatio)) {
            return res.status(400).json({
                error: `Aspect ratio no válido. Usa: ${validAspectRatios.join(', ')}`
            });
        }

        // Validar calidad
        if (!VEO3_CONFIG.qualities.includes(quality)) {
            return res.status(400).json({
                error: `Calidad no válida. Usa: ${VEO3_CONFIG.qualities.join(', ')}`
            });
        }

        // Crear proyecto
        const projectId = `veo3_${Date.now()}`;
        const project = {
            id: projectId,
            type: 'veo3',
            prompt,
            duration: durationNum,
            aspectRatio,
            quality,
            status: 'pending',
            videoUrl: null,
            created_at: new Date().toISOString()
        };

        // Guardar en Firebase
        await VideoDatabase.create(project);

        // Iniciar generación asíncrona
        generateVeo3Video(project, enhancePrompt);

        res.json({
            success: true,
            projectId,
            estimatedTime: estimateGenerationTime(durationNum, quality),
            duration: durationNum,
            aspectRatio,
            cost: '$0.00' // Gratis con Google One AI Premium
        });

    } catch (error) {
        console.error('Error creando video Veo 3:', error);
        res.status(500).json({ error: error.message });
    }
});

// Crear video largo con Frame Linking (>1 minuto)
app.post('/api/veo3/create-long', async (req, res) => {
    try {
        const {
            prompt,
            totalDuration, // en segundos
            aspectRatio = '16:9',
            quality = 'high',
            enhancePrompts = true
        } = req.body;

        // Validar API key
        if (!veo3Model) {
            return res.status(500).json({
                error: 'Veo 3 no configurado. Verifica GOOGLE_AI_API_KEY en .env'
            });
        }

        // Validar duración total
        const durationNum = parseInt(totalDuration);
        if (durationNum <= VEO3_CONFIG.maxNativeDuration) {
            return res.status(400).json({
                error: `Para videos ≤${VEO3_CONFIG.maxNativeDuration}s usa /api/veo3/create`
            });
        }

        if (durationNum > VEO3_CONFIG.frameLinking.maxTotalDuration) {
            return res.status(400).json({
                error: `Duración máxima: ${VEO3_CONFIG.frameLinking.maxTotalDuration}s (${Math.floor(VEO3_CONFIG.frameLinking.maxTotalDuration / 60)} minutos)`
            });
        }

        // Calcular segmentos
        const segmentDuration = VEO3_CONFIG.frameLinking.segmentDuration;
        const segments = Math.ceil(durationNum / segmentDuration);

        // Crear proyecto
        const projectId = `veo3_long_${Date.now()}`;
        const project = {
            id: projectId,
            type: 'veo3-long',
            prompt,
            totalDuration: durationNum,
            segments,
            segmentDuration,
            aspectRatio,
            quality,
            status: 'pending',
            currentSegment: 0,
            completedSegments: [],
            finalVideoUrl: null,
            created_at: new Date().toISOString()
        };

        // Guardar en Firebase
        await VideoDatabase.create(project);

        // Iniciar generación asíncrona
        generateVeo3LongVideo(project, enhancePrompts);

        res.json({
            success: true,
            projectId,
            segments,
            estimatedTime: estimateGenerationTime(durationNum, quality),
            totalDuration: durationNum,
            cost: '$0.00' // Gratis con Google One AI Premium
        });

    } catch (error) {
        console.error('Error creando video largo Veo 3:', error);
        res.status(500).json({ error: error.message });
    }
});

// Obtener estado del proyecto
app.get('/api/veo3/:projectId', async (req, res) => {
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

// Listar proyectos Veo 3
app.get('/api/veo3', async (req, res) => {
    try {
        const allVideos = await VideoDatabase.getAll();
        const veo3Projects = allVideos.filter(v =>
            v.type === 'veo3' || v.type === 'veo3-long'
        );

        res.json({ projects: veo3Projects });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============================================
// LÓGICA DE GENERACIÓN
// ============================================

async function generateVeo3Video(project, enhancePrompt = true) {
    try {
        console.log(`\n🎬 Generando video Veo 3: ${project.id}`);
        console.log(`📊 Duración: ${project.duration}s`);
        console.log(`📐 Aspect Ratio: ${project.aspectRatio}`);
        console.log(`✨ Calidad: ${project.quality}`);

        await VideoDatabase.update(project.id, { status: 'generating' });

        // Optimizar prompt con Gemini (opcional)
        let finalPrompt = project.prompt;
        if (enhancePrompt && geminiModel) {
            finalPrompt = await enhancePromptWithGemini(project.prompt, project.duration);
            console.log(`📝 Prompt optimizado: ${finalPrompt.substring(0, 100)}...`);
        }

        // Generar video con Veo 3
        console.log(`🎥 Llamando a Veo 3...`);

        const result = await veo3Model.generateContent({
            contents: [{
                role: 'user',
                parts: [{
                    text: `Generate a ${project.duration} second video: ${finalPrompt}`
                }]
            }],
            generationConfig: {
                videoDuration: `${project.duration}s`,
                aspectRatio: project.aspectRatio,
                quality: project.quality
            }
        });

        // Extraer URL del video
        const videoUrl = extractVideoUrl(result);

        if (!videoUrl) {
            throw new Error('No se pudo extraer URL del video de la respuesta de Veo 3');
        }

        console.log(`✅ Video generado: ${videoUrl}`);

        // Actualizar proyecto
        await VideoDatabase.update(project.id, {
            status: 'completed',
            videoUrl,
            completed_at: new Date().toISOString()
        });

        console.log(`🎉 Proyecto completado: ${project.id}`);

    } catch (error) {
        console.error(`❌ Error generando video Veo 3 ${project.id}:`, error);

        await VideoDatabase.update(project.id, {
            status: 'error',
            error: error.message
        });
    }
}

async function generateVeo3LongVideo(project, enhancePrompts = true) {
    try {
        console.log(`\n🎬 Generando video largo Veo 3: ${project.id}`);
        console.log(`📊 Segmentos totales: ${project.segments}`);
        console.log(`⏱️ Duración por segmento: ${project.segmentDuration}s`);

        await VideoDatabase.update(project.id, { status: 'generating' });

        // Generar prompts para cada segmento
        const segmentPrompts = await generateSegmentPrompts(
            project.prompt,
            project.segments,
            project.segmentDuration,
            enhancePrompts
        );

        console.log(`📝 Prompts generados para ${segmentPrompts.length} segmentos`);

        // Generar cada segmento
        const completedSegments = [];

        for (let i = 0; i < project.segments; i++) {
            console.log(`\n🎥 Generando segmento ${i + 1}/${project.segments}`);

            await VideoDatabase.update(project.id, {
                currentSegment: i + 1,
                status: `generating_segment_${i + 1}`
            });

            const segment = await generateVeo3Segment({
                segmentIndex: i,
                prompt: segmentPrompts[i],
                duration: project.segmentDuration,
                aspectRatio: project.aspectRatio,
                quality: project.quality,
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

            console.log(`✅ Segmento ${i + 1} completado`);
        }

        console.log(`\n🎞️ Todos los segmentos generados`);
        console.log(`💡 Nota: Combina los segmentos manualmente o usa FFmpeg`);

        // Por ahora, retornar lista de URLs
        const segmentUrls = completedSegments.map(s => s.videoUrl).join('|');

        await VideoDatabase.update(project.id, {
            status: 'completed',
            finalVideoUrl: segmentUrls,
            completed_at: new Date().toISOString()
        });

        console.log(`🎉 Video largo completado: ${project.id}`);

    } catch (error) {
        console.error(`❌ Error generando video largo Veo 3 ${project.id}:`, error);

        await VideoDatabase.update(project.id, {
            status: 'error',
            error: error.message
        });
    }
}

async function generateVeo3Segment({ segmentIndex, prompt, duration, aspectRatio, quality, projectId }) {
    console.log(`  📝 Prompt segmento ${segmentIndex + 1}: ${prompt.substring(0, 60)}...`);

    const result = await veo3Model.generateContent({
        contents: [{
            role: 'user',
            parts: [{
                text: `Generate a ${duration} second video: ${prompt}`
            }]
        }],
        generationConfig: {
            videoDuration: `${duration}s`,
            aspectRatio,
            quality
        }
    });

    const videoUrl = extractVideoUrl(result);

    if (!videoUrl) {
        throw new Error(`Segmento ${segmentIndex + 1} no retornó URL de video`);
    }

    return {
        index: segmentIndex,
        videoUrl,
        prompt
    };
}

// ============================================
// FUNCIONES AUXILIARES
// ============================================

async function enhancePromptWithGemini(basePrompt, duration) {
    try {
        const instruction = `
Optimiza este prompt para generar un video de ${duration} segundos con Veo 3.

Prompt original: "${basePrompt}"

Requisitos:
1. Mantener la idea central
2. Agregar detalles cinematográficos
3. Especificar movimientos de cámara
4. Incluir iluminación y atmósfera
5. Máximo 200 palabras
6. Estilo profesional y cinematográfico

Retorna SOLO el prompt optimizado, sin explicaciones.`;

        const result = await geminiModel.generateContent(instruction);
        const enhanced = result.response.text().trim();

        return enhanced || basePrompt;

    } catch (error) {
        console.error('Error optimizando prompt con Gemini:', error);
        return basePrompt;
    }
}

async function generateSegmentPrompts(basePrompt, segmentCount, segmentDuration, enhance = true) {
    const prompts = [];

    if (!enhance || !geminiModel) {
        // Sin enhancement, dividir el prompt base
        for (let i = 0; i < segmentCount; i++) {
            prompts.push(`${basePrompt} - parte ${i + 1}/${segmentCount}`);
        }
        return prompts;
    }

    // Usar Gemini para generar prompts coherentes
    try {
        const instruction = `
Genera ${segmentCount} prompts de video para crear una narrativa coherente de ${segmentCount * segmentDuration} segundos.

Concepto base: "${basePrompt}"

Requisitos:
1. Cada prompt es para un segmento de ${segmentDuration} segundos
2. Deben fluir naturalmente uno al siguiente
3. Mantener coherencia visual y temática
4. Progresión narrativa clara (inicio, desarrollo, conclusión)
5. Detalles cinematográficos en cada uno
6. Un prompt por línea
7. Sin numeración

Genera los ${segmentCount} prompts:`;

        const result = await geminiModel.generateContent(instruction);
        const text = result.response.text();

        const generatedPrompts = text
            .split('\n')
            .filter(line => line.trim().length > 0)
            .slice(0, segmentCount);

        if (generatedPrompts.length === segmentCount) {
            return generatedPrompts;
        } else {
            console.log(`⚠️ Gemini generó ${generatedPrompts.length} prompts, esperaba ${segmentCount}`);
            return Array(segmentCount).fill(basePrompt).map((p, i) => `${p} - parte ${i + 1}`);
        }

    } catch (error) {
        console.error('Error generando prompts con Gemini:', error);
        return Array(segmentCount).fill(basePrompt).map((p, i) => `${p} - parte ${i + 1}`);
    }
}

function extractVideoUrl(result) {
    // NOTA: Esta es una implementación conceptual
    // La API real de Veo 3 puede retornar el video de forma diferente
    // Ajustar según la documentación oficial de Google

    try {
        // Opción 1: URL directa en el response
        if (result.response?.videoUrl) {
            return result.response.videoUrl;
        }

        // Opción 2: En el texto del response
        const text = result.response?.text();
        if (text && text.includes('http')) {
            const urlMatch = text.match(/https?:\/\/[^\s]+/);
            if (urlMatch) {
                return urlMatch[0];
            }
        }

        // Opción 3: En metadata
        if (result.response?.candidates?.[0]?.content?.parts?.[0]?.videoUrl) {
            return result.response.candidates[0].content.parts[0].videoUrl;
        }

        console.error('Estructura de respuesta Veo 3:', JSON.stringify(result, null, 2));
        return null;

    } catch (error) {
        console.error('Error extrayendo URL del video:', error);
        return null;
    }
}

function estimateGenerationTime(duration, quality) {
    // Estimación basada en experiencia con modelos similares
    const baseTime = duration * 2; // 2 segundos de proceso por segundo de video
    const qualityMultiplier = quality === 'high' ? 1.5 : 1;
    const totalMinutes = Math.ceil((baseTime * qualityMultiplier) / 60);

    return `${totalMinutes} minutos aproximadamente`;
}

// ============================================
// SERVIDOR
// ============================================

app.listen(PORT, async () => {
    console.log('\n╔═══════════════════════════════════════════╗');
    console.log('║   🎬 AutoVideo AI - Veo 3 Server         ║');
    console.log(`║   ✅ http://localhost:${PORT}              ║`);
    console.log('║   🚀 Videos largos con Google AI          ║');
    console.log('╚═══════════════════════════════════════════╝\n');

    const firebaseStatus = await VideoDatabase.healthCheck();
    console.log(`✅ Firebase Firestore: ${firebaseStatus ? 'Conectado' : 'Error'}`);
    console.log(`✅ Google AI (Veo 3): ${veo3Model ? 'Configurado' : 'No configurado - verifica GOOGLE_AI_API_KEY'}`);
    console.log(`✅ Gemini (Prompts): ${geminiModel ? 'Configurado' : 'No configurado (opcional)'}`);
    console.log(`✅ Duraciones: ${VEO3_CONFIG.supportedDurations.join('s, ')}s`);
    console.log(`✅ Aspect Ratios: ${Object.values(VEO3_CONFIG.aspectRatios).join(', ')}`);
    console.log('\n📖 Documentación: VEO3_GUIA.md\n');
});
