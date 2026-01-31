# 🎬 GUÍA DE USO - FRAME LINKING

**Para:** Usuarios de AutoVideo AI  
**Nivel:** Principiante - Intermedio  
**Tiempo de lectura:** 10 minutos

---

## 📋 ÍNDICE

1. [¿Qué puedo hacer con Frame Linking?](#qué-puedo-hacer)
2. [Inicio Rápido](#inicio-rápido)
3. [Tutorial Paso a Paso](#tutorial-paso-a-paso)
4. [Mejores Prácticas](#mejores-prácticas)
5. [Casos de Uso](#casos-de-uso)
6. [Preguntas Frecuentes](#preguntas-frecuentes)

---

## 🎯 ¿QUÉ PUEDO HACER CON FRAME LINKING?

Frame Linking te permite crear **videos largos de hasta 3 minutos** usando IA, algo imposible con los modelos estándar que solo generan 3-5 segundos.

### **Ejemplos de lo que puedes crear:**

```
✅ Video promocional de 1 minuto para tu producto
✅ Timelapse de 2 minutos de un proceso
✅ Narrativa visual de 30 segundos para redes sociales
✅ Video educativo de 3 minutos
✅ Clip cinematográfico con historia completa
```

### **¿Cómo es posible?**

En vez de generar 1 video largo, Frame Linking:
1. Divide tu concepto en N segmentos cortos (5s cada uno)
2. Genera cada segmento con IA
3. Los conecta para mantener coherencia visual
4. Los combina en un video final

---

## 🚀 INICIO RÁPIDO

### **Requisitos mínimos:**

```
✅ Servidor Frame Linking corriendo (puerto 3001)
✅ Créditos en Replicate ($0.50 - $3.00 según duración)
✅ 30-60 minutos de tiempo para esperar
```

### **5 pasos para tu primer video:**

```bash
# 1. Inicia el servidor Frame Linking
node server-framelink.js

# 2. Abre la UI en tu navegador
http://localhost:3001/framelink.html

# 3. Ve a "Crear Video Largo"

# 4. Ingresa tu concepto:
"Un viaje por las montañas al atardecer"

# 5. Selecciona:
- Duración: 30s (para empezar)
- Modelo: AnimateDiff (más rápido)
- ✅ Mejorar con Gemini AI

# 6. Click "Generar Video Largo"

# 7. Espera 12-18 minutos

# 8. ¡Descarga tu video!
```

---

## 📖 TUTORIAL PASO A PASO

### **Paso 1: Acceder a la UI**

1. Asegúrate de que el servidor está corriendo:
   ```bash
   node server-framelink.js
   ```

2. Abre en tu navegador:
   ```
   http://localhost:3001/framelink.html
   ```

3. Verás 3 tabs:
   - **Crear Video Largo** - Para nuevos proyectos
   - **Mis Proyectos** - Para ver el progreso
   - **Documentación** - Info y ayuda

### **Paso 2: Crear el Promot**

**Conceptos buenos:**
```
✅ "Un día en la vida de una ciudad futurista, desde el amanecer hasta el atardecer"
✅ "Proceso de creación de una pintura artística, desde lienzo en blanco hasta obra terminada"
✅ "Viaje espacial desde la Tierra hasta Marte, atravesando el cosmos"
✅ "Transformación de una semilla en un árbol gigante, timelapse natural"
```

**Conceptos mejorablesmecanicos ✅:**
```
❌ "Video bonito" → Muy vago
❌ "Cosas que pasan" → Sin dirección clara
❌ "Haz algo cool" → Demasiado genérico
```

**Tips para buenos prompts:**
- Describe el inicio, desarrollo y final
- Menciona el estilo visual (cinematográfico, anime, realista, etc.)
- Include detalles de iluminación y movimiento
- Piensa en una narrativa completa

### **Paso 3: Seleccionar Duración**

| Duración | Segmentos | Tiempo | Costo SVD | Costo AnimateDiff | Ideal para |
|----------|-----------|--------|-----------|-------------------|------------|
| 30s | 6 | 12-18 min | $0.36 | $0.24 | Redes sociales, pruebas |
| 1min | 12 | 24-36 min | $0.72 | $0.48 | Promocionales, clips |
| 2min | 24 | 48-72 min | $1.44 | $0.96 | Narrativas, tutoriales |
| 3min | 36 | 72-108 min | $2.16 | $1.44 | Proyectos largos, docs |

**Recomendación:** Empieza con 30s para probar.

### **Paso 4: Elegir Modelo**

**Stable Video Diffusion (SVD):**
```
✅ Pros:
- Muy realista
- Alta calidad
- Bueno para productos/objetos

❌ Contras:
- Más caro ($0.06/segmento)
- Más lento
```

**AnimateDiff:**
```
✅ Pros:
- Más artístico
- Más rápido
- Económico ($0.04/segmento)
- Bueno para animaciones

❌ Contras:
- Menos realista
- Estilo más dibujado
```

**¿Cuál elegir?**
- **Producto/proyecto profesional:** SVD
- **Prueba/creatividad/velocidad:** AnimateDiff

### **Paso 5: Opciones Adicionales**

**Mejorar prompts con Gemini:** ✅ **RECOMENDADO**

Con esta opción activada, Gemini AI genera prompts específicos para cada segmento, creando una narrativa coherente.

**Ejemplo:**

**Sin Gemini:**
```
Segmento 1: "Montañas - parte 1/12"
Segmento 2: "Montañas - parte 2/12"
...
```

**Con Gemini:**
```
Segmento 1: "Vista inicial del valle con luz dorada"
Segmento 2: "Cámara se eleva mostrando sendero"
Segmento 3: "Acercamiento a picos nevados"
...
```

### **Paso 6: Generar y Esperar**

1. Click "Generar Video Largo"
2. Verás confirmación con:
   - ID del proyecto
   - Tiempo estimado
   - Número de segmentos

3. Ve a la tab "Mis Proyectos"
4. Verás el progreso en tiempo real:
   - Barras de progreso
   - Segmentos completados (verde)
   - Segmento actual (amarillo)
   - Segmentos pendientes (gris)

5. La página se actualiza automáticamente cada 30 segundos

### **Paso 7: Descargar Resultados**

Cuando el proyecto esté completo:

1. Click "Ver Video Final"
   - Si FFmpeg está configurado: Video combinado
   - Si no: Lista de segmentos individuales

2. Click "Descargar Segmentos"
   - Descarga todos los segmentos individualmente
   - Útil para edición manual

### **Paso 8: (Opcional) Combinar Segmentos Manualmente**

Si los segmentos no se combinaron automáticamente:

```bash
# 1. Descarga todos los segmentos
# 2. Crea archivo de lista
echo "file 'segment1.mp4'" > list.txt
echo "file 'segment2.mp4'" >> list.txt
echo "file 'segment3.mp4'" >> list.txt
# ... todos los segmentos

# 3. Combínalos con FFmpeg
ffmpeg -f concat -safe 0 -i list.txt -c copy video_final.mp4
```

---

## 💡 MEJORES PRÁCTICAS

### **1. Escribe Prompts Descriptivos**

**Malo:**
```
"Video de ciudad"
```

**Bueno:**
```
"Recorrido cinematográfico por una ciudad futurista al atardecer, 
con rascacielos holográficos, autos voladores y luces de neón, 
desde vista aérea hasta nivel de calle, estilo Blade Runner"
```

### **2. Empieza Pequeño**

- Primera vez: **30 segundos**
- Familiar con el sistema: **1 minuto**
- Producción: **2-3 minutos**

### **3. Monitorea Costos**

Antes de generar, calcula:
```
Costo = (Duración / 5s) × Costo_por_segmento

Ejemplo 1min con SVD:
(60s / 5s) × $0.06 = 12 × $0.06 = $0.72
```

### **4. Usa Gemini para Narrativas**

Si quieres una historia coherente, **siempre activa "Mejorar con Gemini"**.

Si quieres mismo concepto repetido, desactívalo.

### **5. Supervisa el Progreso**

Revisa "Mis Proyectos" cada 10-15 minutos para:
- Detectar errores temprano
- Ver preview de segmentos completados
- Estimar tiempo restante

---

## 🎯 CASOS DE USO

### **1. Marketing de Producto**

```javascript
Prompt: "Presentación de nuevo smartphone premium, 
mostrando diseño elegante, pantalla OLED brillante, 
cámaras profesionales, desde todos los ángulos, 
fondo minimalista blanco, iluminación de estudio"

Duración: 1min
Modelo: Stable Video Diffusion
Resultado: Video promocional profesional
```

### **2. Contenido de Redes Sociales**

```javascript
Prompt: "Timelapse creativo de preparación de café artesanal, 
desde granos hasta taza humeante, movimientos fluidos, 
iluminación cálida, estilo Instagram aesthetic"

Duración: 30s
Modelo: AnimateDiff
Resultado: Reel/Story llamativo
```

### **3. Explicación Educativa**

```javascript
Prompt: "Ciclo del agua en la naturaleza, desde evaporación 
del océano, formación de nubes, lluvia sobre montañas, 
ríos fluyendo hasta el mar, animación educativa clara"

Duración: 2min
Modelo: AnimateDiff
Resultado: Material educativo visual
```

### **4. Ambiente/Background**

```javascript
Prompt: "Escena relajante de bosque lluvioso tropical, 
con sonidos de lluvia suave, hojas verdes brillantes, 
niebla misteriosa, cámara lenta contemplativa"

Duración: 3min
Modelo: Stable Video Diffusion
Resultado: Video ambiente para meditar
```

### **5. Narrativa Artística**

```javascript
Prompt: "Transformación de día a noche en ciudad cyberpunk, 
luces de neón activándose gradualmente, tráfico aumentando, 
hologramas iluminándose, estilo anime futurista"

Duración: 1min
Modelo: AnimateDiff
Resultado: Animación artística
```

---

## ❓ PREGUNTAS FRECUENTES

### **¿Cuánto tiempo tarda?**

Por segmento: 2-3 minutos

Videos completos:
- 30s (6 seg): 12-18 min
- 1min (12 seg): 24-36 min
- 2min (24 seg): 48-72 min
- 3min (36 seg): 72-108 min

### **¿Cuánto cuesta?**

Depende del modelo:

**Stable Video Diffusion:** $0.06/segmento
**AnimateDiff:** $0.04/segmento

Ejemplos:
- 30s con AnimateDiff: $0.24
- 1min con SVD: $0.72
- 3min con SVD: $2.16

### **¿Los segmentos se conectan bien?**

**Con FFmpeg implementado:** Sí, transiciones suaves usando frames de enlace.

**Sin FFmpeg:** Cada segmento se genera independientemente, puede haber saltos.

### **¿Puedo cancelar un proyecto?**

Actualmente no hay función de cancelación. El proyecto continuará hasta completarse o fallar.

Futura versión incluirá cancelación.

### **¿Qué pasa si falla un segmento?**

El proyecto se marca como "error" y se detiene. Los segmentos completados se guardan y puedes descargarlos.

### **¿Puedo editar los prompts de cada segmento?**

En la versión actual, Gemini genera todos los prompts automáticamente.

Futura versión permitirá edición manual de cada segmento.

### **¿Puedo usar mis propias imágenes como inicio?**

Actualmente no. Frame Linking usa el último frame del segmento anterior.

Implementación futura permitirá imágenes personalizadas.

### **¿Funciona con todos los modelos?**

No. Solo modelos que soportan `init_image`:
- ✅ Stable Video Diffusion
- ✅ AnimateDiff
- ❌ Zeroscope (no soporta init_image)

---

## 🎉 ¡EMPIEZA AHORA!

Tienes todo lo que necesitas para crear tu primer video largo.

**Checklist Final:**

- [ ] Servidor Frame Linking corriendo
- [ ] FFmpeg instalado (opcional pero recomendado)
- [ ] Prompt creativo listo
- [ ] Créditos en Replicate disponibles
- [ ] 30+ minutos de tiempo libre

**¡A crear!** 🚀

---

## 📚 MÁS RECURSOS

- `FRAME_LINKING_IMPLEMENTACION.md` - Documentación técnica
- `FRAME_LINKING_API.md` - Referencia de API para desarrolladores
- `framelink.html` - UI web interactiva

---

*¿Preguntas o problemas? Revisa la documentación técnica o abre un issue en GitHub.*

*Creado con ❤️ por AutoVideo AI*
