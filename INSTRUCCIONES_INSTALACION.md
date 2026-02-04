# 🔧 INSTRUCCIONES DE INSTALACIÓN - VEO 3

**Para ejecutar después de esta sesión**

---

## ⚡ PASOS RÁPIDOS (5 minutos)

### **1. Abrir Terminal**

Abre la aplicación **Terminal** en tu Mac.

---

### **2. Ir al proyecto**

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
```

---

### **3. Arreglar permisos npm** ⚠️ Requiere password

```bash
sudo chown -R $(whoami) ~/.npm
```

**Nota:** Te pedirá tu password de Mac. Escríbelo y presiona Enter.

---

### **4. Instalar dependencias**

```bash
npm install
```

**Espera:** 1-2 minutos mientras se descargan e instalan los paquetes.

Deberías ver algo como:
```
added 245 packages in 1m
```

---

### **5. Verificar instalación**

```bash
ls node_modules | wc -l
```

Debería mostrar un número mayor a 200.

---

### **6. Iniciar servidor Veo 3**

```bash
node server-veo3.js
```

**Deberías ver:**
```
╔═══════════════════════════════════════════╗
║   🎬 AutoVideo AI - Veo 3 Server         ║
║   ✅ http://localhost:3002              ║
║   🚀 Videos largos con Google AI          ║
╚═══════════════════════════════════════════╝

✅ Firebase Firestore: Conectado
✅ Google AI (Veo 3): Configurado
✅ Gemini (Prompts): Configurado
✅ Duraciones: 5s, 10s, 20s, 30s, 60s
✅ Aspect Ratios: 16:9, 9:16, 1:1
```

---

### **7. Abrir navegador**

En tu navegador, ve a:
```
http://localhost:3002/veo3.html
```

---

### **8. Crear primer video de prueba**

En la UI:
1. Tab "✨ Crear Video"
2. Prompt: "Un atardecer dorado en las montañas, cámara panorámica lenta, cielo naranja y púrpura, nubes dramáticas, luz cinematográfica"
3. Tipo: "Nativo (hasta 1 min)"
4. Duración: "30 segundos"
5. Formato: "16:9 - Horizontal (YouTube)"
6. Calidad: "Alta (mejor calidad, más lento)"
7. ✅ Optimizar prompt con Gemini AI
8. Click "🎬 Generar Video con Veo 3"

---

### **9. Esperar generación**

- Tiempo estimado: 3-5 minutos
- Ve a tab "📊 Mis Proyectos" para ver progreso
- Barra de progreso irá llenándose
- Cuando complete, aparecerá botón "▶️ Ver Video"

---

### **10. ¡Disfrutar!**

Click "▶️ Ver Video" para ver tu primer video cinematográfico generado con Veo 3.

**¡Y es GRATIS con tu plan Google One AI Premium!** 🎉

---

## 🔄 COMANDOS PARA OTRAS SESIONES

### **Iniciar todos los servidores:**

```bash
# Terminal 1: Videos Cortos (Replicate)
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
node server-replicate.js

# Terminal 2: Frame Linking (Replicate)
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
node server-framelink.js

# Terminal 3: Veo 3 (Google - GRATIS)
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
node server-veo3.js
```

### **URLs:**
```
Videos Cortos:    http://localhost:3000
Frame Linking:    http://localhost:3001/framelink.html
Veo 3:            http://localhost:3002/veo3.html
```

---

## ❓ SI ALGO FALLA

### **Error: "Cannot find module 'express'"**

```bash
# Vuelve a instalar
npm install
```

### **Error: "Port 3002 already in use"**

```bash
# Ver qué usa el puerto
lsof -i :3002

# Matar proceso (reemplaza PID con el número que aparece)
kill -9 <PID>

# Reiniciar servidor
node server-veo3.js
```

### **Error: "Veo 3 no configurado"**

```bash
# Verificar que la clave está en .env
cat .env | grep GOOGLE_AI_API_KEY

# Debería mostrar:
# GOOGLE_AI_API_KEY=AIzaSyBh8053S_tEdhWMVR-R5M840xl85c7JH_U
```

### **Video no se genera:**

1. Verifica que tienes Google One AI Premium activo
2. Ve a https://aistudio.google.com para confirmar
3. Revisa los logs del servidor (ventana de terminal)
4. Intenta con un prompt más corto primero

---

## 📚 DOCUMENTACIÓN

Una vez que todo funcione, lee:
- **VEO3_GUIA.md** - Guía completa
- **SESION_VEO3_FINAL.md** - Resumen de hoy
- **README.md** - Overview del proyecto

---

## ✅ CHECKLIST

```
☐ sudo chown -R $(whoami) ~/.npm
☐ npm install
☐ node server-veo3.js
☐ Abrir http://localhost:3002/veo3.html
☐ Crear video de prueba
☐ Ver resultado
☐ 🎉 ¡Celebrar!
```

---

**¡Buena suerte!** 🚀

Si todo sale bien, tendrás tu primer video cinematográfico con Veo 3 en ~5 minutos.
