# ⚡ Quick Start - AutoVideo AI

**La forma más rápida de empezar a generar videos con IA**

## 🚀 Inicio Rápido (5 minutos)

### 1️⃣ Instalar Dependencias

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo

# Opción A: Usar el instalador automático
./install.sh

# Opción B: Instalación manual
npm install
```

### 2️⃣ Configurar API Key de fal.ai (OBLIGATORIO)

1. Ve a [fal.ai](https://fal.ai/) y crea una cuenta
2. Obtén tu API key desde el dashboard
3. Edita el archivo `.env`:

```bash
nano .env
```

4. Agrega tu API key:

```env
FAL_API_KEY=Key_tu_api_key_aqui
```

**💡 Tip**: La API key comienza con `Key_`

### 3️⃣ Iniciar la Aplicación

```bash
npm run dev
```

Deberías ver:

```
╔═══════════════════════════════════════════════════════╗
║          🎬 AutoVideo AI Server                       ║
║  ✅ Servidor corriendo en http://localhost:3000      ║
╚═══════════════════════════════════════════════════════╝
```

### 4️⃣ Abrir en el Navegador

Abre [http://localhost:3000](http://localhost:3000)

---

## 🎬 Crear tu Primer Video

### Paso 1: Haz clic en "+ Nuevo Video"

### Paso 2: Escribe un prompt

Ejemplo:
```
Un atardecer cinematográfico en las montañas con nubes dramáticas en tonos naranjas y púrpuras, cámara lenta, alta calidad, 4K
```

### Paso 3: Selecciona la duración

- 5 segundos (más rápido)
- 10 segundos (más contenido)

### Paso 4: Haz clic en "Generar Video"

⏳ **Espera 1-3 minutos** mientras se genera

✅ Recibirás una notificación cuando esté listo

---

## 📊 Monitorear tus Videos

El **Dashboard** muestra:

- 📹 **Total Videos**: Todos tus videos
- ⚡ **Generando**: Videos en proceso
- ✅ **Completados**: Listos para descargar
- 🎯 **Publicados**: Subidos a YouTube

---

## 🎥 Ver y Descargar

Cuando un video esté completado:

1. Haz clic en la tarjeta del video
2. Se abrirá un modal con el reproductor
3. Puedes:
   - 👁️ **Ver**: Reproducir el video
   - 📥 **Descargar**: Guardar en tu Mac
   - 🚀 **Publicar**: Subir a YouTube (requiere configuración adicional)

---

## ⚙️ Configuración Opcional

### Títulos Inteligentes con OpenAI (Opcional)

Para que la IA genere títulos optimizados:

1. Obtén una API key de [OpenAI](https://platform.openai.com/)
2. Agrégala al `.env`:

```env
OPENAI_API_KEY=sk-tu_api_key_aqui
```

Sin esto, se generarán títulos básicos automáticamente.

### Publicar en YouTube (Opcional)

Para publicar directamente en YouTube:

1. Crea cuenta en [Upload-Post](https://upload-post.com/)
2. Conecta tu canal de YouTube
3. Obtén tu API key y username
4. Agrégalos al `.env`:

```env
UPLOAD_POST_API_KEY=tu_api_key
UPLOAD_POST_USERNAME=tu_username
```

---

## 🆘 Problemas Comunes

### ❌ "FAL_API_KEY no configurada"

**Solución**: Edita `.env` y agrega tu API key de fal.ai

### ❌ Puerto 3000 en uso

**Solución**: Cambia el puerto en `.env`:

```env
PORT=3001
```

### ❌ Error al instalar dependencias

**Solución**: Consulta `INSTALL.md` para opciones alternativas

---

## 📚 Recursos Adicionales

- 📖 **README.md** - Documentación completa
- 💡 **PROMPTS_EXAMPLES.md** - Ejemplos de prompts efectivos
- 🔧 **INSTALL.md** - Guía de instalación detallada

---

## 🎉 ¡Listo!

Ahora estás listo para crear videos increíbles con IA. 

**Pro Tip**: Revisa `PROMPTS_EXAMPLES.md` para inspirarte con ejemplos de prompts profesionales.

---

**¿Preguntas?** Revisa la documentación completa en README.md
