#!/bin/bash

# Script seguro para agregar GOOGLE_AI_API_KEY al .env
# Este script NO se subirá a GitHub (.sh está en .gitignore)

ENV_FILE=".env"
API_KEY="AIzaSyBh8053S_tEdhWMVR-R5M840xl85c7JH_U"

# Verificar que .env existe
if [ ! -f "$ENV_FILE" ]; then
    echo "❌ Error: .env no encontrado"
    exit 1
fi

# Verificar que la clave no existe ya
if grep -q "GOOGLE_AI_API_KEY" "$ENV_FILE"; then
    echo "⚠️  GOOGLE_AI_API_KEY ya existe en .env"
    echo "Actualizando valor..."
    # Crear backup
    cp "$ENV_FILE" "$ENV_FILE.backup.$(date +%s)"
    # Actualizar
    sed -i '' 's/GOOGLE_AI_API_KEY=.*/GOOGLE_AI_API_KEY='"$API_KEY"'/' "$ENV_FILE"
else
    echo "➕ Agregando GOOGLE_AI_API_KEY a .env"
    echo "" >> "$ENV_FILE"
    echo "# Google AI Studio (Veo 3)" >> "$ENV_FILE"
    echo "GOOGLE_AI_API_KEY=$API_KEY" >> "$ENV_FILE"
fi

echo ""
echo "✅ GOOGLE_AI_API_KEY agregada al .env"
echo ""
echo "🔒 VERIFICACIÓN DE SEGURIDAD:"
echo "   .env está en .gitignore: $(grep -c '^\.env$' .gitignore > /dev/null && echo '✅ SÍ' || echo '❌ NO')"
echo "   .env será ignorado por git: $(git check-ignore .env > /dev/null 2>&1 && echo '✅ SÍ' || echo '⚠️  REVISAR')"
echo ""
echo "🚀 Listo para PASO 2: Crear servidor Veo 3"
