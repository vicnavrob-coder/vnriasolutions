#!/usr/bin/env python3
"""
Script para actualizar el Measurement ID de Google Analytics 4
en todos los archivos HTML del proyecto vnriasolutions.

Uso:
    python3 config/update_ga4_id.py G-ABC1234567

Autor: Nexus (VNR.IAsolutions Growth Agent)
Fecha: 08 Nov 2026
"""

import sys
import re
from pathlib import Path

# ID placeholder a reemplazar
PLACEHOLDER = "G-XXXXXXXXXX"

# Archivos a actualizar (relativo a la raíz del proyecto)
FILES_TO_UPDATE = [
    "index.html",
    "public/blog/tutorial-claude-espanol.html",
]

def validate_measurement_id(measurement_id):
    """
    Valida que el Measurement ID tenga el formato correcto.

    Formato válido: G-XXXXXXXXXX (G- seguido de caracteres alfanuméricos)

    Args:
        measurement_id (str): ID a validar

    Returns:
        bool: True si es válido, False si no
    """
    pattern = r'^G-[A-Z0-9]{10}$'
    return bool(re.match(pattern, measurement_id))

def update_file(file_path, old_id, new_id):
    """
    Actualiza el Measurement ID en un archivo.

    Args:
        file_path (Path): Ruta al archivo
        old_id (str): ID a reemplazar
        new_id (str): Nuevo ID

    Returns:
        bool: True si se actualizó, False si no se encontró el ID
    """
    try:
        content = file_path.read_text(encoding='utf-8')

        if old_id not in content:
            return False

        # Reemplazar todas las ocurrencias
        updated_content = content.replace(old_id, new_id)

        # Guardar
        file_path.write_text(updated_content, encoding='utf-8')

        # Contar ocurrencias actualizadas
        count = content.count(old_id)

        print(f"✅ {file_path}: {count} ocurrencia(s) actualizada(s)")
        return True

    except Exception as e:
        print(f"❌ Error actualizando {file_path}: {e}")
        return False

def main():
    """Función principal."""

    # Verificar argumentos
    if len(sys.argv) != 2:
        print("❌ Uso: python3 config/update_ga4_id.py G-XXXXXXXXXX")
        print("\nEjemplo:")
        print("  python3 config/update_ga4_id.py G-ABC1234567")
        sys.exit(1)

    new_id = sys.argv[1].strip().upper()

    # Validar formato
    if not validate_measurement_id(new_id):
        print(f"❌ Error: '{new_id}' no es un Measurement ID válido")
        print("\nEl formato debe ser: G-XXXXXXXXXX")
        print("Ejemplo: G-ABC1234567")
        sys.exit(1)

    # Obtener directorio raíz del proyecto
    script_dir = Path(__file__).parent
    project_root = script_dir.parent

    print(f"\n🔄 Actualizando Measurement ID: {PLACEHOLDER} → {new_id}")
    print(f"📁 Directorio del proyecto: {project_root}\n")

    # Actualizar archivos
    updated_count = 0
    not_found_count = 0

    for file_rel_path in FILES_TO_UPDATE:
        file_path = project_root / file_rel_path

        if not file_path.exists():
            print(f"⚠️  {file_rel_path}: Archivo no encontrado (saltando)")
            continue

        if update_file(file_path, PLACEHOLDER, new_id):
            updated_count += 1
        else:
            print(f"ℹ️  {file_rel_path}: No se encontró el placeholder (ya actualizado?)")
            not_found_count += 1

    # Resumen
    print(f"\n{'='*60}")
    print(f"✅ Archivos actualizados: {updated_count}")
    print(f"ℹ️  Archivos sin cambios: {not_found_count}")

    if updated_count > 0:
        print(f"\n🎉 ¡Listo! El Measurement ID se actualizó correctamente.")
        print(f"\n📋 Próximos pasos:")
        print(f"   1. Revisa los cambios: git diff")
        print(f"   2. Haz commit: git add . && git commit -m 'Add GA4 tracking'")
        print(f"   3. Deploy: git push (Vercel auto-deploy)")
        print(f"   4. Verifica en GA4 Real-time (tarda ~2 min en aparecer)")
    else:
        print(f"\n⚠️  No se actualizó ningún archivo.")
        print(f"   Posibles razones:")
        print(f"   - Ya estaba actualizado con otro ID")
        print(f"   - Los archivos no existen")
        print(f"   - El placeholder cambió")

    print(f"{'='*60}\n")

if __name__ == "__main__":
    main()
