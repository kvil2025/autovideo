# ⚡ COMANDOS RÁPIDOS - FRAME LINKING

**Referencia ultra-rápida de comandos más usados**

---

## 🚀 INICIO

### **Verificar sistema:**
```bash
./scripts/setup-framelink.sh
```

### **Iniciar servidor:**
```bash
node server-framelink.js
```

### **Abrir UI:**
```
http://localhost:3001/framelink.html
```

---

## 🔧 INSTALACIÓN

### **FFmpeg (macOS):**
```bash
./scripts/ffmpeg-setup.sh
# O manual:
brew install ffmpeg
```

### **FFmpeg (Linux):**
```bash
sudo apt install ffmpeg
```

### **Verificar FFmpeg:**
```bash
ffmpeg -version
```

---

## 📡 API - cURL

### **Crear proyecto (1min, SVD):**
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

### **Crear proyecto (30s, AnimateDiff):**
```bash
curl -X POST http://localhost:3001/api/framelink/create \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Futuristic city transformation",
    "totalDuration": "30s",
    "model": "animatediff",
    "enhancePrompts": true
  }'
```

### **Ver estado:**
```bash
curl http://localhost:3001/api/framelink/PROJECT_ID
```

### **Listar todos:**
```bash
curl http://localhost:3001/api/framelink
```

### **Health check:**
```bash
curl http://localhost:3001/api/health
```

---

## 🐛 TROUBLESHOOTING

### **Puerto ocupado:**
```bash
# Ver qué usa el puerto
lsof -i :3001

# Matar proceso
kill -9 PID
```

### **Ver logs del servidor:**
```bash
# Iniciar con logs detallados
NODE_ENV=development node server-framelink.js
```

### **Limpiar cache:**
```bash
rm -rf node_modules
npm install
```

---

## 📖 DOCUMENTACIÓN

### **Abrir guía principal:**
```bash
cat FRAME_LINKING_RESUMEN.md | less
```

### **Ver casos de uso:**
```bash
cat FRAME_LINKING_GUIA.md | grep -A 20 "CASOS DE USO"
```

### **Ver API:**
```bash
cat FRAME_LINKING_API.md | less
```

---

## 🎯 ATAJOS ÚTILES

### **Todo en uno (verificar + iniciar):**
```bash
./scripts/setup-framelink.sh && node server-framelink.js
```

### **Iniciar ambos servidores:**
```bash
# Terminal 1
node server-replicate.js

# Terminal 2
node server-framelink.js
```

### **Ver archivos creados:**
```bash
ls -lh server-framelink.js public/framelink* scripts/*
```

---

## 📊 ESTADÍSTICAS

### **Contar líneas de código:**
```bash
wc -l server-framelink.js public/framelink*.js
```

### **Contar documentación:**
```bash
wc -l FRAME_LINKING*.md
```

### **Ver tamaño total:**
```bash
du -sh server-framelink.js public/framelink* FRAME_LINKING*.md
```

---

## 🔍 BUSCAR EN DOCS

### **Buscar "costo":**
```bash
grep -i "costo" FRAME_LINKING*.md
```

### **Buscar "error":**
```bash
grep -i "error" FRAME_LINKING*.md
```

### **Buscar endpoint:**
```bash
grep "/api/" FRAME_LINKING_API.md
```

---

## 🎨 UI

### **Abrir UI directamente:**
```bash
open http://localhost:3001/framelink.html
# O en tu navegador favorito
```

### **Ver UI sin iniciar servidor:**
```bash
cat public/framelink.html | grep -E "<h1|<h2|<h3"
```

---

## 📦 EJEMPLOS RÁPIDOS

### **Video promocional (1min):**
```bash
curl -X POST http://localhost:3001/api/framelink/create \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Presentación elegante de producto premium tech",
    "totalDuration": "1min",
    "model": "stable-video-diffusion",
    "enhancePrompts": true
  }'
```

### **Video para redes (30s):**
```bash
curl -X POST http://localhost:3001/api/framelink/create \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Timelapse creativo de café artesanal",
    "totalDuration": "30s",
    "model": "animatediff",
    "enhancePrompts": true
  }'
```

### **Video educativo (2min):**
```bash
curl -X POST http://localhost:3001/api/framelink/create \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Ciclo del agua desde océano hasta nubes y lluvia",
    "totalDuration": "2min",
    "model": "animatediff",
    "enhancePrompts": true
  }'
```

---

## 🎯 ALIAS ÚTILES (Opcional)

Agrega a tu `~/.bashrc` o `~/.zshrc`:

```bash
# Frame Linking
alias fl-start="node /path/to/autovideo/server-framelink.js"
alias fl-verify="./scripts/setup-framelink.sh"
alias fl-docs="cat FRAME_LINKING_RESUMEN.md | less"
alias fl-ui="open http://localhost:3001/framelink.html"

# Crear video rápido
fl-create() {
  curl -X POST http://localhost:3001/api/framelink/create \
    -H "Content-Type: application/json" \
    -d "{\"prompt\":\"$1\",\"totalDuration\":\"1min\",\"model\":\"animatediff\",\"enhancePrompts\":true}"
}

# Uso: fl-create "My video concept"
```

---

## 💡 TIPS RÁPIDOS

### **Monitorear proyecto en tiempo real:**
```bash
watch -n 5 'curl -s http://localhost:3001/api/framelink/PROJECT_ID | jq'
```

### **Ver solo el progreso:**
```bash
curl -s http://localhost:3001/api/framelink/PROJECT_ID | jq '.project | {status, currentSegment, segments}'
```

### **Calcular costo antes de crear:**
```bash
# 1min con SVD: 12 segmentos × $0.06 = $0.72
# 1min con AnimateDiff: 12 × $0.04 = $0.48
# 2min con SVD: 24 × $0.06 = $1.44
# etc...
```

---

## 🎓 APRENDIZAJE RÁPIDO

### **30 segundos:**
```bash
cat BIENVENIDO_DE_VUELTA.md
```

### **5 minutos:**
```bash
cat README.md | grep -A 50 "Frame Linking"
```

### **30 minutos:**
```bash
cat FRAME_LINKING_RESUMEN.md | less
```

### **1 hora:**
```bash
cat FRAME_LINKING_GUIA.md | less
```

---

## ✅ CHECKLIST RÁPIDO

```bash
# ¿Todo instalado?
./scripts/setup-framelink.sh

# ¿Servidor corriendo?
curl http://localhost:3001/api/health

# ¿UI accesible?
curl -I http://localhost:3001/framelink.html

# ¿Firebase conectado?
# Ver logs al iniciar servidor
```

---

## 🎉 ¡LISTO!

Estos comandos cubren el 95% de uso diario.

Para más detalles, ver:
- `FRAME_LINKING_RESUMEN.md` ← Overview completo
- `FRAME_LINKING_GUIA.md` ← Tutorial paso a paso
- `FRAME_LINKING_API.md` ← Referencia API completa

---

*Última actualización: 31 Enero 2026*
