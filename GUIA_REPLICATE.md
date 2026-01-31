# 🚀 GUÍA RÁPIDA: Replicate con Google Veo

**Fecha:** 31 Enero 2026  
**Estado:** Listo para usar

---

## ✅ LO QUE SE CREÓ:

1. ✅ **`server-replicate.js`** - Servidor usando Replicate
2. ✅ **Script npm** - `npm run replicate`
3. ✅ **Modelo**: Google Veo 3.1 Fast

---

## 🔑 CONFIGURACIÓN (3 PASOS):

### **Paso 1: Obtener API Token**

1. Ve a: https://replicate.com/account/api-tokens
2. Click **"Create token"**
3. Nombre: "AutoVideo AI"
4. **Copiar** el token (empieza con `r8_`)

### **Paso 2: Configurar .env**

Agregar al archivo `.env`:

```bash
# Replicate API
REPLICATE_API_TOKEN=r8_TU_TOKEN_AQUI

# Firebase (ya configurado)
FIREBASE_API_KEY=AIzaSyAO28hiDJfYJO3PdIvS4nv9ajID03w_Gjg
FIREBASE_AUTH_DOMAIN=autovid-9f4af.firebaseapp.com
FIREBASE_PROJECT_ID=autovid-9f4af
FIREBASE_STORAGE_BUCKET=autovid-9f4af.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=153587177705
FIREBASE_APP_ID=1:153587177705:web:6499506005e5607a9eb878

# Gemini (opcional - ya configurado)  
GEMINI_API_KEY=AIzaSyCD8-P-KTaLqD5EXEl7kskdN7LYFPtw4Io
```

### **Paso 3: Instalar dependencias**

```bash
npm install
```

---

## 🎬 USAR LA APP:

### **Opción A: Con variables del sistema**
```bash
# Cargar .env manualmente
export REPLICATE_API_TOKEN="r8_tu_token"
export FIREBASE_API_KEY="AIzaSyAO28..."
export FIREBASE_PROJECT_ID="autovid-9f4af"
export FIREBASE_STORAGE_BUCKET="autovid-9f4af.firebasestorage.app"
export FIREBASE_MESSAGING_SENDER_ID="153587177705"
export FIREBASE_APP_ID="1:153587177705:web:6499506005e5607a9eb878"
export FIREBASE_AUTH_DOMAIN="autovid-9f4af.firebaseapp.com"
export GEMINI_API_KEY="AIzaSyCD8..."

# Iniciar servidor
npm run replicate
```

### **Opción B: Script automático** (Recomendado)

Crear archivo `start-replicate.sh`:

```bash
#!/bin/bash
export $(grep -v '^#' .env | xargs)
node server-replicate.js
```

Dar permisos y ejecutar:
```bash
chmod +x start-replicate.sh
./start-replicate.sh
```

---

## 📊 MODELO CONFIGURADO:

```
Nombre: Google Veo 3.1 Fast
ID: "google/veo-3.1-fast"
```

**Características:**
- ✅ **Duración:** 5-10 segundos
- ✅ **Resolución:** 720p-1080p
- ✅ **Audio:** Sí (context-aware)
- ✅ **Velocidad:** Rápida (~1-2 minutos)
- ✅ **Costo:** ~$0.03 por video

**Con $5 gratis = ~150 videos de prueba**

---

## 🔄 OTROS MODELOS DISPONIBLES:

Si quieres cambiar el modelo, edita en `server-replicate.js` línea ~145:

```javascript
// ACTUAL (Veo 3.1 Fast)
const output = await replicate.run(
  "google/veo-3.1-fast",
  { input: { prompt, duration } }
);

// ALTERNATIVAS:

// Wan 2.5 Fast (más barato)
const output = await replicate.run(
  "wan-video/wan-2.5-t2v-fast",
  { input: { prompt } }
);

// Luma Ray Flash (Luma oficial)
const output = await replicate.run(
  "luma/ray-flash-2-720p",
  { input: { prompt } }
);

// Pixverse V5 (anime/caracteres)
const output = await replicate.run(
  "pixverse/pixverse-v5",
  { input: { text_prompt: prompt } }
);
```

---

## 🧪 PROBAR LA APP:

1. **Iniciar servidor:**
   ```bash
   npm run replicate
   ```

2. **Abrir en navegador:**
   ```
   http://localhost:3000
   ```

3. **Crear video de prueba:**
   - Click en "Nuevo Video"
   - Prompt: "A calm ocean at sunset"
   - Duration: 5s
   - Click "Generar Video"

4. **Ver resultado:**
   - Ir a Dashboard
   - Esperar 1-2 minutos
   - Video aparecerá con estado "completed"

---

## 📊 COSTOS ESTIMADOS:

| Videos | Costo |
|--------|-------|
| 1-150 | $0 (crédito gratis) |
| 151-300 | ~$5 |
| 301-500 | ~$12 |
| 1000 | ~$30 |

**Recomendación:** Usa los 150 videos gratis para development y testing.

---

## 🔧 TROUBLESHOOTING:

### **Error: "Replicate no configurado"**
```bash
# Verificar que el token esté en .env
cat .env | grep REPLICATE

# Debe mostrar:
REPLICATE_API_TOKEN=r8_...
```

### **Error: "Firebase no conectado"**
```bash
# Verificar Firebase
cat .env | grep FIREBASE

# Todas las variables deben estar presentes
```

### **Error: "Module not found: replicate"**
```bash
# Instalar dependencias
npm install
```

### **Video queda en "pending" por siempre**
```bash
# Ver logs del servidor
# Buscar errores en la consola
# Verificar que Replicate API token sea válido
```

---

## 🎯 PRÓXIMOS PASOS:

Una vez que funcione:

1. ✅ Generar 10-20 videos de prueba
2. ✅ Verificar calidad de Veo 3.1 Fast
3. ✅ Comparar con otros modelos si quieres
4. ✅ Cuando estés satisfecho, considerar Luma para producción

---

## 📚 RECURSOS:

- **Replicate Dashboard:** https://replicate.com/dashboard
- **Todos los modelos de video:** https://replicate.com/explore?query=video
- **Documentación API:** https://replicate.com/docs
- **Pricing:** https://replicate.com/pricing

---

## ✅ CHECKLIST:

```bash
□ Crear cuenta en Replicate
□ Obtener API token
□ Agregar REPLICATE_API_TOKEN al .env
□ npm install
□ npm run replicate
□ Abrir http://localhost:3000
□ Crear video de prueba
□ ¡Celebrar! 🎉
```

---

**¿Listo?** Una vez tengas tu API token, simplemente:
```bash
# Agrégalo al .env
REPLICATE_API_TOKEN=r8_tu_token_aqui

# Ejecuta
npm run replicate

# Abre
http://localhost:3000
```

¡Y a generar videos! 🎬
