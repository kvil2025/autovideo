import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory storage (en producción usar una base de datos)
const videos = new Map();

// ============================================
// API ENDPOINTS
// ============================================

// 1. Crear solicitud de video
app.post('/api/videos/create', async (req, res) => {
  try {
    const { prompt, duration = '5s' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'El prompt es requerido' });
    }

    if (!process.env.FAL_API_KEY) {
      return res.status(500).json({ error: 'FAL_API_KEY no configurada' });
    }

    // Llamar a fal.ai para generar el video
    const response = await axios.post(
      'https://queue.fal.run/fal-ai/sora-2/text-to-video/pro',
      {
        prompt: `${prompt}\n\nDuration: ${duration}`
      },
      {
        headers: {
          'Authorization': process.env.FAL_API_KEY,
          'Content-Type': 'application/json'
        }
      }
    );

    const videoId = Date.now().toString();
    const videoData = {
      id: videoId,
      prompt,
      duration,
      status: 'pending',
      request_id: response.data.request_id,
      created_at: new Date().toISOString(),
      video_url: null,
      title: null,
      youtube_url: null
    };

    videos.set(videoId, videoData);

    res.json({
      success: true,
      video: videoData
    });

  } catch (error) {
    console.error('Error creating video:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Error al crear el video',
      details: error.response?.data || error.message
    });
  }
});

// 2. Obtener estado del video
app.get('/api/videos/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const video = videos.get(id);

    if (!video) {
      return res.status(404).json({ error: 'Video no encontrado' });
    }

    // Si ya está completado, devolver el estado guardado
    if (video.status === 'completed') {
      return res.json({ video });
    }

    // Consultar el estado en fal.ai
    const statusResponse = await axios.get(
      `https://queue.fal.run/fal-ai/sora-2/requests/${video.request_id}/status`,
      {
        headers: {
          'Authorization': process.env.FAL_API_KEY
        }
      }
    );

    // Actualizar estado
    if (statusResponse.data.status === 'COMPLETED') {
      video.status = 'completed';

      // Obtener URL del video
      const resultResponse = await axios.get(
        `https://queue.fal.run/fal-ai/sora-2/requests/${video.request_id}`,
        {
          headers: {
            'Authorization': process.env.FAL_API_KEY
          }
        }
      );

      video.video_url = resultResponse.data.video?.url;
      video.file_name = resultResponse.data.video?.file_name;

      // Generar título con IA (Gemini)
      if (process.env.GEMINI_API_KEY) {
        try {
          video.title = await generateTitle(video.prompt);
        } catch (e) {
          video.title = `Video generado: ${video.prompt.substring(0, 50)}...`;
        }
      } else {
        video.title = `Video generado: ${video.prompt.substring(0, 50)}...`;
      }

      videos.set(id, video);
    } else if (statusResponse.data.status === 'IN_PROGRESS') {
      video.status = 'generating';
      videos.set(id, video);
    }

    res.json({ video });

  } catch (error) {
    console.error('Error checking status:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Error al verificar el estado',
      details: error.response?.data || error.message
    });
  }
});

// 3. Listar todos los videos
app.get('/api/videos', (req, res) => {
  const allVideos = Array.from(videos.values()).sort((a, b) =>
    new Date(b.created_at) - new Date(a.created_at)
  );
  res.json({ videos: allVideos });
});

// 4. Generar título con IA (Gemini)
async function generateTitle(prompt) {
  if (!process.env.GEMINI_API_KEY) {
    return `Video: ${prompt.substring(0, 50)}...`;
  }

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{
            text: `Eres un experto en SEO de YouTube especializado en crear títulos atractivos y optimizados.

Genera un título efectivo para un video de YouTube basado en esta descripción: "${prompt}"

PAUTAS:
- Máximo 60 caracteres para evitar truncamiento
- Usa palabras clave relevantes para SEO
- Haz el título llamativo y clickeable
- Evita clickbait excesivo o engañoso
- Considera la audiencia objetivo del contenido
- Usa números, preguntas o palabras poderosas cuando sea apropiado
- IMPORTANTE: Genera el título en el mismo idioma que la descripción

Proporciona SOLO el título, sin explicaciones ni comillas.`
          }]
        }]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.candidates[0].content.parts[0].text.trim().replace(/["']/g, '');
  } catch (error) {
    console.error('Error generating title with Gemini:', error.response?.data || error.message);
    return `Video: ${prompt.substring(0, 50)}...`;
  }
}

// 5. Publicar en YouTube (opcional)
app.post('/api/videos/:id/publish', async (req, res) => {
  try {
    const { id } = req.params;
    const video = videos.get(id);

    if (!video || !video.video_url) {
      return res.status(404).json({ error: 'Video no encontrado o no completado' });
    }

    if (!process.env.UPLOAD_POST_API_KEY || !process.env.UPLOAD_POST_USERNAME) {
      return res.status(500).json({
        error: 'Configuración de Upload-Post no encontrada'
      });
    }

    // Descargar el video
    const videoResponse = await axios.get(video.video_url, {
      responseType: 'arraybuffer'
    });

    // Subir a YouTube via Upload-Post
    const FormData = (await import('form-data')).default;
    const formData = new FormData();
    formData.append('title', video.title || 'Video generado con IA');
    formData.append('user', process.env.UPLOAD_POST_USERNAME);
    formData.append('platform[]', 'youtube');
    formData.append('video', Buffer.from(videoResponse.data), {
      filename: video.file_name || 'video.mp4',
      contentType: 'video/mp4'
    });

    const uploadResponse = await axios.post(
      'https://api.upload-post.com/api/upload',
      formData,
      {
        headers: {
          'Authorization': `Apikey ${process.env.UPLOAD_POST_API_KEY}`,
          ...formData.getHeaders()
        }
      }
    );

    // Actualizar con URL de YouTube
    if (uploadResponse.data.results?.youtube?.video_id) {
      video.youtube_url = `https://youtu.be/${uploadResponse.data.results.youtube.video_id}`;
      videos.set(id, video);
    }

    res.json({
      success: true,
      video,
      upload_result: uploadResponse.data
    });

  } catch (error) {
    console.error('Error publishing:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Error al publicar en YouTube',
      details: error.response?.data || error.message
    });
  }
});

// 6. Eliminar video
app.delete('/api/videos/:id', (req, res) => {
  const { id } = req.params;

  if (videos.has(id)) {
    videos.delete(id);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Video no encontrado' });
  }
});

// Servir la aplicación
app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════╗
  ║                                                       ║
  ║          🎬 AutoVideo AI Server                       ║
  ║                                                       ║
  ║  ✅ Servidor corriendo en http://localhost:${PORT}      ║
  ║                                                       ║
  ║  📝 API Endpoints:                                    ║
  ║     POST   /api/videos/create                         ║
  ║     GET    /api/videos                                ║
  ║     GET    /api/videos/:id/status                     ║
  ║     POST   /api/videos/:id/publish                    ║
  ║     DELETE /api/videos/:id                            ║
  ║                                                       ║
  ║  🔑 Configuración:                                    ║
  ║     FAL_API_KEY: ${process.env.FAL_API_KEY ? '✅ Configurada' : '❌ No configurada'}          ║
  ║     GEMINI_API_KEY: ${process.env.GEMINI_API_KEY ? '✅ Configurada' : '⚠️  Opcional'}       ║
  ║     UPLOAD_POST: ${process.env.UPLOAD_POST_API_KEY ? '✅ Configurada' : '⚠️  Opcional'}          ║
  ║                                                       ║
  ╚═══════════════════════════════════════════════════════╝
  `);
});
