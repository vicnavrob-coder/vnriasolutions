#!/bin/bash

# Script de Setup Rápido - API Key de Groq

echo "======================================================================"
echo "🔑 SETUP API KEY - Sistema SEO Automático"
echo "======================================================================"
echo ""
echo "Este script configurará tu API key de Groq."
echo ""

# Verificar si ya existe .env
if [ -f ".env" ]; then
    echo "⚠️  Ya existe un archivo .env"
    read -p "¿Quieres sobrescribirlo? (s/n): " overwrite
    if [ "$overwrite" != "s" ]; then
        echo "❌ Setup cancelado"
        exit 1
    fi
    mv .env .env.backup
    echo "✅ Backup creado: .env.backup"
fi

# Pedir API key
echo ""
echo "Ingresa tu API key de Groq (empieza con gsk_...):"
read -p "API Key: " api_key

# Validar formato
if [[ ! $api_key =~ ^gsk_ ]]; then
    echo "❌ Error: La API key debe empezar con 'gsk_'"
    echo "   Ejemplo: gsk_abc123..."
    exit 1
fi

# Crear .env
cat > .env << EOF
# Groq API (Gratis - Obtener en https://console.groq.com)
GROQ_API_KEY=$api_key

# Configuración General
ARTICLES_PER_DAY=3
MIN_WORDS=1500
MAX_WORDS=2500

# Categorías de Interés (separadas por coma)
CATEGORIES=Inteligencia Artificial,Tecnología,Productividad,Negocios,Marketing Digital

# Monetización
ENABLE_AFFILIATE_LINKS=true
ENABLE_ADSENSE=true

# Modo de Operación
AUTO_PUBLISH=false  # true = publica automáticamente, false = requiere aprobación
APPROVAL_REQUIRED=true

# GitHub (para auto-deploy)
GITHUB_REPO_PATH=/Users/victornavarroroberto/agente-personal/vnriasolutions/prototipo
GIT_COMMIT_AUTO=true

# Telegram (opcional - para notificaciones)
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=

# URLs
SITE_URL=https://vnriasolutions.com
BLOG_PATH=/blog/
EOF

echo ""
echo "✅ Archivo .env creado correctamente"
echo ""

# Validar API key con test
echo "🔍 Validando API key..."
python3 << 'PYTHON'
import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

try:
    client = Groq(api_key=os.getenv('GROQ_API_KEY'))

    # Test simple
    response = client.chat.completions.create(
        messages=[{"role": "user", "content": "Di 'OK' si recibes esto"}],
        model="llama-3.1-70b-versatile",
        max_tokens=10,
        temperature=0
    )

    print("✅ API Key válida y funcionando")
    print(f"   Respuesta de Groq: {response.choices[0].message.content}")
    exit(0)

except Exception as e:
    print(f"❌ Error validando API key: {e}")
    exit(1)

PYTHON

if [ $? -eq 0 ]; then
    echo ""
    echo "======================================================================"
    echo "🎉 SETUP COMPLETADO"
    echo "======================================================================"
    echo ""
    echo "El sistema está listo para usar."
    echo ""
    echo "Próximos pasos:"
    echo "  1. Ejecutar primera prueba: python3 main.py"
    echo "  2. Revisar artículos generados en: drafts/"
    echo "  3. Publicar (si quieres): python3 publisher.py --all"
    echo ""
else
    echo ""
    echo "❌ La validación falló. Revisa tu API key e intenta de nuevo."
    echo ""
fi
