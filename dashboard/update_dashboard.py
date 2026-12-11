#!/usr/bin/env python3
"""
VNR Dashboard - Actualiza datos de Stripe, clientes y pedidos
Ejecutar: python3 update_dashboard.py
"""

import json
import os
import sys
import requests

# Consola de Windows: evitar errores con emojis
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
from datetime import datetime, timedelta
from pathlib import Path

# Configuracion
SCRIPT_DIR = Path(__file__).parent
DATA_FILE = SCRIPT_DIR / "dashboard_data.json"
ENV_FILE = SCRIPT_DIR.parent / ".env.local"
ENV_FILE_ALT = Path.home() / "agente-personal" / ".env"

# URLs a verificar
SITE = "https://vnriasolutions.com"
SITE_URLS = [
    SITE,
    f"{SITE}/tienda",
    f"{SITE}/tienda/accesorios",
    f"{SITE}/blog",
    f"{SITE}/kit-gratis",
    f"{SITE}/sitemap.xml",
]

def load_env():
    """Cargar variables de entorno"""
    env_vars = {}
    # Intentar primero .env.local del proyecto
    env_file = ENV_FILE if ENV_FILE.exists() else ENV_FILE_ALT
    if env_file.exists():
        with open(env_file, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, value = line.split("=", 1)
                    env_vars[key.strip()] = value.strip().strip('"').strip("'")
    return env_vars

def check_site_status():
    """Verificar estado de URLs"""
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

def get_stripe_data(api_key):
    """Obtener datos de Stripe: balance, pagos, productos"""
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

    except Exception as e:
        data["error"] = str(e)

    return data

def get_customers_and_orders(api_key):
    """Obtener clientes y pedidos de Stripe Checkout Sessions"""
    if not api_key:
        return {"customers": [], "orders": [], "error": "No API key"}

    headers = {"Authorization": f"Bearer {api_key}"}
    base_url = "https://api.stripe.com/v1"

    customers = []
    orders = []
    seen_emails = set()

    try:
        # Obtener checkout sessions completadas
        r = requests.get(
            f"{base_url}/checkout/sessions",
            headers=headers,
            params={
                "limit": 100,
                "status": "complete",
                "expand[]": "data.line_items"
            }
        )

        if r.status_code == 200:
            sessions = r.json().get("data", [])

            for session in sessions:
                # Extraer datos del cliente
                email = session.get("customer_details", {}).get("email") or session.get("customer_email")
                name = session.get("customer_details", {}).get("name", "")
                phone = session.get("customer_details", {}).get("phone", "")

                # Direccion de envio
                shipping = session.get("shipping_details") or session.get("customer_details", {})
                address = shipping.get("address", {})

                # Agregar cliente si es nuevo
                if email and email not in seen_emails:
                    seen_emails.add(email)
                    customers.append({
                        "email": email,
                        "name": name,
                        "phone": phone,
                        "address": {
                            "line1": address.get("line1", ""),
                            "line2": address.get("line2", ""),
                            "city": address.get("city", ""),
                            "postal_code": address.get("postal_code", ""),
                            "country": address.get("country", ""),
                        },
                        "created": datetime.fromtimestamp(session["created"]).strftime("%Y-%m-%d"),
                    })

                # Extraer datos del pedido
                metadata = session.get("metadata", {})
                amount = session.get("amount_total", 0) / 100

                # Nombre del producto
                product_name = metadata.get("product_slug", "Producto")
                line_items = session.get("line_items", {}).get("data", [])
                if line_items:
                    product_name = line_items[0].get("description", product_name)

                orders.append({
                    "id": session["id"][:20],
                    "date": datetime.fromtimestamp(session["created"]).strftime("%Y-%m-%d %H:%M"),
                    "customer_email": email,
                    "customer_name": name,
                    "product": product_name,
                    "amount": amount,
                    "currency": session.get("currency", "eur").upper(),
                    "status": "paid" if session.get("payment_status") == "paid" else "pending",
                    "cj_sku": metadata.get("cj_sku", ""),
                    "shipping_address": f"{address.get('line1', '')}, {address.get('city', '')} {address.get('postal_code', '')}",
                })

    except Exception as e:
        return {"customers": [], "orders": [], "error": str(e)}

    # Ordenar por fecha (mas reciente primero)
    customers.sort(key=lambda x: x["created"], reverse=True)
    orders.sort(key=lambda x: x["date"], reverse=True)

    return {
        "customers": customers,
        "orders": orders,
        "total_customers": len(customers),
        "total_orders": len(orders),
    }

def get_cj_data():
    """Obtener datos de CJ Dropshipping API"""
    try:
        # Trending products
        r = requests.get(f"{SITE}/api/cj/trending", timeout=15)
        if r.status_code == 200:
            data = r.json()
            return {
                "trending_count": data.get("count", 0),
                "trending_cached": data.get("cached", False),
                "api_ok": data.get("success", False),
            }
    except Exception as e:
        return {"error": str(e), "api_ok": False}
    return {"api_ok": False}

def get_site_summary():
    """Resumen del sitio"""
    cj_data = get_cj_data()
    return {
        "domain": "vnriasolutions.com",
        "hosting": "Vercel",
        "sections": {
            "tienda_digital": "/tienda",
            "tienda_fisica": "/tienda/accesorios",
            "blog": "/blog",
        },
        "products_digital": len(list((SCRIPT_DIR.parent / "content" / "productos").glob("*.md.enc"))) - 1,  # sin kit-gratis
        "products_physical_cj": cj_data.get("trending_count", 0),
        "cj_api_ok": cj_data.get("api_ok", False),
    }

def main():
    print("🔄 Actualizando dashboard VNR...")

    # Cargar env
    env = load_env()
    stripe_key = env.get("STRIPE_SECRET_KEY", "")

    if not stripe_key:
        print("⚠️  No se encontro STRIPE_SECRET_KEY")
        print(f"   Buscando en: {ENV_FILE} o {ENV_FILE_ALT}")

    # Recopilar datos
    print("   📊 Obteniendo datos de Stripe...")
    stripe_data = get_stripe_data(stripe_key)

    print("   👥 Obteniendo clientes y pedidos...")
    customers_data = get_customers_and_orders(stripe_key)

    print("   🌐 Verificando estado del sitio...")
    site_status = check_site_status()

    data = {
        "updated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "site_status": site_status,
        "stripe": stripe_data,
        "customers": customers_data.get("customers", []),
        "orders": customers_data.get("orders", []),
        "stats": {
            "total_customers": customers_data.get("total_customers", 0),
            "total_orders": customers_data.get("total_orders", 0),
            "customers_this_week": len([c for c in customers_data.get("customers", [])
                                        if c["created"] >= (datetime.now() - timedelta(days=7)).strftime("%Y-%m-%d")]),
        },
        "summary": get_site_summary(),
    }

    # Calcular metricas de salud
    all_ok = all(s["ok"] for s in site_status)
    data["health"] = {
        "site_ok": all_ok,
        "avg_response_ms": round(sum(s["time_ms"] for s in site_status) / len(site_status)) if site_status else 0,
    }

    # Guardar
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    # Copia como .js: el navegador no deja leer el .json desde file://
    with open(SCRIPT_DIR / "dashboard_data.js", "w", encoding="utf-8") as f:
        f.write("window.DASHBOARD_DATA = ")
        json.dump(data, f, ensure_ascii=False)
        f.write(";\n")

    print(f"\n✅ Dashboard actualizado")
    print(f"   📁 Datos guardados en: {DATA_FILE}")
    print(f"   🌐 Sitio OK: {all_ok}")
    print(f"   💰 Balance Stripe: €{stripe_data.get('balance', 0):.2f}")
    print(f"   📦 Pagos este mes: {stripe_data.get('payments_month', 0)}")
    print(f"   💵 Revenue mes: €{stripe_data.get('total_revenue', 0):.2f}")
    print(f"   👥 Total clientes: {customers_data.get('total_customers', 0)}")
    print(f"   🛒 Total pedidos: {customers_data.get('total_orders', 0)}")
    print(f"   📦 Productos CJ: {data['summary'].get('products_physical_cj', 0)}")
    print(f"   🔗 API CJ: {'✅ OK' if data['summary'].get('cj_api_ok') else '❌ Error'}")

if __name__ == "__main__":
    main()
