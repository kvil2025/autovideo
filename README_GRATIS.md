# 🎬 AutoVideo AI - 100% GRATUITO

**Genera videos profesionales con IA - Sin Costo Alguno** 💰🚫

[![100% Gratis](https://img.shields.io/badge/Costo-$0-brightgreen)](https://github.com)
[![Videos/día](https://img.shields.io/badge/Videos%2Fdía-30--50-blue)](https://github.com)
[![Accesible](https://img.shields.io/badge/Accesible-Para%20Todos-orange)](https://github.com)

---

## ✨ ¿Qué es AutoVideo AI?

Una plataforma web **100% GRATUITA** que te permite generar videos profesionales usando inteligencia artificial. 

**Sin tarjeta de crédito. Sin pagos. Sin límites ocultos.**

---

## 🌟 Características

- 🎥 **30-50 videos/día GRATIS**
- 🧠 **Prompts optimizados automáticamente** con Google Gemini
- 📝 **Títulos inteligentes** generados por IA
- 📊 **Dashboard moderno** con estadísticas
- 📥 **Descarga ilimitada** de tus videos
- 🎨 **Interfaz premium** con tema oscuro
- 📱 **100% Responsive** (Desktop, Tablet, Mobile)

---

## 💰 Costo

**$0** - Completamente gratis gracias a:
- ✅ Hugging Face Inference API (GRATIS)
- ✅ Google Gemini API (GRATIS)
- ✅ Código open source

---

## 🚀 Instalación Rápida

### Prerrequisitos

- Node.js v16 o superior ([Descargar](https://nodejs.org/))
- Cuenta de Hugging Face (gratis)
- (Opcional) Cuenta de Google para Gemini

### 1. Clonar/Descargar

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
```

### 2. Obtener API Keys GRATUITAS

#### Hugging Face (Obligatorio):
1. Ve a https://huggingface.co/settings/tokens
2. Crea un token Read (gratis)
3. Cópialo

#### Google Gemini (Opcional pero recomendado):
1. Ve a https://aistudio.google.com/app/apikey
2. Crea una API key (gratis - 2M tokens/día)
3. Cópiala

### 3. Configurar

Edita `.env`:

```env
HF_TOKEN=tu_token_de_huggingface
GEMINI_API_KEY=tu_api_key_de_gemini
PORT=3000
```

### 4. Instalar

```bash
# Arreglar permisos si es necesario
sudo chown -R 501:20 "/Users/cavila/.npm"

# Instalar dependencias
npm install
```

### 5. Iniciar

```bash
npm run dev
```

### 6. Usar

Abre: **http://localhost:3000**

---

## 📖 Guía Completa

Lee **[SETUP_GRATIS.md](SETUP_GRATIS.md)** para instrucciones detalladas paso a paso.

---

## 🎬 Cómo Generar un Video

1. **Abre la app** en tu navegador
2. **Click** en "+ Nuevo Video"
3. **Escribe** una descripción:
   ```
   Un atardecer cinematográfico en las montañas con 
   nubes dramáticas, cámara lenta, 4K
   ```
4. **Selecciona** duración (5s o 10s)
5. **Click** "Generar Video"
6. **Espera** 2-5 minutos
7. **¡Listo!** Descarga o comparte

---

## 💡 Ejemplos de Prompts

### Naturaleza
```
Vista aérea de bosque místico con niebla al amanecer, 
rayos de luz filtrandose entre árboles, drone shot, 
cinematográfico
```

### Urbano
```
Ciudad futurista de noche con luces de neón, tráfico 
fluido, lluvia reflejando luces, cyberpunk, 4K
```

### Abstracto
```
Tinta de colores vibrantes (azul, rosa, dorado) 
mezclándose en agua, macro shot, cámara lenta extrema
```

**Más ejemplos:** [PROMPTS_EXAMPLES.md](PROMPTS_EXAMPLES.md)

---

## 📊 Límites Gratuitos

| Recurso | Límite | Renovación |
|---------|--------|------------|
| Videos con Hugging Face | 30-50/día | Diario |
| Prompts con Gemini | 2M tokens/día | Diario |
| Almacenamiento local | Ilimitado | - |
| Descargas | Ilimitadas | - |

**Suficiente para:** Uso personal, prototipos, aprendizaje, pequeños proyectos

---

## 🏗️ Tecnologías

### Backend
- Node.js + Express
- Hugging Face Inference API
- Google Generative AI (Gemini)

### Frontend
- HTML5 + CSS3 + Vanilla JavaScript
- Diseño moderno con glassmorphism
- Animaciones suaves

### IA
- **Videos:** [text-to-video-ms-1.7b](https://huggingface.co/ali-vilab/text-to-video-ms-1.7b)
- **Prompts:** Gemini 1.5 Flash
- **Títulos:** Gemini 1.5 Flash

---

## 📁 Estructura

```
autovideo/
├── public/               # Frontend
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── server-free.js        # Backend GRATIS
├── server.js             # Backend legacy (fal.ai)
├── package.json
├── .env                  # Configuración
├── README_GRATIS.md      # Este archivo
├── SETUP_GRATIS.md       # Guía detallada
└── PROMPTS_EXAMPLES.md   # Ejemplos
```

---

## 🆘 Problemas Comunes

### "HF_TOKEN no configurada"
➡️ Obtén tu token en https://huggingface.co/settings/tokens

### "Error al generar video"
➡️ Revisa que tu token sea válido y el prompt no sea muy largo

### Puerto 3000 ocupado
➡️ Cambia `PORT=3001` en `.env`

---

## 🌍 Misión

**Democratizar la creación de videos con IA**

Creamos esta plataforma para que **CUALQUIER PERSONA**, sin importar su situación económica, pueda:

- 🎓 Aprender sobre IA generativa
- 🎨 Crear contenido para redes sociales
- 💼 Prototipar ideas de negocio
- 🌟 Experimentar sin barreras

---

## 📚 Documentación

- 📖 [Guía de Setup](SETUP_GRATIS.md)
- 💡 [Ejemplos de Prompts](PROMPTS_EXAMPLES.md)
- 🏗️ [Arquitectura](ARQUITECTURA_GRATUITA.md)
- 🔧 [Flujo de Comandos](FLUJO_COMANDOS.md)

---

## 🤝 Contribuir

¿Quieres mejorar AutoVideo AI?

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

MIT License - Úsalo libremente, incluso comercialmente.

---

## 🙏 Agradecimientos

- [Hugging Face](https://huggingface.co/) - Por democratizar la IA
- [Google DeepMind](https://deepmind.google/) - Por Gemini API gratis
- Comunidad open source

---

## 🎯 Roadmap

- [ ] Soporte para más modelos de video
- [ ] Integración con Stability AI
- [ ] Editor de video básico
- [ ] Plantillas de prompts
- [ ] Sistema de usuarios (opcional)
- [ ] PWA para uso offline

---

## 📞 Contacto

**Proyecto:** AutoVideo AI  
**Versión:** 2.0.0 (100% Gratis)  
**Estado:** ✅ Listo para producción

---

## ⭐ Dale una estrella

Si este proyecto te ayudó, considera darle una ⭐ en GitHub.

---

**¡Disfruta generando videos con IA - Totalmente GRATIS! 🎬✨**

```bash
npm run dev
# Abre: http://localhost:3000
# ¡Empieza a crear!
```

---

**Costo: $0 | Videos/día: 30-50 | Accesible para TODOS 🌍**
