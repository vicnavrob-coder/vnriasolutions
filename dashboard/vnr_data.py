"""
VNR Dashboard - recolector de datos reales.

Fuentes:
  - Stripe (cuenta, saldo, sesiones de checkout, reembolsos, newsletter, códigos, pagos)
  - CJ Dropshipping (saldo y pedidos)
  - La web en producción (todas las URLs del sitemap, chequeo de productos digitales)
  - El repo local (artículos, productos, datos legales, git)

Uso: from vnr_data import collect; data = collect()
"""

import json
import re
import subprocess
import time
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import date, datetime, timedelta
from pathlib import Path

import requests

SCRIPT_DIR = Path(__file__).resolve().parent
REPO = SCRIPT_DIR.parent
ENV_FILE = REPO / ".env.local"
SITE = "https://vnriasolutions.com"
STRIPE = "https://api.stripe.com/v1"
CJ = "https://developers.cjdropshipping.com/api2.0/v1"
UA = {"User-Agent": "VNR-Dashboard/2.0"}

# Fecha de arranque del proyecto (CLAUDE.md) y objetivos por fase
PROJECT_START = date(2026, 11, 8)
PHASES = [
    # (mes_hasta, nombre, ingresos_min, ingresos_max, visitas_min, visitas_max, articulos)
    (2, "Fundación", 50, 250, 500, 2000, 3),
    (4, "Tracción", 800, 1700, 5000, 10000, 20),
    (6, "Escalado", 3000, 4600, 25000, 40000, 30),
    (12, "Consolidación", 8000, 13000, 100000, 100000, 60),
]

KEY_PAGES = ["/", "/tienda", "/tienda/accesorios", "/blog", "/kit-gratis", "/buscar"]


# ----------------------------------------------------------------- utilidades
def load_env():
    env = {}
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def ts(t):
    return datetime.fromtimestamp(t).strftime("%Y-%m-%d %H:%M")


def safe(fn, *a, **kw):
    """Ejecuta una fuente; si falla, devuelve {'error': ...} en vez de romper todo."""
    try:
        return fn(*a, **kw)
    except Exception as e:  # noqa: BLE001
        return {"error": f"{type(e).__name__}: {e}"}


# --------------------------------------------------------------------- Stripe
class Stripe:
    def __init__(self, key):
        self.h = {"Authorization": f"Bearer {key}", **UA}

    def get(self, path, **params):
        r = requests.get(f"{STRIPE}{path}", headers=self.h, params=params, timeout=30)
        r.raise_for_status()
        return r.json()

    def list_all(self, path, max_items=2000, **params):
        out, after = [], None
        while len(out) < max_items:
            p = dict(params, limit=100)
            if after:
                p["starting_after"] = after
            d = self.get(path, **p)
            out += d.get("data", [])
            if not d.get("has_more") or not d.get("data"):
                break
            after = d["data"][-1]["id"]
        return out

    def search_all(self, path, query, max_items=5000):
        out, page = [], None
        while len(out) < max_items:
            p = {"query": query, "limit": 100}
            if page:
                p["page"] = page
            d = self.get(path, **p)
            out += d.get("data", [])
            if not d.get("has_more"):
                break
            page = d.get("next_page")
        return out


def stripe_data(key):
    if not key:
        return {"error": "Falta STRIPE_SECRET_KEY en .env.local"}
    s = Stripe(key)
    now = datetime.now()
    since90 = int((now - timedelta(days=90)).timestamp())

    acc = s.get("/account")
    caps = acc.get("capabilities") or {}
    req = acc.get("requirements") or {}
    account = {
        "country": acc.get("country"),
        "currency": (acc.get("default_currency") or "").upper(),
        "charges_enabled": bool(acc.get("charges_enabled")),
        "payouts_enabled": bool(acc.get("payouts_enabled")),
        "details_submitted": bool(acc.get("details_submitted")),
        "card_payments": caps.get("card_payments", "desconocido"),
        "active_methods": sorted(k.replace("_payments", "") for k, v in caps.items() if v == "active" and k.endswith("_payments")),
        "currently_due": req.get("currently_due") or [],
        "past_due": req.get("past_due") or [],
        "disabled_reason": req.get("disabled_reason"),
        "name": (acc.get("business_profile") or {}).get("name") or acc.get("settings", {}).get("dashboard", {}).get("display_name"),
    }

    bal = s.get("/balance")
    balance = {
        "available": [{"amount": b["amount"] / 100, "currency": b["currency"].upper()} for b in bal.get("available", [])],
        "pending": [{"amount": b["amount"] / 100, "currency": b["currency"].upper()} for b in bal.get("pending", [])],
    }

    sessions_raw = s.list_all("/checkout/sessions", **{"created[gte]": since90})
    sessions = []
    for x in sessions_raw:
        md = x.get("metadata") or {}
        cd = x.get("customer_details") or {}
        ship = ((x.get("collected_information") or {}).get("shipping_details") or x.get("shipping_details") or {})
        country = ((ship.get("address") or {}).get("country")) or ((cd.get("address") or {}).get("country"))
        paid = x.get("status") == "complete" and x.get("payment_status") in ("paid", "no_payment_required")
        sessions.append({
            "id": x["id"],
            "created": x["created"],
            "date": ts(x["created"]),
            "status": x.get("status"),
            "payment_status": x.get("payment_status"),
            "paid": paid,
            "amount": (x.get("amount_total") or 0) / 100,
            "discount": ((x.get("total_details") or {}).get("amount_discount") or 0) / 100,
            "currency": (x.get("currency") or "eur").upper(),
            "type": md.get("product_type") or "?",
            "product": md.get("product_name") or md.get("product_slug") or "Producto",
            "slug": md.get("product_slug") or "",
            "email": cd.get("email") or x.get("customer_email") or "",
            "name": cd.get("name") or "",
            "country": country or "",
            "livemode": bool(x.get("livemode")),
        })

    refunds = [r for r in s.list_all("/refunds", **{"created[gte]": since90}) if r.get("status") == "succeeded"]

    subs = s.search_all("/customers/search", "metadata['vnr_newsletter']:'1'")
    unsubs = s.search_all("/customers/search", "metadata['vnr_newsletter']:'0'")
    newsletter = {
        "active": len(subs),
        "unsubscribed": len(unsubs),
        "subscribers": [{
            "created": ts(c["created"]),
            "day": datetime.fromtimestamp(c["created"]).strftime("%Y-%m-%d"),
            "source": (c.get("metadata") or {}).get("vnr_source", ""),
            "google": (c.get("metadata") or {}).get("vnr_google") == "1",
            "email": c.get("email") or "",
        } for c in sorted(subs, key=lambda c: c["created"], reverse=True)],
    }

    promos = [{
        "code": p["code"],
        "redeemed": p.get("times_redeemed", 0),
        "max": p.get("max_redemptions"),
        "percent_off": (p.get("coupon") or (p.get("promotion") or {}).get("coupon") or {}).get("percent_off") if isinstance(p.get("coupon"), dict) else None,
        "expires": ts(p["expires_at"]) if p.get("expires_at") else None,
    } for p in s.list_all("/promotion_codes", max_items=200, active="true")]

    payouts = [{
        "amount": p["amount"] / 100, "currency": p["currency"].upper(),
        "status": p["status"], "arrival": ts(p["arrival_date"]),
    } for p in s.get("/payouts", limit=10).get("data", [])]

    return {
        "account": account,
        "balance": balance,
        "sessions": sessions,
        "refunds": [{"amount": r["amount"] / 100, "currency": r["currency"].upper(), "date": ts(r["created"])} for r in refunds],
        "newsletter": newsletter,
        "promos": promos,
        "payouts": payouts,
    }


# ------------------------------------------------------------------------- CJ
def cj_data(token):
    if not token:
        return {"error": "Falta CJ_ACCESS_TOKEN en .env.local"}
    h = {"CJ-Access-Token": token, **UA}

    def get(path):
        r = requests.get(f"{CJ}{path}", headers=h, timeout=30)
        r.raise_for_status()
        j = r.json()
        if not j.get("result", j.get("success")):
            raise RuntimeError(j.get("message") or "Respuesta no válida de CJ")
        return j.get("data")

    b = get("/shopping/pay/getBalance") or {}
    orders, page = [], 1
    while page <= 10:
        d = get(f"/shopping/order/list?pageNum={page}&pageSize=50") or {}
        lst = d.get("list") or []
        orders += lst
        if len(orders) >= (d.get("total") or 0) or not lst:
            break
        page += 1
        time.sleep(1.1)  # límite de CJ: 1 petición/segundo

    out = []
    for o in orders:
        num = o.get("orderNum") or ""
        cjid = o.get("cjOrderId") or ""
        test = num.startswith(("VNR-TEST", "pi_test")) or cjid.startswith("SD")
        out.append({
            "id": cjid or o.get("orderId"),
            "num": num,
            "status": o.get("orderStatus") or "?",
            "amount": o.get("orderAmount") or 0,
            "product_amount": o.get("productAmount") or 0,
            "postage": o.get("postageAmount") or 0,
            "created": o.get("createDate") or "",
            "paid_at": o.get("paymentDate"),
            "tracking": o.get("trackNumber"),
            "logistic": o.get("logisticName") or "",
            "country": o.get("shippingCountryCode") or "",
            "test": test,
        })
    out.sort(key=lambda o: o["created"], reverse=True)
    return {
        "balance": b.get("amount") or 0,
        "frozen": b.get("freezeAmount") or 0,
        "orders": out,
    }


def cj_catalog():
    r = requests.get(f"{SITE}/api/cj/trending", headers=UA, timeout=30)
    d = r.json()
    return {"ok": bool(d.get("success")) and r.status_code == 200, "count": d.get("count", 0), "cached": d.get("cached", False)}


# ------------------------------------------------------------------------ Web
def check_url(url):
    t0 = time.perf_counter()
    try:
        r = requests.get(url, headers=UA, timeout=20, allow_redirects=True)
        ms = round((time.perf_counter() - t0) * 1000)
        return {"url": url, "path": url.replace(SITE, "") or "/", "status": r.status_code, "ok": r.status_code == 200, "ms": ms,
                "redirected": bool(r.history)}
    except Exception as e:  # noqa: BLE001
        return {"url": url, "path": url.replace(SITE, "") or "/", "status": 0, "ok": False, "ms": 0, "error": str(e)[:120]}


def site_data(cron_secret):
    r = requests.get(f"{SITE}/sitemap.xml", headers=UA, timeout=20)
    r.raise_for_status()
    root = ET.fromstring(r.content)
    locs = [e.text.strip() for e in root.iter() if e.tag.endswith("loc") and e.text]
    urls = sorted(set(locs) | {SITE + p if p != "/" else SITE for p in KEY_PAGES} | {f"{SITE}/robots.txt"})
    with ThreadPoolExecutor(max_workers=8) as ex:
        checks = list(ex.map(check_url, urls))

    health = None
    if cron_secret:
        try:
            hr = requests.get(f"{SITE}/api/health/productos", headers={"Authorization": f"Bearer {cron_secret}", **UA}, timeout=30)
            hj = hr.json()
            health = {"ok": bool(hj.get("ok")), "total": hj.get("total", 0), "failing": [f.get("slug") for f in hj.get("failing", [])]}
        except Exception as e:  # noqa: BLE001
            health = {"ok": False, "error": str(e)[:120]}

    ok = [c for c in checks if c["ok"]]
    key = [c for c in checks if c["path"] in KEY_PAGES or c["url"] == SITE]
    return {
        "sitemap_urls": len(locs),
        "checked": len(checks),
        "ok": len(ok),
        "broken": [c for c in checks if not c["ok"]],
        "slowest": sorted(ok, key=lambda c: c["ms"], reverse=True)[:6],
        "avg_ms": round(sum(c["ms"] for c in ok) / len(ok)) if ok else 0,
        "key_pages": sorted(key, key=lambda c: KEY_PAGES.index(c["path"]) if c["path"] in KEY_PAGES else 0),
        "health": health,
    }


# ---------------------------------------------------------------- repo local
def word_count(path):
    try:
        text = path.read_text(encoding="utf-8")
        text = re.sub(r"```.*?```", " ", text, flags=re.S)
        return len(re.findall(r"\w+", text))
    except OSError:
        return 0


def content_data():
    blog_ts = (REPO / "lib" / "blog.ts").read_text(encoding="utf-8")
    articles = []
    for block in re.split(r"\n\s*\{\s*\n", blog_ts)[1:]:
        m = lambda k: (re.search(rf"\b{k}:\s*'((?:[^'\\]|\\.)*)'", block) or [None, None])[1]  # noqa: E731
        slug = m("slug")
        if not slug:
            continue
        md = REPO / "content" / f"{slug}.md"
        articles.append({
            "slug": slug,
            "title": (m("title") or slug).replace("\\'", "'"),
            "date": m("date"),
            "updated": m("updated"),
            "words": word_count(md) if md.exists() else 0,
            "url": f"{SITE}/blog/{slug}",
        })
    articles.sort(key=lambda a: a.get("updated") or a.get("date") or "", reverse=True)

    legacy = sorted(p.stem for p in (REPO / "public" / "blog").glob("*.html") if p.name != "index.html")
    enc = sorted(p.name.replace(".md.enc", "") for p in (REPO / "content" / "productos").glob("*.md.enc"))
    products = [p for p in enc if p != "kit-gratis"]

    legal_ts = (REPO / "lib" / "legal.ts").read_text(encoding="utf-8")
    legal_missing = [k for k, label in (("ownerName", "nombre legal"), ("taxId", "NIF/ID fiscal"), ("address", "domicilio"))
                     if re.search(rf"\b{k}:\s*''", legal_ts)]
    legal_labels = {"ownerName": "nombre legal", "taxId": "NIF/ID fiscal", "address": "domicilio"}

    return {
        "articles": articles,
        "legacy_html": legacy,
        "digital_products": len(products),
        "has_free_kit": "kit-gratis" in enc,
        "legal_missing": [legal_labels[k] for k in legal_missing],
    }


def git_data():
    def git(*args):
        return subprocess.run(["git", *args], cwd=REPO, capture_output=True, text=True, encoding="utf-8", timeout=20).stdout.strip()

    log = git("log", "-12", "--pretty=format:%h\x1f%ad\x1f%s", "--date=format:%Y-%m-%d %H:%M")
    commits = [dict(zip(("hash", "date", "subject"), l.split("\x1f"))) for l in log.splitlines() if l]
    status = [l for l in git("status", "--porcelain").splitlines() if l]
    ahead = git("rev-list", "--count", "@{u}..HEAD") or "0"
    return {"commits": commits, "uncommitted": len(status), "unpushed": int(ahead) if ahead.isdigit() else 0,
            "branch": git("rev-parse", "--abbrev-ref", "HEAD")}


# ---------------------------------------------------------------- análisis
def month_index(today):
    return (today.year - PROJECT_START.year) * 12 + today.month - PROJECT_START.month + (1 if today.day >= PROJECT_START.day else 0)


def analyse(d):
    today = date.today()
    now = datetime.now()
    st = d["stripe"] if "error" not in d["stripe"] else {}
    sessions = st.get("sessions", [])
    live = [x for x in sessions if x["livemode"]]
    paid = [x for x in live if x["paid"]]

    def since(days):
        return int((now - timedelta(days=days)).timestamp())

    month_start = int(datetime(today.year, today.month, 1).timestamp())
    prev_start = int(datetime(today.year - (today.month == 1), (today.month - 2) % 12 + 1, 1).timestamp())
    today_start = int(datetime(today.year, today.month, today.day).timestamp())
    sum_ = lambda xs: round(sum(x["amount"] for x in xs), 2)  # noqa: E731

    refunds_month = sum(r["amount"] for r in st.get("refunds", []) if r["date"] >= today.strftime("%Y-%m-01"))
    started30 = [x for x in live if x["created"] >= since(30)]
    paid30 = [x for x in paid if x["created"] >= since(30)]

    # Serie diaria 30 días
    days = [(today - timedelta(days=i)) for i in range(29, -1, -1)]
    daily = []
    for dd in days:
        k = dd.strftime("%Y-%m-%d")
        day_sessions = [x for x in live if x["date"].startswith(k)]
        daily.append({
            "day": k,
            "revenue": sum_([x for x in day_sessions if x["paid"]]),
            "paid": sum(1 for x in day_sessions if x["paid"]),
            "abandoned": sum(1 for x in day_sessions if not x["paid"] and x["status"] == "expired"),
            "open": sum(1 for x in day_sessions if x["status"] == "open"),
            "subs": sum(1 for s in st.get("newsletter", {}).get("subscribers", []) if s["day"] == k),
        })

    # Productos: ingresos e intentos
    prods = {}
    for x in [x for x in live if x["created"] >= since(90)]:
        p = prods.setdefault(x["product"], {"product": x["product"], "type": x["type"], "revenue": 0, "sales": 0, "attempts": 0})
        p["attempts"] += 1
        if x["paid"]:
            p["sales"] += 1
            p["revenue"] = round(p["revenue"] + x["amount"], 2)
    top = sorted(prods.values(), key=lambda p: (p["revenue"], p["attempts"]), reverse=True)

    countries = {}
    for x in paid:
        if x["country"]:
            countries[x["country"]] = countries.get(x["country"], 0) + 1

    m = max(1, month_index(today))
    phase = next(p for p in PHASES if m <= p[0])
    rev_month = sum_([x for x in paid if x["created"] >= month_start])

    kpis = {
        "revenue_today": sum_([x for x in paid if x["created"] >= today_start]),
        "revenue_month": rev_month,
        "revenue_prev_month": sum_([x for x in paid if prev_start <= x["created"] < month_start]),
        "revenue_30d": sum_(paid30),
        "revenue_digital_30d": sum_([x for x in paid30 if x["type"] == "digital"]),
        "revenue_physical_30d": sum_([x for x in paid30 if x["type"] == "physical"]),
        "refunds_month": round(refunds_month, 2),
        "sales_30d": len(paid30),
        "sales_month": len([x for x in paid if x["created"] >= month_start]),
        "checkouts_30d": len(started30),
        "abandoned_30d": len([x for x in started30 if not x["paid"]]),
        "conversion_30d": round(100 * len(paid30) / len(started30), 1) if started30 else None,
        "aov_30d": round(sum_(paid30) / len(paid30), 2) if paid30 else None,
        "customers_total": len({x["email"] for x in paid if x["email"]}),
        "subscribers": st.get("newsletter", {}).get("active", 0),
        "subscribers_7d": sum(1 for s in st.get("newsletter", {}).get("subscribers", []) if s["day"] >= (today - timedelta(days=7)).strftime("%Y-%m-%d")),
    }

    content = d["content"] if "error" not in d["content"] else {}
    goals = {
        "month": m,
        "phase": phase[1],
        "phase_until_month": phase[0],
        "items": [
            {"label": "Ingresos este mes", "value": rev_month, "target": phase[2], "stretch": phase[3], "unit": "€"},
            {"label": "Artículos en el blog", "value": len(content.get("articles", [])), "target": phase[6], "unit": ""},
            {"label": "Productos digitales", "value": content.get("digital_products", 0), "target": 3 if m <= 2 else 6, "unit": ""},
            {"label": "Suscriptores newsletter", "value": kpis["subscribers"], "target": 50 if m <= 2 else 300, "unit": ""},
            {"label": "Visitas orgánicas / mes", "value": None, "target": phase[4], "unit": "", "note": "GA4 sin conectar al panel"},
        ],
    }

    return {"kpis": kpis, "daily": daily, "top_products": top[:10], "countries": countries, "goals": goals,
            "recent_sessions": sorted(live, key=lambda x: x["created"], reverse=True)[:25],
            "test_sessions": len(sessions) - len(live), "alerts": alerts(d, kpis)}


def alerts(d, kpis):
    out = []
    add = lambda level, title, detail="", action=None, url=None: out.append(  # noqa: E731
        {"level": level, "title": title, "detail": detail, "action": action, "url": url})

    for src, label in (("stripe", "Stripe"), ("cj", "CJ Dropshipping"), ("site", "la web"), ("content", "el repo")):
        if isinstance(d.get(src), dict) and "error" in d[src]:
            add("critical", f"No se pudieron leer los datos de {label}", d[src]["error"])

    st = d["stripe"] if "error" not in d["stripe"] else None
    if st:
        a = st["account"]
        if not a["charges_enabled"]:
            due = ", ".join(a["currently_due"] + a["past_due"]) or "revisa el panel de Stripe"
            add("critical", "Stripe NO puede cobrar: los pagos con tarjeta están desactivados",
                f"charges_enabled = false · card_payments = {a['card_payments']}. Ningún cliente puede completar una compra. Pendiente: {due}.",
                "Abrir Stripe", "https://dashboard.stripe.com/account/status")
        if not a["payouts_enabled"]:
            add("warning", "Stripe no puede transferirte dinero (payouts desactivados)",
                "Hay que completar la verificación de la cuenta y la cuenta bancaria.", "Abrir Stripe", "https://dashboard.stripe.com/settings/payouts")
        for p in st["promos"]:
            if p["code"].startswith("PRUEBA"):
                add("warning", f"Código de prueba activo: {p['code']}",
                    f"Usado {p['redeemed']} de {p['max'] or '∞'} veces. Desactívalo cuando termines la prueba.",
                    "Códigos en Stripe", "https://dashboard.stripe.com/coupons")
        if kpis["checkouts_30d"] and not kpis["sales_30d"]:
            add("warning", f"{kpis['checkouts_30d']} compras iniciadas y 0 pagadas en 30 días",
                "Todas caducaron sin pagar." + (" Encaja con los cobros desactivados en Stripe." if not a["charges_enabled"] else ""))

    cj = d["cj"] if "error" not in d["cj"] else None
    if cj:
        unpaid_real = [o for o in cj["orders"] if not o["test"] and not o["paid_at"] and o["status"] in ("CREATED", "UNPAID", "IN_CART")]
        if unpaid_real:
            add("critical", f"{len(unpaid_real)} pedido(s) de clientes sin pagar en CJ",
                f"Total {sum(o['amount'] for o in unpaid_real):.2f} $. CJ no los envía hasta que se paguen.",
                "Pagar en CJ", "https://www.cjdropshipping.com/myCJ.html#/order/list")
        tests = [o for o in cj["orders"] if o["test"]]
        if tests:
            add("info", f"{len(tests)} pedido(s) de prueba (sandbox) en CJ", "No se envían ni se cobran. Se pueden ignorar.")

    site = d["site"] if "error" not in d["site"] else None
    if site:
        if site["broken"]:
            add("critical", f"{len(site['broken'])} URL(s) de la web con error",
                ", ".join(f"{b['path']} ({b['status'] or 'sin respuesta'})" for b in site["broken"][:5]))
        slow = [c for c in site["slowest"] if c["ms"] > 3000]
        if slow:
            add("warning", f"{len(slow)} página(s) tardan más de 3 s", ", ".join(f"{c['path']} ({c['ms']} ms)" for c in slow))
        h = site.get("health")
        if h and not h.get("ok"):
            add("critical", "Productos digitales: fallo al descifrar el contenido en producción",
                ", ".join(h.get("failing") or []) or h.get("error", ""))

    c = d["content"] if "error" not in d["content"] else None
    if c:
        if c["legal_missing"]:
            add("warning", "Faltan datos del titular en el aviso legal", "Falta: " + ", ".join(c["legal_missing"]) + " (lib/legal.ts).")
        if c["legacy_html"]:
            add("info", f"{len(c['legacy_html'])} artículos antiguos sin migrar al blog nuevo",
                "Están en public/blog/ como HTML suelto: no salen en el sitemap ni en el blog.")

    add("info", "GA4 y Search Console aún no están conectados al panel",
        "Las visitas y las posiciones en Google se ven en sus webs (accesos rápidos).")
    order = {"critical": 0, "warning": 1, "info": 2}
    return sorted(out, key=lambda x: order[x["level"]])


# ---------------------------------------------------------------- principal
def collect():
    env = load_env()
    t0 = time.perf_counter()
    with ThreadPoolExecutor(max_workers=6) as ex:
        f = {
            "stripe": ex.submit(safe, stripe_data, env.get("STRIPE_SECRET_KEY")),
            "cj": ex.submit(safe, cj_data, env.get("CJ_ACCESS_TOKEN")),
            "cj_catalog": ex.submit(safe, cj_catalog),
            "site": ex.submit(safe, site_data, env.get("CRON_SECRET")),
            "content": ex.submit(safe, content_data),
            "git": ex.submit(safe, git_data),
        }
        d = {k: v.result() for k, v in f.items()}
    d["analysis"] = analyse(d)
    d["updated_at"] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    d["took_s"] = round(time.perf_counter() - t0, 1)
    return d


def save(d):
    (SCRIPT_DIR / "dashboard_data.json").write_text(json.dumps(d, indent=1, ensure_ascii=False), encoding="utf-8")
    (SCRIPT_DIR / "dashboard_data.js").write_text("window.DASHBOARD_DATA = " + json.dumps(d, ensure_ascii=False) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    data = collect()
    save(data)
    a = data["analysis"]
    print(json.dumps({"took_s": data["took_s"], "kpis": a["kpis"], "alerts": [x["title"] for x in a["alerts"]],
                      "errors": {k: v["error"] for k, v in data.items() if isinstance(v, dict) and "error" in v}}, indent=1, ensure_ascii=False))
