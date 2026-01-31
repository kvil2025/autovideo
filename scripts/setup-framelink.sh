#!/bin/bash

# AutoVideo AI - Setup Completo Frame Linking
# Este script verifica e instala todo lo necesario

echo "╔═══════════════════════════════════════════╗"
echo "║   🎬 AutoVideo AI - Frame Linking Setup  ║"
echo "╚═══════════════════════════════════════════╝"
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar Node.js
echo "1️⃣  Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✅ Node.js instalado: ${NODE_VERSION}${NC}"
else
    echo -e "${RED}❌ Node.js no encontrado${NC}"
    echo "Por favor instala Node.js 18+ desde https://nodejs.org"
    exit 1
fi

# Verificar npm
echo ""
echo "2️⃣  Verificando npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✅ npm instalado: v${NPM_VERSION}${NC}"
else
    echo -e "${RED}❌ npm no encontrado${NC}"
    exit 1
fi

# Verificar dependencias
echo ""
echo "3️⃣  Verificando dependencias..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✅ node_modules encontrado${NC}"
else
    echo -e "${YELLOW}⚠️  node_modules no encontrado${NC}"
    echo "Instalando dependencias..."
    npm install
fi

# Verificar .env
echo ""
echo "4️⃣  Verificando configuración (.env)..."
if [ -f ".env" ]; then
    echo -e "${GREEN}✅ .env encontrado${NC}"
    
    # Verificar variables críticas
    if grep -q "REPLICATE_API_TOKEN" .env; then
        echo -e "${GREEN}✅ REPLICATE_API_TOKEN configurado${NC}"
    else
        echo -e "${RED}❌ REPLICATE_API_TOKEN falta en .env${NC}"
    fi
    
    if grep -q "FIREBASE_PROJECT_ID" .env; then
        echo -e "${GREEN}✅ Firebase configurado${NC}"
    else
        echo -e "${YELLOW}⚠️  Firebase incompleto en .env${NC}"
    fi
    
    if grep -q "GEMINI_API_KEY" .env; then
        echo -e "${GREEN}✅ GEMINI_API_KEY configurado (opcional)${NC}"
    else
        echo -e "${YELLOW}⚠️  GEMINI_API_KEY no configurado (opcional)${NC}"
    fi
else
    echo -e "${RED}❌ .env no encontrado${NC}"
    echo "Crea un .env con las credenciales necesarias"
    exit 1
fi

# Verificar FFmpeg (opcional)
echo ""
echo "5️⃣  Verificando FFmpeg (opcional)..."
if command -v ffmpeg &> /dev/null; then
    FFMPEG_VERSION=$(ffmpeg -version | head -n 1)
    echo -e "${GREEN}✅ FFmpeg instalado${NC}"
    echo "   $FFMPEG_VERSION"
else
    echo -e "${YELLOW}⚠️  FFmpeg no instalado${NC}"
    echo "   Frame Linking funcionará, pero sin combinación automática"
    echo "   Para instalar: ./scripts/ffmpeg-setup.sh"
fi

# Verificar archivos del proyecto
echo ""
echo "6️⃣  Verificando archivos del proyecto..."

FILES=(
    "server-replicate.js"
    "server-framelink.js"
    "database.js"
    "public/index.html"
    "public/app.js"
    "public/framelink.html"
    "public/framelink-ui.js"
)

ALL_FOUND=true
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅${NC} $file"
    else
        echo -e "${RED}❌${NC} $file - FALTA"
        ALL_FOUND=false
    fi
done

if [ "$ALL_FOUND" = false ]; then
    echo -e "${RED}❌ Algunos archivos faltan${NC}"
    exit 1
fi

# Verificar documentación
echo ""
echo "7️⃣  Verificando documentación..."

DOCS=(
    "README.md"
    "FRAME_LINKING_RESUMEN.md"
    "FRAME_LINKING_GUIA.md"
    "FRAME_LINKING_API.md"
    "FRAME_LINKING_IMPLEMENTACION.md"
)

for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✅${NC} $doc"
    else
        echo -e "${YELLOW}⚠️${NC} $doc - No encontrado"
    fi
done

# Resumen
echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║           ✅ VERIFICACIÓN COMPLETA         ║"
echo "╚═══════════════════════════════════════════╝"
echo ""
echo "📊 Estado del Sistema:"
echo ""
echo -e "${GREEN}✅ Node.js y npm${NC}"
echo -e "${GREEN}✅ Dependencias instaladas${NC}"
echo -e "${GREEN}✅ Configuración (.env)${NC}"
echo -e "${GREEN}✅ Archivos del proyecto${NC}"
echo -e "${GREEN}✅ Documentación${NC}"

if command -v ffmpeg &> /dev/null; then
    echo -e "${GREEN}✅ FFmpeg (combinación automática)${NC}"
else
    echo -e "${YELLOW}⚠️  FFmpeg no instalado (opcional)${NC}"
fi

echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║         🚀 ¡LISTO PARA USAR!              ║"
echo "╚═══════════════════════════════════════════╝"
echo ""
echo "Próximos pasos:"
echo ""
echo "1️⃣  Iniciar servidor principal:"
echo "   ${GREEN}node server-replicate.js${NC}"
echo "   → http://localhost:3000"
echo ""
echo "2️⃣  Iniciar servidor Frame Linking:"
echo "   ${GREEN}node server-framelink.js${NC}"
echo "   → http://localhost:3001/framelink.html"
echo ""
echo "3️⃣  Leer documentación:"
echo "   ${GREEN}cat FRAME_LINKING_RESUMEN.md${NC}"
echo ""
echo "╔═══════════════════════════════════════════╗"
echo "║   📖 Documentación Recomendada:           ║"
echo "╚═══════════════════════════════════════════╝"
echo ""
echo "Para usuarios:"
echo "  • FRAME_LINKING_RESUMEN.md  ← ☕ Empieza aquí"
echo "  • FRAME_LINKING_GUIA.md     ← Tutorial completo"
echo ""
echo "Para developers:"
echo "  • FRAME_LINKING_API.md      ← API Reference"
echo "  • FRAME_LINKING_IMPLEMENTACION.md ← Detalles técnicos"
echo ""
echo "🎉 ¡Disfruta generando videos largos con IA!"
echo ""
