# 🎉 GUÍA DE CONFIGURACIÓN - AutoVideo AI 100% GRATIS

## ✨ Bienvenido a la Versión GRATUITA

Esta aplicación es **completamente gratis** gracias a:
- 🎥 **Hugging Face** - Generación de videos gratis
- 🧠 **Google Gemini** - Prompts inteligentes gratis  
- 💰 **Costo Total: $0**

---

## 🚀 Instalación Rápida (5 Pasos)

### **Paso 1: Obtener API Keys GRATUITAS** ⬅️ IMPORTANTE

#### **A. Hugging Face Token (OBLIGATORIO)**

1. Ve a: https://huggingface.co/
2. Crea una cuenta (gratis, solo email)
3. Ve a: https://huggingface.co/settings/tokens
4. Click en "New token"
5. Nombre: `autovideo` 
6. Tipo: `Read`
7. Click "Generate"
8. **Copia el token** (empieza con `hf_...`)

#### **B. Google Gemini API Key (OPCIONAL pero recomendado)**

1. Ve a: https://aistudio.google.com/app/apikey
2. Inicia sesión con tu cuenta de Google
3. Click "Create API Key"
4. Selecciona "Create API key in new project"
5. **Copia la API key** (empieza con `AIza...`)

**Beneficios:**
- ✅ Prompts optimizados automáticamente
- ✅ Títulos profesionales para YouTube
- ✅ 2 millones de tokens GRATIS/día

---

### **Paso 2: Configurar Variables de Entorno**

Edita el archivo `.env`:

```bash
nano .env
```

Pega tus API keys:

```env
# Hugging Face - OBLIGATORIO
HF_TOKEN=hf_tu_token_aqui

# Google Gemini - OPCIONAL (pero recomendado)
GEMINI_API_KEY=AIza_tu_key_aqui

# Server
PORT=3000
```

**Guarda** con `Ctrl+O` y sal con `Ctrl+X`

---

### **Paso 3: Instalar Dependencias**

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo

# Si tienes problemas de permisos
sudo chown -R 501:20 "/Users/cavila/.npm"

# Instalar
npm install
```

Deberías ver:
```
added 60+ packages in 5s
```

---

### **Paso 4: Iniciar el Servidor**

```bash
npm run dev
```

O usa el servidor gratuito:

```bash
node server-free.js
```

Deberías ver:

```
╔═══════════════════════════════════════════════════════╗
║          🎬 AutoVideo AI Server - GRATIS              ║
║  ✅ Servidor corriendo en http://localhost:3000      ║
║  🔑 APIs GRATUITAS:                                  ║
║     Hugging Face: ✅ Configurada                     ║
║     Gemini:       ✅ Configurada                     ║
║  💡 Costo Total: $0 (100% GRATIS)                    ║
╚═══════════════════════════════════════════════════════╝
```

---

### **Paso 5: Abrir en el Navegador**

Abre: **http://localhost:3000**

---

## 🎬 Generar Tu Primer Video GRATIS

1. Click en **"+ Nuevo Video"**

2. Escribe un prompt (ejemplo):
   ```
   Un atardecer épico en las montañas con nubes dramáticas
   ```

3. Selecciona duración: **5s** o **10s**

4. Click **"Generar Video"**

5. Espera 2-5 minutos (es gratis, toma un poco más)

6. ¡Listo! Puedes:
   - 👁️ Ver el video
   - 📥 Descargarlo
   - 🎯 Compartirlo

---

## 📊 Límites Gratuitos

| Servicio | Límite Gratis | Suficiente Para |
|----------|---------------|-----------------|
| **Hugging Face** | ~30-50 videos/día | Uso personal/pequeños proyectos |
| **Gemini** | 2M tokens/día | Miles de prompts |
| **Total Costo** | **$0** | ♾️ Para siempre |

---

## 💡 Tips para Mejores Resultados

### **Escribe Prompts Detallados**

❌ **Malo:**
```
Una montaña
```

✅ **Bueno:**
```
Vista cinematográfica de montañas nevadas al atardecer, 
nubes dramáticas en tonos naranjas y púrpuras, cámara 
lenta travelling hacia adelante, 4K, alta calidad
```

### **Usa Estos Elementos:**

1. **Sujeto**: Qué quieres mostrar
2. **Acción**: Qué está pasando
3. **Iluminación**: golden hour, dramática, suave
4. **Movimiento**: cámara lenta, travelling, drone
5. **Calidad**: cinematográfico, 4K, profesional
6. **Atmósfera**: épico, sereno, mágico

---

## 🆘 Solución de Problemas

### ❌ "HF_TOKEN no configurada"

**Solución:**
1. Obtén tu token en: https://huggingface.co/settings/tokens
2. Agrégalo al `.env`:
   ```
   HF_TOKEN=hf_tu_token_aqui
   ```

---

### ❌ "Error al generar video"

**Posibles causas:**

1. **Prompt muy largo**
   - Solución: Reduce a ~200 caracteres

2. **Modelo ocupado**
   - Solución: Espera 1-2 minutos y reintenta

3. **Token inválido**
   - Solución: Genera un nuevo token en Hugging Face

---

### ❌ Puerto 3000 ocupado

**Solución:**

Cambia el puerto en `.env`:

```env
PORT=3001
```

---

### ❌ "Cannot find module..."

**Solución:**

```bash
rm -rf node_modules
npm install
```

---

## 🔍 Verificar Estado de las APIs

Abre en tu navegador:

```
http://localhost:3000/health
```

Debería responder:

```json
{
  "status": "ok",
  "apis": {
    "huggingface": "✅ Configurada",
    "gemini": "✅ Configurada"
  }
}
```

---

## 🌟 Características GRATIS

### ✅ Lo que puedes hacer SIN PAGAR:

- 🎥 **Generar 30-50 videos/día**
- 🧠 **Prompts optimizados con IA**
- 📝 **Títulos inteligentes automáticos**
- 📥 **Descargar todos tus videos**
- 🗄️ **Guardar historial local**
- 📊 **Dashboard con estadísticas**

### ⏸️ Opcionales (requieren configuración adicional):

- 🚀 **Publicar en YouTube** (Upload-Post - 10 gratis/mes)
- ☁️ **Guardar en la nube** (Cloudflare R2 - 10GB gratis)

---

## 📚 API Keys Gratuitas (Resumen)

| API | Dónde Obtenerla | Es Gratis | Límite |
|-----|-----------------|-----------|--------|
| **Hugging Face** | [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) | ✅ Sí | 30-50/día |
| **Gemini** | [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) | ✅ Sí | 2M tokens/día |

**Costo Total Mensual: $0** 💰

---

## 🎯 Próximos Pasos

1. ✅ **Genera tus primeros videos**
2. ✅ **Experimenta con prompts**
3. ✅ **Comparte con amigos** (es gratis para todos!)
4. ✅ **Revisa `PROMPTS_EXAMPLES.md` para inspiración**

---

## 🌍 Misión: Democratizar la Creación de Videos con IA

Esta aplicación es **100% gratuita** para que **CUALQUIER PERSONA** pueda:

- 🎓 **Aprender** sobre IA generativa
- 🎨 **Crear** contenido para redes sociales
- 💼 **Prototipar** ideas de negocio
- 🌟 **Experimentar** sin barreras económicas

---

## 💬 Soporte

Si tienes problemas:
1. Revisa esta guía
2. Verifica `/health` en el navegador
3. Revisa los logs del servidor
4. Consulta la documentación de:
   - [Hugging Face Docs](https://huggingface.co/docs)
   - [Gemini API Docs](https://ai.google.dev/gemini-api/docs)

---

## 🎉 ¡Listo!

Ya puedes **generar videos con IA completamente GRATIS**.

```bash
# Recordatorio de comandos
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
node server-free.js
# Abrir: http://localhost:3000
```

**¡Disfruta creando! 🚀✨**

---

**Costo Total: $0 | Videos/día: 30-50 | Accesible para TODOS 🌍**
