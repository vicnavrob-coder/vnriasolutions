#!/bin/bash
# Abrir Dashboard VNR
# Uso: ./abrir_dashboard.sh

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "🔄 Actualizando datos..."
python3 "$SCRIPT_DIR/update_dashboard.py"

echo "🌐 Abriendo dashboard..."
open "$SCRIPT_DIR/index.html"
