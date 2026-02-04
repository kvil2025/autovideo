#!/bin/bash

# Script de testing del servidor Veo 3
# Verifica que todo está configurado correctamente

echo "╔═══════════════════════════════════════════╗"
echo "║   🧪 TEST - Servidor Veo 3                ║"
echo "╚═══════════════════════════════════════════╝"
echo ""

# 1. Verificar que el servidor no está corriendo ya
echo "1️⃣  Verificando puerto 3002..."
if lsof -Pi :3002 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
    echo "⚠️  Puerto 3002 ya está en uso"
    echo "   Detener el servidor actual primero"
    exit 1
else
    echo "✅ Puerto 3002 disponible"
fi

# 2. Verificar .env
echo ""
echo "2️⃣  Verificando configuración (.env)..."
if [ ! -f ".env" ]; then
    echo "❌ .env no encontrado"
    exit 1
fi

if grep -q "GOOGLE_AI_API_KEY=AIzaSy" .env 2>/dev/null; then
    echo "✅ GOOGLE_AI_API_KEY configurada"
else
    echo "⚠️  GOOGLE_AI_API_KEY no encontrada en .env"
fi

# 3. Verificar dependencias
echo ""
echo "3️⃣  Verificando dependencias..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules encontrado"
else
    echo "⚠️  node_modules no encontrado"
    echo "   Ejecuta: npm install"
fi

# 4. Verificar archivos necesarios
echo ""
echo "4️⃣  Verificando archivos..."
FILES=(
    "server-veo3.js"
    "database.js"
    "package.json"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file NO ENCONTRADO"
    fi
done

# 5. Iniciar servidor en modo test
echo ""
echo "5️⃣  Iniciando servidor Veo 3..."
echo "   (Presiona Ctrl+C para detener)"
echo ""

node server-veo3.js
