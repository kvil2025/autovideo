# 📁 Estructura del Proyecto AutoVideo AI

## Árbol de Archivos

```
autovideo/
├── 📄 README.md                    # Documentación principal del proyecto
├── 📄 QUICKSTART.md                # Guía de inicio rápido (5 min)
├── 📄 INSTALL.md                   # Guía detallada de instalación
├── 📄 PROMPTS_EXAMPLES.md          # Ejemplos de prompts para videos
│
├── 📄 package.json                 # Dependencias y configuración npm
├── 📄 .env                         # Variables de entorno (API keys)
├── 📄 .env.example                 # Plantilla de variables de entorno
├── 📄 .gitignore                   # Archivos ignorados por git
├── 📄 install.sh                   # Script de instalación automática
│
├── 🔧 server.js                    # Servidor Express + API REST
│
└── 📁 public/                      # Archivos del frontend
    ├── 📄 index.html               # Interfaz principal
    ├── 🎨 styles.css               # Estilos modernos (dark theme)
    └── ⚡ app.js                    # Lógica del frontend
```

---

## 📋 Descripción de Archivos

### Documentación

| Archivo | Propósito | Para quién |
|---------|-----------|------------|
| `README.md` | Documentación completa con características, instalación y uso | Todos |
| `QUICKSTART.md` | Guía paso a paso para empezar en 5 minutos | Principiantes |
| `INSTALL.md` | Solución de problemas de instalación | Si tienes errores |
| `PROMPTS_EXAMPLES.md` | Ejemplos de prompts categorizado por tipo | Creativos |

### Configuración

| Archivo | Propósito |
|---------|-----------|
| `package.json` | Define dependencias: express, cors, dotenv, axios |
| `.env` | Contiene tus API keys (NO compartir) |
| `.env.example` | Plantilla de ejemplo para configuración |
| `.gitignore` | Evita subir archivos sensibles a git |
| `install.sh` | Script bash para instalación automática |

### Backend (Servidor)

| Archivo | Líneas | Propósito |
|---------|--------|-----------|
| `server.js` | ~300 | Servidor Express con 6 endpoints API |

**Endpoints API:**
- `POST /api/videos/create` - Crear nueva solicitud de video
- `GET /api/videos` - Listar todos los videos
- `GET /api/videos/:id/status` - Verificar estado de generación
- `POST /api/videos/:id/publish` - Publicar en YouTube
- `DELETE /api/videos/:id` - Eliminar video
- `GET /` - Servir aplicación frontend

### Frontend (Cliente)

| Archivo | Líneas | Propósito |
|---------|--------|-----------|
| `public/index.html` | ~300 | Estructura HTML con 3 vistas principales |
| `public/styles.css` | ~1200 | Estilos CSS modernos con tema oscuro |
| `public/app.js` | ~400 | Lógica JavaScript del cliente |

**Vistas:**
1. **Dashboard** - Estadísticas y lista de videos
2. **Crear Video** - Formulario para nuevos prompts
3. **Configuración** - Estado de API keys e información

---

## 🔌 Dependencias NPM

```json
{
  "express": "^4.18.2",      // Servidor web
  "cors": "^2.8.5",          // Habilitar CORS
  "dotenv": "^16.3.1",       // Cargar variables .env
  "axios": "^1.6.2"          // Hacer peticiones HTTP
}
```

**Tamaño total instalado**: ~15 MB

---

## 🎨 Características de la UI

### Tema Visual
- 🌙 **Dark Theme** con fondo `#0a0e1a`
- 💜 **Gradientes**: Purple (`#6366f1`) a Violet (`#8b5cf6`)
- ✨ **Glassmorphism** con blur effects
- 🎭 **Animaciones** suaves en hover y transiciones

### Componentes Principales
- 📊 **Stats Cards** - 4 tarjetas con métricas
- 🎬 **Video Cards** - Grid responsive de videos
- 📝 **Form Creator** - Editor de prompts con tips
- 🔔 **Toast Notifications** - Notificaciones animadas
- 🎥 **Video Modal** - Reproductor con acciones

### Responsive
- ✅ Desktop (1400px+)
- ✅ Tablet (768px - 1400px)
- ✅ Mobile (< 768px)

---

## ⚙️ Flujo de Funcionamiento

```
┌─────────────┐
│   Usuario   │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────┐
│  1. Ingresa prompt          │
│     "Un atardecer..."       │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  2. Frontend envía POST     │
│     /api/videos/create      │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  3. Backend llama fal.ai    │
│     Sora2 Pro API           │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  4. Polling cada 10s para   │
│     verificar estado        │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  5. Video completado        │
│     Generar título con AI   │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│  6. Usuario puede:          │
│     - Ver                   │
│     - Descargar             │
│     - Publicar (YouTube)    │
└─────────────────────────────┘
```

---

## 🔑 Integraciones API

### 1. fal.ai (Sora2 Pro) - OBLIGATORIO
- **Propósito**: Generar videos con IA
- **Endpoints**:
  - `POST /fal-ai/sora-2/text-to-video/pro`
  - `GET /fal-ai/sora-2/requests/:id/status`
  - `GET /fal-ai/sora-2/requests/:id`
- **Formato Auth**: `Authorization: Key_YOUR_API_KEY`

### 2. OpenAI - OPCIONAL
- **Propósito**: Generar títulos optimizados para YouTube
- **Endpoint**: `POST /v1/chat/completions`
- **Modelo**: `gpt-3.5-turbo`
- **Formato Auth**: `Authorization: Bearer sk_YOUR_KEY`

### 3. Upload-Post - OPCIONAL
- **Propósito**: Publicar videos en YouTube
- **Endpoint**: `POST /api/upload`
- **Formato Auth**: `Apikey YOUR_API_KEY`
- **Límite gratuito**: 10 videos/mes

---

## 💾 Almacenamiento de Datos

### Estado Actual
- **In-Memory**: Los videos se almacenan en un `Map()` de JavaScript
- **Persistencia**: Los datos se pierden al reiniciar el servidor

### Para Producción (Mejora Futura)
Se recomienda migrar a una base de datos:
- ✅ **SQLite** - Simple, sin servidor adicional
- ✅ **PostgreSQL** - Robusto para producción
- ✅ **MongoDB** - NoSQL, flexible

---

## 🚀 Cómo Ejecutar

### Desarrollo
```bash
npm run dev
# o
node server.js
```

### Producción (Futuro)
```bash
# Agregar a package.json:
"scripts": {
  "start": "NODE_ENV=production node server.js"
}
```

---

## 📊 Métricas del Proyecto

| Métrica | Valor |
|---------|-------|
| **Total archivos** | 13 |
| **Líneas de código** | ~2,000 |
| **Archivos HTML** | 1 |
| **Archivos CSS** | 1 |
| **Archivos JS** | 2 |
| **Documentación** | 4 archivos MD |
| **Dependencias** | 4 paquetes |
| **Tamaño instalado** | ~15 MB |

---

## ✨ Características Técnicas

### Backend
- ✅ RESTful API con Express
- ✅ Manejo de errores robusto
- ✅ CORS habilitado
- ✅ Polling automático de estado
- ✅ Generación de títulos con IA
- ✅ Proxy de descarga de videos

### Frontend
- ✅ Vanilla JavaScript (sin frameworks)
- ✅ Async/Await para peticiones
- ✅ Polling automático cada 10s
- ✅ Toast notifications
- ✅ Modal para preview
- ✅ Manejo de estados (pending/generating/completed)
- ✅ Auto-refresh cada 30s

### UX/UI
- ✅ Diseño responsive
- ✅ Dark theme profesional
- ✅ Animaciones suaves
- ✅ Feedback visual en tiempo real
- ✅ Estados de carga
- ✅ Mensajes de error claros

---

## 🛡️ Seguridad

### Implementado
- ✅ Variables de entorno para API keys
- ✅ `.gitignore` para archivos sensibles
- ✅ Validación de inputs en backend

### Recomendado para Producción
- ⚠️ Rate limiting
- ⚠️ Autenticación de usuarios
- ⚠️ HTTPS
- ⚠️ Sanitización de inputs
- ⚠️ CSRF protection

---

## 🎯 Roadmap Futuro

### Corto Plazo
- [ ] Agregar base de datos (SQLite/PostgreSQL)
- [ ] Sistema de usuarios y autenticación
- [ ] Guardar videos en almacenamiento cloud
- [ ] Edición básica de videos

### Mediano Plazo
- [ ] Plantillas de prompts
- [ ] Biblioteca de música para videos
- [ ] Programación de publicaciones
- [ ] Analytics de visualizaciones

### Largo Plazo
- [ ] Multi-tenancy
- [ ] API pública
- [ ] Integración con más plataformas (TikTok, Instagram)
- [ ] Editor de video avanzado

---

## 🤝 Contribuir

Este es un proyecto base. Puedes:
1. Hacer fork del proyecto
2. Agregar nuevas características
3. Mejorar la UI/UX
4. Optimizar el código
5. Agregar tests

---

**¿Preguntas?** Revisa README.md o QUICKSTART.md
