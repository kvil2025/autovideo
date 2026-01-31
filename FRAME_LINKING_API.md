# 🔧 FRAME LINKING - API REFERENCE

**Version:** 1.0.0  
**Base URL:** `http://localhost:3001`  
**Para:** Developers & Integrations

---

## 📋 ENDPOINTS

### **1. Health Check**

```http
GET /api/health
```

Verifica el estado del servidor Frame Linking.

**Response 200:**
```json
{
  "status": "ok",
  "service": "frame-linking",
  "port": 3001,
  "firebase": true
}
```

---

### **2. Create Project**

```http
POST /api/framelink/create
```

Crea un nuevo proyecto de video largo.

**Request Body:**
```json
{
  "prompt": string,           // Required: Concepto del video
  "totalDuration": string,    // Required: '30s' | '1min' | '2min' | '3min'
  "model": string,            // Required: 'stable-video-diffusion' | 'animatediff'
  "enhancePrompts": boolean   // Optional: Default true
}
```

**Response 200:**
```json
{
  "success": true,
  "projectId": "framelink_1738531200000",
  "estimatedTime": "24-36 minutos",
  "segments": 12
}
```

**Response 400 - Invalid Model:**
```json
{
  "error": "Modelo no soportado para Frame Linking. Usa: stable-video-diffusion, animatediff"
}
```

**Response 400 - Invalid Duration:**
```json
 {
  "error": "Duración no válida. Opciones: 30s, 1min, 2min, 3min"
}
```

**Example:**
```bash
curl -X POST http://localhost:3001/api/framelink/create \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Epic mountain journey at sunset",
    "totalDuration": "1min",
    "model": "stable-video-diffusion",
    "enhancePrompts": true
  }'
```

---

### **3. Get Project Status**

```http
GET /api/framelink/:projectId
```

Obtiene el estado actual de un proyecto.

**Parameters:**
- `projectId`: ID del proyecto retornado al crear

**Response 200:**
```json
{
  "project": {
    "id": "framelink_1738531200000",
    "type": "frame-linking",
    "prompt": "Epic mountain journey at sunset",
    "totalDuration": "1min",
    "model": "stable-video-diffusion",
    "segments": 12,
    "segmentDuration": "5s",
    "status": "generating_segment_5",
    "currentSegment": 5,
    "completedSegments": [
      {
        "index": 0,
        "videoUrl": "https://replicate.delivery/...",
        "prompt": "Initial valley view with golden hour light"
      },
      {
        "index": 1,
        "videoUrl": "https://replicate.delivery/...",
        "prompt": "Camera rises showing winding trail"
      }
      // ... more segments
    ],
    "finalVideoUrl": null,
    "created_at": "2026-01-31T19:00:00.000Z",
    "completed_at": null,
    "error": null
  }
}
```

**Response 404:**
```json
{
  "error": "Proyecto no encontrado"
}
```

**Status Values:**
- `pending`: Proyecto en cola, aún no empezó
- `generating`: Generando segmentos
- `generating_segment_N`: Generando segmento específico N
- `completed`: Todos los segmentos generados
- `error`: Error durante generación

**Example:**
```bash
curl http://localhost:3001/api/framelink/framelink_1738531200000
```

---

### **4. List All Projects**

```http
GET /api/framelink
```

Lista todos los proyectos Frame Linking del usuario.

**Response 200:**
```json
{
  "projects": [
    {
      "id": "framelink_1738531200000",
      "type": "frame-linking",
      "prompt": "...",
      "status": "completed",
      "segments": 12,
      "created_at": "2026-01-31T19:00:00.000Z"
    },
    {
      "id": "framelink_1738530000000",
      "type": "frame-linking",
      "prompt": "...",
      "status": "generating_segment_8",
      "segments": 24,
      "created_at": "2026-01-31T18:30:00.000Z"
    }
  ]
}
```

**Example:**
```bash
curl http://localhost:3001/api/framelink
```

---

## 📊 DATA MODELS

### **Project Object**

```typescript
interface Project {
  // Identificación
  id: string;                    // framelink_<timestamp>
  type: 'frame-linking';         // Tipo fijo
  
  // Configuración
  prompt: string;                // Concepto original
  totalDuration: string;         // '30s' | '1min' | '2min' | '3min'
  model: string;                 // Modelo usado
  segments: number;              // Número total de segmentos
  segmentDuration: string;       // Duración por segmento (ej: '5s')
  
  // Estado
  status: ProjectStatus;         // Estado actual
  currentSegment: number;        // Segmento en generación (0-based)
  
  // Resultados
  completedSegments: Segment[];  // Segmentos terminados
  finalVideoUrl?: string;        // URL del video final (si disponible)
  
  // Metadata
  created_at: string;            // ISO 8601 timestamp
  completed_at?: string;         // ISO 8601 timestamp
  error?: string;                // Mensaje de error si falló
}

type ProjectStatus = 
  | 'pending'
  | 'generating'
  | `generating_segment_${number}`
  | 'completed'
  | 'error';

interface Segment {
  index: number;                 // 0-based index
  videoUrl: string;              // URL de Replicate
  prompt: string;                // Prompt usado para este segmento
}
```

---

## 🔄 WORKFLOW TÍPICO

### **1. Crear Proyecto**

```javascript
const response = await fetch('http://localhost:3001/api/framelink/create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: "My video concept",
    totalDuration: "1min",
    model: "stable-video-diffusion",
    enhancePrompts: true
  })
});

const { projectId } = await response.json();
```

### **2. Polling de Estado**

```javascript
async function waitForCompletion(projectId) {
  while (true) {
    const response = await fetch(`http://localhost:3001/api/framelink/${projectId}`);
    const { project } = await response.json();
    
    console.log(`Status: ${project.status}`);
    console.log(`Progress: ${project.currentSegment}/${project.segments}`);
    
    if (project.status === 'completed') {
      console.log('Done!', project.finalVideoUrl);
      return project;
    }
    
    if (project.status === 'error') {
      throw new Error(project.error);
    }
    
    // Wait 10 seconds before next poll
    await new Promise(resolve => setTimeout(resolve, 10000));
  }
}

const finalProject = await waitForCompletion(projectId);
```

### **3. Descargar Segmentos**

```javascript
const { project } = await fetch(`http://localhost:3001/api/framelink/${projectId}`)
  .then(r => r.json());

for (const segment of project.completedSegments) {
  console.log(`Segment ${segment.index + 1}: ${segment.videoUrl}`);
  // Download or process segment
}
```

---

## ⚙️ CONFIGURACIÓN

### **Duraciones Disponibles**

```javascript
const DURATIONS = {
  '30s': { segments: 6, segmentDuration: '5s' },
  '1min': { segments: 12, segmentDuration: '5s' },
  '2min': { segments: 24, segmentDuration: '5s' },
  '3min': { segments: 36, segmentDuration: '5s' }
};
```

### **Modelos Soportados**

```javascript
const SUPPORTED_MODELS = [
  'stable-video-diffusion',  // Realista, alta calidad
  'animatediff'              // Artístico, más rápido
];
```

Solo modelos que soporten `init_image`.

---

## 🚨 ERROR HANDLING

### **Error Responses**

Todos los errores siguen el formato:

```json
{
  "error": "Descripción del error"
}
```

### **HTTP Status Codes**

| Code | Meaning | Cuándo ocurre |
|------|---------|---------------|
| 200 | OK | Request exitoso |
| 400 | Bad Request | Parámetros inválidos |
| 404 | Not Found | Proyecto no existe |
| 500 | Server Error | Error interno del servidor |

### **Common Errors**

**Invalid Model:**
```json
{
  "error": "Modelo no soportado para Frame Linking. Usa: stable-video-diffusion, animatediff"
}
```

**Invalid Duration:**
```json
{
  "error": "Duración no válida. Opciones: 30s, 1min, 2min, 3min"
}
```

**Project Not Found:**
```json
{
  "error": "Proyecto no encontrado"
}
```

**Replicate API Error:**
```json
{
  "error": "Replicate API error: 422 - {details}"
}
```

---

## 💡 BEST PRACTICES

### **1. Implement Retry Logic**

```javascript
async function createWithRetry(config, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const response = await fetch('http://localhost:3001/api/framelink/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      
      if (response.ok) {
        return await response.json();
      }
      
      if (response.status >= 500) {
        // Server error, retry
        await new Promise(r => setTimeout(r, 1000 * (i + 1)));
        continue;
      }
      
      // Client error, don't retry
      throw await response.json();
      
    } catch (error) {
      if (i === maxRetries - 1) throw error;
    }
  }
}
```

### **2. Efficient Polling**

```javascript
// Exponential backoff
let pollInterval = 5000; // Start with 5s

async function pollStatus(projectId) {
  const response = await fetch(`http://localhost:3001/api/framelink/${projectId}`);
  const { project } = await response.json();
  
  if (project.status === 'completed' || project.status === 'error') {
    return project;
  }
  
  // Increase interval gradually
  pollInterval = Math.min(pollInterval * 1.2, 30000); // Max 30s
  
  await new Promise(r => setTimeout(r, pollInterval));
  return pollStatus(projectId);
}
```

### **3. Progress Tracking**

```javascript
function calculateProgress(project) {
  const completed = project.completedSegments?.length || 0;
  const total = project.segments;
  
  return {
    percentage: Math.floor((completed / total) * 100),
    completed,
    total,
    remaining: total - completed,
    estimatedTimeRemaining: (total - completed) * 2.5 // ~2.5 min per segment
  };
}
```

---

## 🔐 SECURITY NOTES

### **CORS**

El servidor acepta requests de cualquier origin por defecto.

Para producción, configura CORS:

```javascript
app.use(cors({
  origin: 'https://your-domain.com',
  methods: ['GET', 'POST']
}));
```

### **Rate Limiting**

Actualmente no hay rate limiting implementado.

Recomendado para producción:

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10 // 10 projects per 15 min
});

app.use('/api/framelink/create', limiter);
```

---

## 📈 PERFORMANCE

### **Expected Timings**

| Operation | Time |
|-----------|------|
| Create project | <1s |
| Generate segment (SVD) | 2-3 min |
| Generate segment (AnimateDiff) | 1.5-2.5 min |
| Enhance prompts (Gemini) | 5-10s |
| Combine videos (FFmpeg) | 5-30s |

### **Concurrent Projects**

El servidor procesa proyectos secuencialmente dentro de cada proyecto, pero múltiples proyectos pueden estar activos.

Recomendado: Max 3-5 proyectos simultáneos.

---

## 🧪 TESTING

### **cURL Examples**

```bash
# Create project
curl -X POST http://localhost:3001/api/framelink/create \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Test video","totalDuration":"30s","model":"animatediff"}'

# Get status
curl http://localhost:3001/api/framelink/framelink_1738531200000

# List all
curl http://localhost:3001/api/framelink

# Health check
curl http://localhost:3001/api/health
```

### **JavaScript/Node.js Example**

```javascript
// Full workflow example
async function generateLongVideo() {
  // 1. Create
  const createRes = await fetch('http://localhost:3001/api/framelink/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      prompt: "Beautiful nature timelapse",
      totalDuration: "1min",
      model: "stable-video-diffusion",
      enhancePrompts: true
    })
  });
  
  const { projectId } = await createRes.json();
  console.log(`Created project: ${projectId}`);
  
  // 2. Poll until complete
  let project;
  while (true) {
    await new Promise(r => setTimeout(r, 10000)); // Wait 10s
    
    const statusRes = await fetch(`http://localhost:3001/api/framelink/${projectId}`);
    const data = await statusRes.json();
    project = data.project;
    
    console.log(`Status: ${project.status} (${project.currentSegment}/${project.segments})`);
    
    if (project.status === 'completed') break;
    if (project.status === 'error') throw new Error(project.error);
  }
  
  // 3. Process result
  console.log('Video completed!');
  console.log(`Final URL: ${project.finalVideoUrl}`);
  console.log(`Segments: ${project.completedSegments.length}`);
  
  return project;
}

generateLongVideo().catch(console.error);
```

---

## 📚 ADDITIONAL RESOURCES

- Server code: `server-framelink.js`
- UI code: `public/framelink.html`, `public/framelink-ui.js`
- User guide: `FRAME_LINKING_GUIA.md`
- Technical docs: `FRAME_LINKING_IMPLEMENTACION.md`

---

*API Version 1.0.0 - Last updated: 31 Enero 2026*
