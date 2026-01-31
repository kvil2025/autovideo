#!/bin/bash

# Script de instalación de FFmpeg para AutoVideo AI - Frame Linking
# Detecta el sistema operativo e instala FFmpeg automáticamente

echo "=========================================="
echo "🎬 AutoVideo AI - FFmpeg Setup"
echo "=========================================="
echo ""

# Detectar sistema operativo
OS="$(uname -s)"

case "${OS}" in
    Darwin*)
        echo "✅ Sistema detectado: macOS"
        echo ""
        
        # Verificar si Homebrew está instalado
        if ! command -v brew &> /dev/null; then
            echo "❌ Homebrew no está instalado"
            echo "📥 Instalando Homebrew..."
            /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
        else
            echo "✅ Homebrew encontrado"
        fi
        
        echo ""
        echo "📥 Instalando FFmpeg con Homebrew..."
        brew install ffmpeg
        ;;
        
    Linux*)
        echo "✅ Sistema detectado: Linux"
        echo ""
        
        # Detectar distribución
        if [ -f /etc/debian_version ]; then
            echo "📥 Instalando FFmpeg (Debian/Ubuntu)..."
            sudo apt-get update
            sudo apt-get install -y ffmpeg
        elif [ -f /etc/redhat-release ]; then
            echo "📥 Instalando FFmpeg (RedHat/CentOS)..."
            sudo yum install -y ffmpeg
        elif [ -f /etc/arch-release ]; then
            echo "📥 Instalando FFmpeg (Arch Linux)..."
            sudo pacman -S ffmpeg
        else
            echo "⚠️ Distribución no reconocida"
            echo "Por favor instala FFmpeg manualmente:"
            echo "https://ffmpeg.org/download.html"
            exit 1
        fi
        ;;
        
    MINGW*|MSYS*|CYGWIN*)
        echo "✅ Sistema detectado: Windows"
        echo ""
        echo "⚠️ Instalación manual requerida"
        echo ""
        echo "Opciones:"
        echo "1. Chocolatey: choco install ffmpeg"
        echo "2. Manual: https://ffmpeg.org/download.html#build-windows"
        echo ""
        exit 1
        ;;
        
    *)
        echo "❌ Sistema operativo no soportado: ${OS}"
        exit 1
        ;;
esac

echo ""
echo "=========================================="
echo "✅ Verificando instalación..."
echo "=========================================="
echo ""

if command -v ffmpeg &> /dev/null; then
    echo "✅ FFmpeg instalado correctamente!"
    echo ""
    ffmpeg -version | head -n 1
    echo ""
    echo "🎉 ¡Listo! Ahora puedes usar Frame Linking"
else
    echo "❌ FFmpeg no se pudo instalar"
    echo "Por favor instala FFmpeg manualmente"
    exit 1
fi

echo ""
echo "=========================================="
echo "📖 Próximos pasos:"
echo "=========================================="
echo ""
echo "1. Ejecuta el servidor Frame Linking:"
echo "   node server-framelink.js"
echo ""
echo "2. Abre la UI en tu navegador:"
echo "   http://localhost:3001/framelink.html"
echo ""
echo "3. Crea tu primer video largo!"
echo ""
