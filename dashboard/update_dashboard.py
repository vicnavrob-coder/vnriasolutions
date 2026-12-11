#!/usr/bin/env python3
"""Actualiza dashboard_data.json/.js sin abrir el panel (lo usa también el Mac).
Para ver el panel: server.py (Windows: acceso directo «Dashboard VNR»)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

import vnr_data  # noqa: E402

if __name__ == "__main__":
    d = vnr_data.collect()
    vnr_data.save(d)
    k = d["analysis"]["kpis"]
    print(f"Dashboard actualizado ({d['took_s']} s) · ingresos mes {k['revenue_month']} € · ventas 30 d {k['sales_30d']}")
    for a in d["analysis"]["alerts"]:
        print(f"  [{a['level']}] {a['title']}")
