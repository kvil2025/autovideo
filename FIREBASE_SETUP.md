# 🔥 Guía de Configuración - Firebase para AutoVideo AI

**Firebase Firestore: Base de datos en la nube GRATIS**

---

## ✨ ¿Por qué Firebase?

| Ventaja | Descripción |
|---------|-------------|
| ✅ **Gratis Generoso** | 1GB almacenamiento + 50,000 lecturas/día |
| ✅ **Cloud Automático** | Accede desde cualquier lugar |
| ✅ **Sin Setup Complejo** | No necesita servidor de base de datos |
| ✅ **Backup Automático** | Google se encarga de respaldos |
| ✅ **Escalable** | Crece con tu aplicación |
| ✅ **Real-time** | Actualizaciones en tiempo real |

---

## 🚀 Paso a Paso (10 minutos)

### **Paso 1: Crear Proyecto Firebase**

1. **Ve a:** https://console.firebase.google.com/

2. **Click en** "Add project" o "Agregar proyecto"

3. **Nombre del proyecto:** `autovideo-ai` (o el que prefieras)

4. **Google Analytics:** Puedes desactivarlo (no es necesario)

5. **Click** "Create project" → Espera 30 segundos

---

### **Paso 2: Activar Firestore Database**

1. En tu proyecto Firebase, **ve al menú lateral izquierdo**

2. Click en **"Firestore Database"**

3. Click **"Create database"**

4. **Modo:** Selecciona "Start in **test mode**"
   ```
   ⚠️ IMPORTANTE: Para desarrollo/testing
   Para producción, cambia las reglas de seguridad
   ```

5. **Ubicación:** Elige la más cercana (ejemplo: `us-east1`)

6. Click **"Enable"** → Espera 1 minuto

✅ **¡Firestore activado!**

---

### **Paso 3: Obtener Configuración**

1. En Firebase Console, **ve a** ⚙️ **Settings** (rueda de configuración arriba izquierda)

2. Click en **"Project settings"**

3. **Scroll down** hasta la sección "Your apps"

4. Click en el ícono **`</>`** (Web)

5. **App nickname:** `autovideo-web` (opcional)

6. **NO marques** "Also set up Firebase Hosting"

7. Click **"Register app"**

8. **Verás un código como este:**

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q",
  authDomain: "autovideo-ai.firebaseapp.com",
  projectId: "autovideo-ai",
  storageBucket: "autovideo-ai.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abc123def456ghi789"
};
```

9. **Copia estos valores** (los necesitarás en el siguiente paso)

---

### **Paso 4: Configurar en tu Aplicación**

Abre el archivo `.env` en tu proyecto y pega los valores:

```env
# 🔥 FIREBASE (PERSISTENCIA EN LA NUBE)
FIREBASE_API_KEY=AIzaSyA1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6Q
FIREBASE_AUTH_DOMAIN=autovideo-ai.firebaseapp.com
FIREBASE_PROJECT_ID=autovideo-ai
FIREBASE_STORAGE_BUCKET=autovideo-ai.appspot.com
FIREBASE_MESSAGING_SENDER_ID=123456789012
FIREBASE_APP_ID=1:123456789012:web:abc123def456ghi789
```

**⚠️ Reemplaza con TUS valores reales**

---

### **Paso 5: Instalar Dependencias**

```bash
# Primero arregla permisos (si es necesario)
sudo chown -R 501:20 "/Users/cavila/.npm"

# Luego instala Firebase
npm install firebase
```

---

### **Paso 6: ¡Listo! Probar**

Inicia tu servidor:

```bash
npm run dev
```

Deberías ver:

```
✅ Firebase Firestore inicializado
✅ Servidor corriendo en http://localhost:3000
```

---

## 📊 Verificar en Firebase Console

1. **Ve a** Firestore Database en Firebase Console

2. Genera un video en tu app

3. **Deberías ver** una colección llamada `videos` aparecer automáticamente

4. Click en `videos` → verás todos tus videos guardados

---

## 🔒 Seguridad (Importante)

### **Reglas de Firestore para Desarrollo:**

En Firebase Console:
1. Ve a **Firestore Database**
2. Click en la pestaña **"Rules"**
3. Usa estas reglas **para desarrollo:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // ⚠️ SOLO PARA DESARROLLO - Permite todo
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### **Reglas para Producción:**

Cuando estés listo para producción, cambia a:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Solo permite lectura/escritura autenticada
    match /videos/{videoId} {
      allow read: if true;  // Cualquiera puede leer
      allow write: if request.auth != null;  // Solo usuarios auth pueden escribir
    }
  }
}
```

---

## 💰 Límites del Plan Gratuito (Spark)

| Recurso | Límite Gratis |
|---------|---------------|
| **Almacenamiento** | 1 GB |
| **Lecturas/día** | 50,000 |
| **Escrituras/día** | 20,000 |
| **Deletes/día** | 20,000 |
| **Bandwidth** | 10 GB/mes |

**Para AutoVideo AI:**
- ~1000 videos caben en 1GB
- Puedes generar 1000+ videos/día sin costo

---

## 🎯 Ventajas del Código

El módulo `database.js` que creamos:

✅ **Modo Fallback:** Si Firebase falla, usa memoria (no crashea)
✅ **Async/Await:** Código moderno
✅ **API Simple:** Mismas funciones que SQLite
✅ **Health Check:** Verifica conexión
✅ **Cleanup:** Limpia videos antiguos automáticamente

---

## 🔧 Comandos Útiles

### **Instalar Firebase:**
```bash
npm install firebase
```

### **Verificar Instalación:**
```bash
npm list firebase
```

### **Iniciar Servidor:**
```bash
npm run dev
```

---

## 📚 Estructura de Datos en Firestore

Cada video se guarda así:

```javascript
videos/
  └── {videoId}/
       ├── id: "1706745234567"
       ├── prompt: "Un atardecer en la playa"
       ├── optimized_prompt: "Vista cinematográfica..."
       ├── duration: "5s"
       ├── status: "completed"
       ├── video_url: "https://..."
       ├── file_name: "video.mp4"
       ├── title: "Atardecer Cinematográfico"
       ├── youtube_url: null
       ├── request_id: "req_123"
       ├── error: null
       ├── created_at: "2026-01-31T15:00:00.000Z"
       ├── updated_at: "2026-01-31T15:02:30.000Z"
       └── completed_at: "2026-01-31T15:02:30.000Z"
```

---

## ❓ Troubleshooting

### **Error: "Firebase no inicializado"**

**Solución:** Verifica que las variables en `.env` estén correctas.

---

### **Error: "Permission denied"**

**Solución:** Actualiza las reglas de Firestore en Firebase Console.

---

### **Los videos no aparecen**

1. Verifica en Firebase Console → Firestore Database
2. Revisa la consola del servidor (errores)
3. Verifica que TODAS las variables de `.env` estén configuradas

---

## 🌐 Links Útiles

- **Firebase Console:** https://console.firebase.google.com/
- **Documentación Firestore:** https://firebase.google.com/docs/firestore
- **Pricing:** https://firebase.google.com/pricing
- **Status:** https://status.firebase.google.com/

---

## ✅ Checklist Final

Antes de continuar, verifica:

- [ ] Proyecto Firebase creado
- [ ] Firestore Database activado
- [ ] Configuración copiada a `.env`
- [ ] Firebase instalado (`npm install firebase`)
- [ ] Servidor inicia sin errores
- [ ] Videos se guardan en Firestore Console

---

## 🎉 ¡Felicitaciones!

Ahora tu app **AutoVideo AI** tiene:

✅ **Persistencia permanente** en la nube
✅ **Backup automático** por Google
✅ **Acceso desde cualquier lugar**
✅ **Escalable** sin esfuerzo
✅ **100% GRATIS** para tu uso

---

**Próximos pasos sugeridos:**
1. ✅ Configurar Firebase (este archivo)
2. ⏸️ Implementar rate limiting
3. ⏸️ Agregar autenticación (Firebase Auth)
4. ⏸️ Agregar tests

---

**Fecha:** 31 Enero 2026  
**Autor:** AutoVideo AI Team
