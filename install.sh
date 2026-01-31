#!/bin/bash

echo "╔═══════════════════════════════════════════════════════╗"
echo "║                                                       ║"
echo "║     🎬 AutoVideo AI - Instalador Automático          ║"
echo "║                                                       ║"
echo "╚═══════════════════════════════════════════════════════╝"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "   Por favor instala Node.js desde: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"
echo ""

# Arreglar permisos de npm si es necesario
if [ -d "$HOME/.npm" ]; then
    echo "🔧 Arreglando permisos de npm..."
    sudo chown -R $(id -u):$(id -g) "$HOME/.npm" 2>/dev/null || true
fi

# Limpiar caché de npm
echo "🧹 Limpiando caché de npm..."
npm cache clean --force

# Instalar dependencias
echo ""
echo "📦 Instalando dependencias..."
echo ""

npm install --no-fund --no-audit

if [ $? -eq 0 ]; then
    echo ""
    echo "╔═══════════════════════════════════════════════════════╗"
    echo "║                                                       ║"
    echo "║     ✅ Instalación completada exitosamente            ║"
    echo "║                                                       ║"
    echo "╚═══════════════════════════════════════════════════════╝"
    echo ""
    echo "📝 Próximos pasos:"
    echo ""
    echo "1. Edita el archivo .env y agrega tus API keys:"
    echo "   nano .env"
    echo ""
    echo "2. Inicia el servidor:"
    echo "   npm run dev"
    echo ""
    echo "3. Abre tu navegador en:"
    echo "   http://localhost:3000"
    echo ""
else
    echo ""
    echo "╔═══════════════════════════════════════════════════════╗"
    echo "║                                                       ║"
    echo "║     ⚠️  Error en la instalación                       ║"
    echo "║                                                       ║"
    echo "╚═══════════════════════════════════════════════════════╝"
    echo ""
    echo "Consulta INSTALL.md para soluciones alternativas."
    echo ""
    exit 1
fi
