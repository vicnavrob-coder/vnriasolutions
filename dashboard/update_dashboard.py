#!/usr/bin/env python3
"""
VNR Dashboard - Actualiza datos de Stripe y estado del sitio
Ejecutar: python3 update_dashboard.py
"""

import json
import os
import requests
from datetime import datetime, timedelta
from pathlib import Path

# Configuracion
SCRIPT_DIR = Path(__file__).parent
DATA_FILE = SCRIPT_DIR / "dashboard_data.json"
ENV_FILE = Path.home() / "agente-personal" / ".env"

# URLs a verificar
SITE_URLS = [
    "https://vnriasolutions.com",
    "https://vnriasolutions.com/bundle-premium.html",
    "https://vnriasolutions.com/blog/mejores-prompts-chatgpt-2026.html",
    "https://vnriasolutions.com/comparadores/chatgpt-vs-claude-2026.html",
    "https://vnriasolutions.com/servicios.html",
    "https://vnriasolutions.com/herramientas-ia.html",
]

# Cargar variables de entorno
def load_env():
    env_vars = {}
    if ENV_FILE.exists():
        with open(ENV_FILE) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, value = line.split("=", 1)
                    env_vars[key] = value
    return env_vars

# Verificar estado de URLs
def check_site_status():
    results = []
    for url in SITE_URLS:
        try:
            start = datetime.now()
            response = requests.get(url, timeout=10)
            elapsed = (datetime.now() - start).total_seconds() * 1000
            results.append({
                "url": url,
                "status": response.status_code,
                "ok": response.status_code == 200,
                "time_ms": round(elapsed),
            })
        except Exception as e:
            results.append({
                "url": url,
                "status": 0,
                "ok": False,
                "time_ms": 0,
                "error": str(e),
            })
    return results

# Obtener datos de Stripe
def get_stripe_data(api_key):
    if not api_key:
        return {"error": "No API key"}

    headers = {"Authorization": f"Bearer {api_key}"}
    base_url = "https://api.stripe.com/v1"

    data = {
        "balance": 0,
        "total_revenue": 0,
        "payments_today": 0,
        "payments_week": 0,
        "payments_month": 0,
        "recent_payments": [],
        "products": [],
    }

    try:
        # Balance
        r = requests.get(f"{base_url}/balance", headers=headers)
        if r.status_code == 200:
            balance = r.json()
            for b in balance.get("available", []):
                if b["currency"] == "eur":
                    data["balance"] = b["amount"] / 100

        # Pagos recientes (ultimos 30 dias)
        now = datetime.now()
        month_ago = int((now - timedelta(days=30)).timestamp())
        week_ago = int((now - timedelta(days=7)).timestamp())
        today_start = int(datetime(now.year, now.month, now.day).timestamp())

        r = requests.get(
            f"{base_url}/charges",
            headers=headers,
            params={"limit": 100, "created[gte]": month_ago}
        )

        if r.status_code == 200:
            charges = r.json().get("data", [])
            for charge in charges:
                if charge["status"] == "succeeded" and charge["paid"]:
                    amount = charge["amount"] / 100
                    created = charge["created"]

                    data["payments_month"] += 1
                    data["total_revenue"] += amount

                    if created >= week_ago:
                        data["payments_week"] += 1
                    if created >= today_start:
                        data["payments_today"] += 1

                    if len(data["recent_payments"]) < 10:
                        data["recent_payments"].append({
                            "amount": amount,
                            "currency": charge["currency"].upper(),
                            "date": datetime.fromtimestamp(created).strftime("%Y-%m-%d %H:%M"),
                            "description": charge.get("description", "Pago"),
                        })

        # Productos
        r = requests.get(f"{base_url}/products", headers=headers, params={"limit": 10, "active": "true"})
        if r.status_code == 200:
            products = r.json().get("data", [])
            for p in products:
                # Obtener precio
                price_id = p.get("default_price")
                price_amount = None
                if price_id:
                    pr = requests.get(f"{base_url}/prices/{price_id}", headers=headers)
                    if pr.status_code == 200:
                        price_amount = pr.json().get("unit_amount", 0) / 100

                data["products"].append({
                    "id": p["id"],
                    "name": p["name"],
                    "price": price_amount,
                    "active": p["active"],
                })

    except Exception as e:
        data["error"] = str(e)

    return data

# Resumen del sitio
def get_site_summary():
    return {
        "domain": "vnriasolutions.com",
        "hosting": "Vercel",
        "products": [
            {"name": "50 Prompts Basico", "price": 19, "url": "/productos/50-Prompts-ChatGPT-Profesionales-VNR.html"},
            {"name": "150 Prompts Premium", "price": 47, "url": "/productos/150-Prompts-Bundle-Premium-VNR.html"},
        ],
        "pages": {
            "landing": "/",
            "bundle": "/bundle-premium.html",
            "prompts_viral": "/blog/mejores-prompts-chatgpt-2026.html",
            "servicios": "/servicios.html",
            "herramientas": "/herramientas-ia.html",
            "hosting": "/comparadores/mejor-hosting-2026.html",
            "vpn": "/comparadores/mejor-vpn-2026.html",
        },
        "content": {
            "articulos_seo": 5,
            "comparadores": 2,
            "recursos_gratis": 2,
            "productos": 2,
        },
        "affiliate_status": {
            "stripe": "ACTIVO",
            "awin": "Cuenta activa, sin programas",
            "hostinger": "No registrado",
            "nordvpn": "No registrado",
        }
    }

def main():
    print("🔄 Actualizando dashboard VNR...")

    # Cargar env
    env = load_env()
    stripe_key = env.get("STRIPE_SECRET_KEY", "")

    # Recopilar datos
    data = {
        "updated_at": datetime.now().isoformat(),
        "site_status": check_site_status(),
        "stripe": get_stripe_data(stripe_key),
        "summary": get_site_summary(),
    }

    # Calcular metricas
    all_ok = all(s["ok"] for s in data["site_status"])
    data["health"] = {
        "site_ok": all_ok,
        "avg_response_ms": round(sum(s["time_ms"] for s in data["site_status"]) / len(data["site_status"])) if data["site_status"] else 0,
    }

    # Guardar
    with open(DATA_FILE, "w") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    print(f"✅ Datos guardados en {DATA_FILE}")
    print(f"   Sitio OK: {all_ok}")
    print(f"   Balance Stripe: €{data['stripe'].get('balance', 0):.2f}")
    print(f"   Pagos este mes: {data['stripe'].get('payments_month', 0)}")
    print(f"   Revenue mes: €{data['stripe'].get('total_revenue', 0):.2f}")

if __name__ == "__main__":
    main()
