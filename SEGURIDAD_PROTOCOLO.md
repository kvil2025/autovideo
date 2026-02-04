# 🔒 PROTOCOLO DE SEGURIDAD - AUTOVIDEO AI

**IMPORTANTE: LEE ESTO ANTES DE CUALQUIER COMMIT**

---

## ⚠️ ARCHIVOS QUE NUNCA DEBEN SUBIRSE A GITHUB

### **Credenciales y Secretos:**
```
❌ .env
❌ .env.local
❌ .env.*.local
❌ Cualquier archivo con API keys
❌ serviceAccountKey.json (Firebase)
❌ credentials.json (Google)
```

### **Ya protegidos en .gitignore:**
```
✅ .env
✅ .env.local
✅ .env.*.local
✅ node_modules/
✅ *.log
```

---

## ✅ VERIFICACIÓN ANTES DE CADA PUSH

### **Comandos seguros:**

```bash
# 1. Verificar qué se va a subir
git status

# 2. Verificar que .env NO aparece
git status | grep -i ".env"
# Debe retornar: (nada) o "nothing to commit"

# 3. Verificar .gitignore
git check-ignore .env
# Debe retornar: .env (confirmando que está ignorado)

# 4. Ver archivos staged
git diff --cached --name-only

# 5. Buscar claves accidentales en archivos
grep -r "AIzaSy" *.md *.js 2>/dev/null | grep -v "AIzaSyYOUR"
```

---

## 🚨 SI EXPONES UNA CLAVE ACCIDENTALMENTE

### **Acción inmediata:**

1. **REVOCAR** la clave expuesta inmediatamente:
   - Replicate: https://replicate.com/account/api-tokens
   - Google AI Studio: https://aistudio.google.com/api-keys
   - Firebase: https://console.firebase.google.com

2. **Crear nueva clave** diferente

3. **Limpiar historial de Git:**
   ```bash
   # Remover del último commit
   git reset --soft HEAD~1
   git reset HEAD .env
   
   # Si ya se hizo push, contactar GitHub Support
   ```

4. **Actualizar .env** con nueva clave

---

## 📝 BUENAS PRÁCTICAS

### **DO (Hacer):**
```
✅ Usar .env.example con placeholders
✅ Documentar qué variables se necesitan
✅ Revisar git status antes de commit
✅ Usar git check-ignore .env
✅ Hacer backups locales del .env
```

### **DON'T (No hacer):**
```
❌ NUNCA hacer 'git add .env'
❌ NUNCA pegar claves en .md o .js
❌ NUNCA subir screenshots con claves
❌ NUNCA compartir .env por chat/email
❌ NUNCA hardcodear claves en código
```

---

## 🔑 GESTIÓN DE CLAVES

### **Estructura recomendada:**

```bash
# .env (NUNCA subir)
REPLICATE_API_TOKEN=r8_TuClaveReal123
GOOGLE_AI_API_KEY=AIzaSyClaveReal456
GEMINI_API_KEY=AIzaSyOtraClaveReal789

# .env.example (OK para GitHub)
REPLICATE_API_TOKEN=r8_your_token_here
GOOGLE_AI_API_KEY=AIzaSy_your_google_ai_key_here
GEMINI_API_KEY=AIzaSy_your_gemini_key_here
```

---

## 🛡️ NIVELES DE SEGURIDAD

### **NIVEL 1: .gitignore (Básico)**
```bash
# Ya implementado
.env
.env.local
```

### **NIVEL 2: Verificación pre-commit (Recomendado)**
```bash
# Crear .git/hooks/pre-commit
#!/bin/bash
if git diff --cached --name-only | grep -q "\.env$"; then
    echo "❌ ERROR: Intentando hacer commit de .env"
    exit 1
fi
```

### **NIVEL 3: GitHub Secret Scanning (Activo)**
```
✅ GitHub detecta secretos automáticamente
✅ Ya bloqueó push anterior con tokens
✅ Mantener esta protección activa
```

---

## 📊 CLAVES ACTUALES DEL PROYECTO

### **APIs en uso:**

| Servicio | Variable | Propósito | Creada |
|----------|----------|-----------|--------|
| Replicate | `REPLICATE_API_TOKEN` | Videos cortos/Frame Linking | ✅ |
| Google AI Studio | `GOOGLE_AI_API_KEY` | Veo 3 | ✅ 4-Feb-2026 |
| Gemini | `GEMINI_API_KEY` | Optimización prompts | ✅ |
| Firebase | `FIREBASE_API_KEY` | Base de datos | ✅ |

### **Ubicación:**
```
Solo en: /Users/cavila/Downloads/Proyectos_IA/autovideo/.env
GitHub: ❌ NUNCA
```

---

## 🎯 CHECKLIST ANTES DE PUSH

```bash
# Copia y pega esto antes de cada push:

echo "🔒 VERIFICACIÓN DE SEGURIDAD"
echo ""
echo "1. Archivos a subir:"
git status
echo ""
echo "2. .env está ignorado?"
git check-ignore .env && echo "✅ SÍ" || echo "❌ NO - PELIGRO"
echo ""
echo "3. Buscar claves en archivos staged:"
git diff --cached | grep -i "AIzaSy" | grep -v "placeholder" | grep -v "example"
echo ""
echo "4. ¿Todo OK?"
read -p "Confirmar push (y/n): " confirm
```

---

## 📞 EN CASO DE DUDA

**REGLA DE ORO:**
```
Si no estás 100% seguro, NO HAGAS PUSH.
Mejor preguntar/revisar que exponer credenciales.
```

---

## ✅ RESUMEN EJECUTIVO

```
1. .env NUNCA se sube a GitHub (en .gitignore)
2. Usar .env.example para documentar (sin claves)
3. Verificar con 'git status' antes de push
4. Si expones clave: REVOCAR inmediatamente
5. GitHub Secret Scanning está activo (ayuda extra)
```

---

**Última actualización:** 4 Febrero 2026  
**Nivel de seguridad:** 🛡️🛡️🛡️ ALTO
