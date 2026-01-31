# 🎬 AutoVideo AI - Flujo de Comandos y Árbol de Decisiones

## 📋 Línea de Comandos Completa (Instalación y Uso)

### 🚀 Opción 1: Instalación Rápida (Recomendada)

```bash
# Paso 1: Ir al directorio del proyecto
cd /Users/cavila/Downloads/Proyectos_IA/autovideo

# Paso 2: Ejecutar instalador automático
./install.sh

# Paso 3: Iniciar servidor
npm run dev

# Paso 4: Abrir navegador
open http://localhost:3000
```

---

### 🔧 Opción 2: Instalación Manual (Si la Opción 1 falla)

```bash
# Paso 1: Arreglar permisos de npm
sudo chown -R 501:20 "/Users/cavila/.npm"

# Paso 2: Ir al proyecto
cd /Users/cavila/Downloads/Proyectos_IA/autovideo

# Paso 3: Limpiar caché de npm
npm cache clean --force

# Paso 4: Instalar dependencias
npm install

# Paso 5: Verificar instalación
ls -la node_modules/

# Paso 6: Iniciar servidor
npm run dev

# Paso 7: Abrir navegador
open http://localhost:3000
```

---

## 🌳 Árbol de Decisiones Completo

```
┌─────────────────────────────────────┐
│   INICIO: AutoVideo AI              │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ ¿Tienes Node.js instalado?          │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┐
       │                │
     ✅ SÍ            ❌ NO
       │                │
       │                ▼
       │      ┌──────────────────────┐
       │      │ Instalar Node.js     │
       │      │ desde nodejs.org     │
       │      └──────────┬───────────┘
       │                 │
       └─────────────────┘
                         │
                         ▼
┌─────────────────────────────────────┐
│ 1. CONFIGURACIÓN INICIAL            │
│    ✅ Ya hecho:                     │
│    - Código completo                │
│    - FAL_API_KEY configurada        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 2. INSTALAR DEPENDENCIAS            │
│    cd autovideo                     │
│    ./install.sh                     │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┐
       │                │
     ✅ Éxito         ❌ Error
       │                │
       │                ▼
       │      ┌──────────────────────┐
       │      │ Probar instalación   │
       │      │ manual con:          │
       │      │ npm install          │
       │      └──────────┬───────────┘
       │                 │
       └─────────────────┘
                         │
                         ▼
┌─────────────────────────────────────┐
│ 3. INICIAR SERVIDOR                 │
│    npm run dev                      │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┐
       │                │
     ✅ Éxito         ❌ Error
       │                │
       │                ▼
       │      ┌──────────────────────┐
       │      │ ¿Puerto 3000 ocupado?│
       │      └──────────┬───────────┘
       │                 │
       │         ┌───────┴────────┐
       │         │                │
       │       ✅ SÍ            ❌ NO
       │         │                │
       │         ▼                ▼
       │    ┌─────────┐    ┌──────────┐
       │    │ Cambiar │    │ Revisar  │
       │    │ PORT en │    │ logs de  │
       │    │ .env    │    │ error    │
       │    └─────────┘    └──────────┘
       │         │                │
       └─────────┴────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ 4. ABRIR NAVEGADOR                  │
│    http://localhost:3000            │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ 5. USAR LA APLICACIÓN               │
│    Ver flujo de uso abajo ↓         │
└─────────────────────────────────────┘
```

---

## 🎥 Flujo de Generación de Videos (Dentro de la App)

```
┌─────────────────────────────────────┐
│  USUARIO EN LA WEB APP              │
│  http://localhost:3000              │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ DASHBOARD                           │
│ - Ver estadísticas                  │
│ - Ver videos existentes             │
│ - Click "Nuevo Video"               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ FORMULARIO DE CREACIÓN              │
│ 1. Escribir prompt                  │
│    Ejemplo: "Atardecer en montañas  │
│    con nubes dramáticas..."         │
│ 2. Seleccionar duración (5s/10s)    │
│ 3. Click "Generar Video"            │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ FRONTEND → BACKEND                  │
│ POST /api/videos/create             │
│ Body: { prompt, duration }          │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ BACKEND (server.js)                 │
│ 1. Valida prompt                    │
│ 2. Verifica FAL_API_KEY ✅          │
│ 3. Llama a fal.ai API               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ FAL.AI (Sora2 Pro)                  │
│ POST /fal-ai/sora-2/text-to-video   │
│ Headers: Authorization: FAL_API_KEY │
│ Body: { prompt }                    │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ RESPUESTA DE FAL.AI                 │
│ { request_id: "abc123..." }         │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ BACKEND GUARDA EN MEMORIA           │
│ Video: {                            │
│   id, prompt, status: "pending",    │
│   request_id, created_at            │
│ }                                   │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ RESPONDE AL FRONTEND                │
│ { success: true, video: {...} }     │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ FRONTEND MUESTRA EN DASHBOARD       │
│ Estado: ⏳ Pendiente                │
│ Inicia polling automático           │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ POLLING CADA 10 SEGUNDOS            │
│ GET /api/videos/:id/status          │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ BACKEND CONSULTA FAL.AI             │
│ GET /fal-ai/sora-2/requests/:id     │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┐
       │                │
   IN_PROGRESS      COMPLETED
       │                │
       ▼                ▼
┌──────────┐    ┌──────────────────┐
│ Estado:  │    │ 1. Obtiene URL   │
│ ⚡ Gene- │    │    del video     │
│ rando    │    │ 2. Genera título │
└────┬─────┘    │    con IA        │
     │          │ 3. Estado: ✅    │
     │          │    Completado    │
     │          └────────┬─────────┘
     │                   │
     └───────────────────┘
                         │
                         ▼
┌─────────────────────────────────────┐
│ FRONTEND ACTUALIZA DASHBOARD        │
│ - Muestra video en card             │
│ - Botones: Ver, Descargar, Publicar│
│ - Notificación: "Video completado!" │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ USUARIO PUEDE:                      │
└──────────────┬──────────────────────┘
               │
       ┌───────┼────────┬────────┐
       ▼       ▼        ▼        ▼
    ┌─────┐ ┌─────┐ ┌──────┐ ┌──────┐
    │ Ver │ │Down-│ │Publi-│ │Elimi-│
    │video│ │load │ │ car  │ │ nar  │
    └─────┘ └─────┘ └──────┘ └──────┘
       │       │        │        │
       ▼       ▼        ▼        ▼
    Modal   Descarga  YouTube  Borrar
            .mp4      (Upload- 
                      Post API)
```

---

## 🔄 Ciclo de Vida de un Video

```
1. CREACIÓN (0-2s)
   ├─ Usuario escribe prompt
   ├─ Frontend → POST /api/videos/create
   ├─ Backend → fal.ai API
   └─ Video guardado con status: "pending"

2. GENERACIÓN (60-180s)
   ├─ Polling cada 10s
   ├─ Backend consulta fal.ai
   ├─ Status: IN_PROGRESS
   ├─ Frontend muestra: "⚡ Generando"
   └─ Usuario espera 1-3 minutos

3. COMPLETADO (2-5s)
   ├─ fal.ai devuelve status: COMPLETED
   ├─ Backend obtiene URL del video
   ├─ Backend genera título (OpenAI o básico)
   ├─ Video actualizado: status: "completed"
   └─ Frontend muestra: "✅ Completado"

4. ACCIONES DISPONIBLES
   ├─ Ver: Reproduce en modal
   ├─ Descargar: Descarga .mp4
   ├─ Publicar: Sube a YouTube
   └─ Eliminar: Borra de la lista
```

---

## 📡 Endpoints API (Para Desarrolladores)

```bash
# 1. Crear video
curl -X POST http://localhost:3000/api/videos/create \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Un atardecer épico en las montañas",
    "duration": "5s"
  }'

# Respuesta:
# {
#   "success": true,
#   "video": {
#     "id": "1738209123456",
#     "prompt": "Un atardecer...",
#     "status": "pending",
#     "request_id": "abc123..."
#   }
# }

# 2. Verificar estado
curl http://localhost:3000/api/videos/1738209123456/status

# Respuesta (pendiente):
# {
#   "video": {
#     "status": "generating"
#   }
# }

# Respuesta (completado):
# {
#   "video": {
#     "status": "completed",
#     "video_url": "https://...",
#     "title": "Atardecer Épico en las Montañas"
#   }
# }

# 3. Listar todos los videos
curl http://localhost:3000/api/videos

# 4. Publicar en YouTube
curl -X POST http://localhost:3000/api/videos/1738209123456/publish

# 5. Eliminar video
curl -X DELETE http://localhost:3000/api/videos/1738209123456
```

---

## 🔍 Árbol de Decisiones de Errores

```
┌─────────────────────────────────────┐
│ Error al Generar Video              │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┬────────┬────────┐
       ▼                ▼        ▼        ▼
┌──────────┐    ┌──────────┐ ┌──────┐ ┌──────┐
│FAL_API   │    │Prompt    │ │Crédi-│ │Red   │
│KEY error │    │inválido  │ │tos   │ │error │
└────┬─────┘    └────┬─────┘ └──┬───┘ └──┬───┘
     │               │           │        │
     ▼               ▼           ▼        ▼
┌─────────┐    ┌─────────┐ ┌────────┐ ┌──────┐
│Verificar│    │Revisar  │ │Comprar │ │Rein- │
│.env     │    │prompt   │ │créditos│ │tentar│
│API key  │    │y longitud│ │fal.ai  │ │luego │
└─────────┘    └─────────┘ └────────┘ └──────┘
```

---

## ⚙️ Variables de Entorno (.env)

```env
# OBLIGATORIO (Ya configurado ✅)
FAL_API_KEY=c833f986-91c8-4bf3-b3d6-11e6c3145c06:b9a3983ad0e645cfbb8e9e41dbca5e2c

# OPCIONAL - Títulos optimizados
OPENAI_API_KEY=sk-proj-...

# OPCIONAL - Publicar en YouTube
UPLOAD_POST_API_KEY=...
UPLOAD_POST_USERNAME=...

# Configuración del servidor
PORT=3000
```

---

## 📊 Flujo de Datos Completo

```
┌─────────────┐
│   USUARIO   │
│  (Navegador)│
└──────┬──────┘
       │ 1. Escribe prompt
       ▼
┌──────────────────┐
│   FRONTEND       │
│   (app.js)       │
│  - Valida input  │
│  - POST create   │
└──────┬───────────┘
       │ 2. HTTP POST
       ▼
┌──────────────────┐
│   BACKEND        │
│  (server.js)     │
│  - Express API   │
└──────┬───────────┘
       │ 3. HTTP POST
       ▼
┌──────────────────┐
│   FAL.AI API     │
│  (Sora2 Pro)     │
│  - Genera video  │
└──────┬───────────┘
       │ 4. request_id
       ▼
┌──────────────────┐
│   BACKEND        │
│  - Guarda en Map │
│  - Polling loop  │
└──────┬───────────┘
       │ 5. Polling cada 10s
       ▼
┌──────────────────┐
│   FAL.AI API     │
│  - Status check  │
└──────┬───────────┘
       │ 6. COMPLETED + video_url
       ▼
┌──────────────────┐
│   BACKEND        │
│  - Genera título │
│  - Actualiza Map │
└──────┬───────────┘
       │ 7. JSON response
       ▼
┌──────────────────┐
│   FRONTEND       │
│  - Actualiza UI  │
│  - Notificación  │
└──────┬───────────┘
       │ 8. Muestra video
       ▼
┌─────────────┐
│   USUARIO   │
│ - Ve video  │
│ - Descarga  │
└─────────────┘
```

---

## 🎯 Resumen de Comandos Clave

```bash
# INSTALACIÓN (Una sola vez)
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
./install.sh

# INICIAR SERVIDOR (Cada vez que uses la app)
npm run dev

# DETENER SERVIDOR
Ctrl + C

# MODIFICAR CONFIGURACIÓN
nano .env

# VER LOGS DEL SERVIDOR
npm run dev  # Los logs aparecen en la consola

# LIMPIAR Y REINSTALAR
rm -rf node_modules
npm install
```

---

## ✅ Checklist de Inicio

- [x] 1. Código descargado
- [x] 2. FAL_API_KEY configurada en .env
- [ ] 3. Dependencias instaladas (`npm install`)
- [ ] 4. Servidor iniciado (`npm run dev`)
- [ ] 5. Navegador abierto en `http://localhost:3000`
- [ ] 6. Primer video generado

---

**Próximo paso**: Ejecuta `./install.sh` en tu terminal. 🚀
