# 🔧 Guía de Instalación - AutoVideo AI

## Problema con npm detectado

Si ves errores de permisos al ejecutar `npm install`, sigue estos pasos:

### Opción 1: Arreglar permisos de npm (Recomendado)

Ejecuta este comando en la terminal:

```bash
sudo chown -R 501:20 "/Users/cavila/.npm"
```

Luego instala las dependencias normalmente:

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
npm install
```

### Opción 2: Instalación manual de dependencias

1. **Instala las dependencias una por una:**

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo

# Limpiar caché (opcional)
npm cache clean --force

# Instalar dependencias individualmente
npm install express
npm install cors
npm install dotenv
npm install axios
npm install form-data
```

### Opción 3: Usar otro gestor de paquetes

Si tienes **yarn** instalado:

```bash
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
yarn install
```

O instalar yarn primero:

```bash
npm install -g yarn
cd /Users/cavila/Downloads/Proyectos_IA/autovideo
yarn install
```

## Configuración de API Keys

Antes de iniciar el servidor, edita el archivo `.env` y agrega tus API keys:

```bash
# Editar con tu editor favorito
nano .env
# o
code .env
# o
open -a TextEdit .env
```

Necesitas al menos:
- `FAL_API_KEY` - Obligatorio para generar videos
- `OPENAI_API_KEY` - Opcional para títulos (si no lo tienes, se generarán títulos básicos)
- `UPLOAD_POST_API_KEY` y `UPLOAD_POST_USERNAME` - Opcional para publicar en YouTube

## Iniciar el servidor

Una vez instaladas las dependencias:

```bash
npm run dev
```

O directamente con node:

```bash
node server.js
```

El servidor estará disponible en: **http://localhost:3000**

## Verificar instalación

Si todo está bien, deberías ver:

```
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║          🎬 AutoVideo AI Server                       ║
║                                                       ║
║  ✅ Servidor corriendo en http://localhost:3000      ║
...
```

## Problemas comunes

### "Cannot find module 'express'"

Las dependencias no se instalaron. Ejecuta `npm install` de nuevo.

### "FAL_API_KEY no configurada"

No has configurado la API key en el archivo `.env`. Agrégala según las instrucciones del README.md.

### Puerto 3000 en uso

Si el puerto 3000 ya está ocupado, cámbialo en el archivo `.env`:

```
PORT=3001
```

---

**¿Necesitas ayuda?** Consulta el README.md principal para más información.
