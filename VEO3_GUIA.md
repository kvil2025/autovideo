# 🎬 GUÍA COMPLETA - VEO 3

**Generación de videos largos con Google AI**

---

## 🌟 ¿QUÉ ES VEO 3?

Veo 3 es el modelo de generación de video de última generación de Google AI, incluido en Google One AI Premium. Ofrece:

- ✅ **Calidad cinematográfica** profesional
- ✅ **Videos nativos** hasta 1 minuto sin segmentos
- ✅ **Frame Linking** para videos hasta 5 minutos
- ✅ **Múltiples formatos** (horizontal, vertical, cuadrado)
- ✅ **GRATIS** para usuarios de Google One AI Premium
- ✅ **Optimización automática** de prompts con Gemini

---

## 🚀 INICIO RÁPIDO

### **1. Acceder a la UI:**
```
http://localhost:3002/veo3.html
```

### **2. Crear tu primer video:**

1. Ve a la pestaña "✨ Crear Video"
2. Escribe un prompt detallado
3. Selecciona duración y formato
4. Click en "Generar Video"
5. ¡Espera 2-5 minutos!

---

## 📝 ESCRIBIR PROMPTS EFECTIVOS

### **Estructura recomendada:**

```
[ESCENA] + [DETALLES VISUALES] + [MOVIMIENTO CÁMARA] + [ATMÓSFERA]
```

### **Ejemplos buenos:**

#### **Video Corto (30s) - Paisaje:**
```
Un amanecer dorado sobre montañas nevadas, comenzando con un primer plano de 
pinos cubiertos de escarcha, luego una panorámica lenta revelando el valle 
brumoso abajo, con luz naranja y rosa iluminando las cumbres, atmósfera 
tranquila y cinematográfica
```

#### **Video Largo (2min) - Historia:**
```
La historia de una mariposa desde su capullo: comienza con un primer plano 
del capullo verde en una rama,  transición a la mariposa emergiendo con alas 
húmedas, secuencia de sus alas desplegándose revelando colores vibrantes azules 
y naranjas, finaliza con un vuelo majest so sobre un campo de flores silvestres 
al atardecer, luz suave y cálida, movimientos delicados
```

#### **Video Vertical (60s) - Social Media:**
```
POV de un skateboard bajando una calle urbana colorida, comenzando desde arriba 
mirando hacia las ruedas, acelerando gradualmente, pasando por arte callejero 
vibrante en las paredes, reflejos en charcos, efecto de velocidad con motion 
blur, terminando en un spot iluminado por luces de neón, estilo dinámico y urbano
```

### **❌ Evitar:**

```
❌ "Un video de naturaleza"  (demasiado vago)
❌ "Hacer algo interesante" (sin dirección)
❌ "Video random" (sin concepto)
```

### **✅ Mejorar a:**

```
✅ "Un bosque tropical lluvioso con niebla densa, luz filtrada verde, 
    gotas cayendo en hojas grandes, cámara moviéndose lentamente entre 
    la vegetación, atmósfera misteriosa y húmeda"
```

---

## ⚙️ OPCIONES DE CONFIGURACIÓN

### **1. Tipo de Video:**

#### **Nativo (≤ 1 minuto):**
- ✅ Coherencia visual perfecta
- ✅ Sin costuras ni transiciones
- ✅ Velocidad: 2-5 minutos de generación
- ✅ Ideal para: clips cortos,  demos, social media

**Duraciones disponibles:** 5s, 10s, 20s, 30s, 60s

#### **Largo (Frame Linking):**
- ✅ Hasta 5 minutos
- ✅ Narrativa extendida
- ✅ Segmentos de 60s combinados
- ✅ Ideal para: historias completas, tutoriales, cortometrajes

**Duraciones disponibles:** 1.5min, 2min, 3min, 4min, 5min

---

### **2. Formato (Aspect Ratio):**

| Formato | Uso Ideal | Plataformas |
|---------|-----------|-------------|
| **16:9** | Horizontal | YouTube, Vimeo, TV |
| **9:16** | Vertical | TikTok, Reels, Stories |
| **1:1** | Cuadrado | Instagram Feed, Twitter |

---

### **3. Calidad:**

| Nivel | Tiempo | Mejor Para |
|-------|--------|------------|
| **Standard** | Más rápido | Previews, pruebas, drafts |
| **High** | Más lento | Producción final, publicación |

**Diferencias:**
- **Standard:** Genera en ~60% del tiempo, calidad buena
- **High:** Máxima calidad cinematográfica, vale la espera

---

### **4. Optimización de Prompts:**

**¿Qué hace?**
- Envía tu prompt a Gemini 2.5 Flash
- Gemini lo expande con detalles cinematográficos
- Agrega movimientos de cámara, iluminación, atmósfera
- Mejora coherencia narrativa

**Ejemplo de mejora:**

**Tu prompt original:**
```
Un atardecer en la playa
```

**Prompt optimizado por Gemini:**
```
Una playa tranquila al atardecer con olas suaves rompiendo en la 
arena dorada, cámara panorámica lenta de izquierda a derecha 
revelando el sol color naranja intenso descendiendo hacia el 
horizonte, reflejos brillantes en el agua, siluetas de palmeras 
en primer plano, cielo degradado de naranja a púrpura, atmósfera 
serena y nostálgica, luz cálida envolvente
```

**Recomendación:** ✅ Siempreactivado (es gratuito)

---

## ⏱️ TIEMPOS DE GENERACIÓN

### **Videos Nativos:**

| Duración | Standard | High |
|----------|----------|------|
| 5-10s | 1-2 min | 2-3 min |
| 20-30s | 2-3 min | 3-5 min |
| 60s | 3-5 min | 5-8 min |

### **Videos Largos (Frame Linking):**

| Duración | Segmentos | Standard | High |
|----------|-----------|----------|------|
| 1.5 min | 2 | 6-8 min | 10-16 min |
| 2 min | 2 | 6-10 min | 10-16 min |
| 3 min | 3 | 9-15 min | 15-24 min |
| 5 min | 5 | 15-25 min | 25-40 min |

**Nota:** Tiempos aproximados. Pueden variar según carga del servidor.

---

## 💡 CASOS DE USO

### **1. Contenido para Redes Sociales:**

```
Tipo: Nativo 30s
Formato: 9:16 (vertical)
Calidad: High
Prompt: "POV gopro bajando en snowboard por montaña nevada, 
velocidad creciente, nieve salpicando hacia la cámara, 
árboles pasando rápido a los lados, saltos y trucos, 
luz solar brillante, efecto dinámico y extremo"
```

### **2. Video Explicativo:**

```
Tipo: Largo 2min
Formato: 16:9 (horizontal)
Calidad: High
Optimización: ON
Prompt: "Explicación visual del ciclo del agua: comienza con 
evaporación del océano, vapor subiendo formando nubes blancas, 
nubes oscureciéndose y lloviendo, lluvia cayendo en montañas, 
water fluyendo por ríos de vuelta al océano, animación fluida 
y educativa, colores vibrantes, estilo documental"
```

### **3. B-Roll Cinematográfico:**

```
Tipo: Nativo 60s
Formato: 16:9
Calidad: High
Prompt: "Serie de tomas cinematográficas de una ciudad al 
anochecer: timelapse de nubes moviéndose sobre rascacielos, 
tráfico con luces de coches creando estelas, personas caminando 
en cámara lenta, reflejos en vidrios de edificios, luces de neón 
encendiéndose gradualmente, transiciones suaves, atmósfera urbana 
moderna, grading cinematográfico azul-naranja"
```

---

## 📊 GESTIÓN DE PROYECTOS

### **Ver Estado:**

1. Ve a pestaña "📊 Mis Proyectos"
2. Click en "🔄 Actualizar" para ver progreso

### **Estados posibles:**

| Estado | Significado |
|--------|-------------|
| ⏳ Pendiente | En cola de generación |
| 🎬 Generando | Veo 3 está creando el video |
| 🎬 Segmento X | Generando segmento X (videos largos) |
| ✅ Completado | Listo para ver/descargar |
| ❌ Error | Algo falló (ver detalles) |

### **Ver/Descargar Videos:**

**Videos Nativos:**
- Click en "▶️ Ver Video" para abrir en nueva pestaña
- Click en "💾 Descargar" para guardar localmente

**Videos Largos (Frame Linking):**
- Click en "📹 Ver Segmentos (X)" para ver lista
- Cada segmento es descargable individualmente
- **Próximamente:** Combinación automática con FFmpeg

---

## 🔧 SOLUCIÓN DE PROBLEMAS

### **"Veo 3 no configurado"**

**Causa:** GOOGLE_AI_API_KEY no está en .env

**Solución:**
```bash
# 1. Verificar .env
cat .env | grep GOOGLE_AI_API_KEY

# 2. Si no existe, agregarla:
echo "GOOGLE_AI_API_KEY=AIzaSyBh8053S_tEdhWMVR-R5M840xl85c7JH_U" >> .env

# 3. Reiniciar servidor:
node server-veo3.js
```

---

### **"Error al crear el video"**

**Posibles causas:**
- Prompt demasiado largo (>1000 caracteres)
- Duración no soportada
- API de Google caída

**Solución:**
- Acortar prompt
- Verificar duración seleccionada
- Intentar de nuevo en 5 minutos

---

### **Video largo se quedó en "Segmento X"**

**Causa:** Error generando un segmento específico

**Solución:**
- Esperar 10 minutos (timeout automático)
- Crear nuevo proyecto con prompt diferente
- Verificar logs del servidor: `node server-veo3.js`

---

## 💰 COSTOS

### **Con Google One AI Premium:**
```
✅ Videos nativos: $0.00 (GRATIS)
✅ Videos largos: $0.00 (GRATIS)
✅ Optimización Gemini: $0.00 (GRATIS)
✅ Sin límite mensual*

*Puede tener rate limits (ej: 10-20 videos/día)
```

### **Comparación con Replicate:**

| Servicio | 1 min video | 3 min video |
|----------|-------------|-------------|
| **Veo 3** | $0.00 | $0.00 |
| **Replicate  (Frame Linking)** | $0.72 | $2.16 |

**Ahorro con Veo 3:** 100%

---

## 📚 RECURSOS ADICIONALES

### **Documentación:**
- [Google AI Studio](https://aistudio.google.com)
- [Veo 3 Docs](https://ai.google.dev/gemini-api/docs)
- [Gemini API](https://ai.google.dev)

### **Archivos locales:**
- `VEO3_PASO1_COMPLETADO.md` - Setup inicial
- `VEO3_PASO2_COMPLETADO.md` - Servidor
- `VEO3_PASO3_COMPLETADO.md` - UI (este archivo)

### **Otras UIs del proyecto:**
- Videos Cortos: `http://localhost:3000`
- Frame Linking (Replicate): `http://localhost:3001/framelink.html`
- Veo 3 (Google): `http://localhost:3002/veo3.html`

---

## ✅ CHECKLIST DE PRODUCCIÓN

Antes de publicar un video generado con Veo 3:

```
☐ ¿La calidad es "High"?
☐ ¿El formato correcto para la plataforma?
☐ ¿El video tiene coherencia visual?
☐ ¿La duración es la esperada?
☐ ¿El contenido cumple políticas de la plataforma?
☐ ¿Agregaste metadatos (título, descripción)?
```

---

## 🎯 RESUMEN EJECUTIVO

**Veo 3 es ideal para:**
1. ✅ Videos largos (>1 min) con presupuesto cero
2. ✅ Calidad cinematográfica profesional
3. ✅ Múltiples formatos (YouTube, TikTok, Instagram)
4. ✅ Narrativas complejas y coherentes
5. ✅ Prototipos rápidos de ideas

**Usa Replicate si:**
- Necesitas modelos específicos (Luma Ray, SVD)
- Quieres videos muy cortos (<10s)
- Necesitas control granular de parámetros

**¡Disfruta creando con Veo 3!** 🎬✨
