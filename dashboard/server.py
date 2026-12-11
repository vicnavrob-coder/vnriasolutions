"""
VNR Dashboard - servidor local (solo 127.0.0.1).

- Sirve el panel en http://127.0.0.1:8765 y lo abre en el perfil de Chrome del proyecto.
- /api/data            datos (caché 5 min; ?force=1 fuerza la actualización)
- /api/tareas          GET lista / POST guarda (tareas.json, no va a git)
- Se apaga solo tras 60 min sin peticiones. Si ya está en marcha, solo abre el navegador.

Uso: pythonw server.py   (el acceso directo del escritorio hace esto)
"""

import json
import os
import socket
import subprocess
import sys
import threading
import time
import traceback
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(DIR))
import vnr_data  # noqa: E402

HOST, PORT = "127.0.0.1", 8765
URL = f"http://{HOST}:{PORT}/"
CACHE_TTL = 300
IDLE_LIMIT = 60 * 60
TASKS_FILE = DIR / "tareas.json"
LOG_FILE = DIR / "server.log"
CHROME_PROFILE = "Profile 1"  # perfil de Chrome con la cuenta de VNR

DEFAULT_TASKS = [
    {"id": "stripe-cobros", "text": "Activar los cobros en Stripe (pagos con tarjeta desactivados)", "done": False, "owner": "Víctor"},
    {"id": "search-console", "text": "Dar de alta https://vnriasolutions.com/sitemap.xml en Search Console", "done": False, "owner": "Víctor"},
    {"id": "legal", "text": "Rellenar nombre legal, NIF/ID y domicilio en lib/legal.ts", "done": False, "owner": "Víctor"},
    {"id": "iva", "text": "Consultar con el gestor el IVA de ventas digitales a la UE (cuenta suiza)", "done": False, "owner": "Víctor"},
    {"id": "oauth", "text": "Crear credenciales OAuth de Google y añadirlas en Vercel", "done": False, "owner": "Víctor"},
    {"id": "promo", "text": "Desactivar el código PRUEBAVNR412WV tras la prueba", "done": False, "owner": "Víctor"},
    {"id": "cj-pago", "text": "CJ: meter saldo y poner CJ_PAY_TYPE=2 en Vercel (o pagar pedidos a mano)", "done": False, "owner": "Víctor"},
    {"id": "smtp", "text": "Dar un SMTP para enviar emails (bienvenida y newsletter)", "done": False, "owner": "Víctor"},
    {"id": "migrar-blog", "text": "Migrar los artículos HTML antiguos al blog nuevo", "done": False, "owner": "Agente"},
    {"id": "long-tail", "text": "Publicar artículos long-tail nuevos", "done": False, "owner": "Agente"},
]

state = {"data": None, "fetched": 0.0, "refreshing": False, "last_request": time.time(), "error": None}
lock = threading.Lock()


def log(msg):
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(f"{time.strftime('%Y-%m-%d %H:%M:%S')} {msg}\n")


def refresh():
    with lock:
        if state["refreshing"]:
            return
        state["refreshing"] = True
    try:
        d = vnr_data.collect()
        vnr_data.save(d)
        state.update(data=d, fetched=time.time(), error=None)
    except Exception as e:  # noqa: BLE001
        state["error"] = f"{type(e).__name__}: {e}"
        log(traceback.format_exc())
    finally:
        state["refreshing"] = False


def load_disk_cache():
    p = DIR / "dashboard_data.json"
    try:
        d = json.loads(p.read_text(encoding="utf-8"))
        if "analysis" in d:
            state.update(data=d, fetched=p.stat().st_mtime)
    except (OSError, ValueError):
        pass


def load_tasks():
    try:
        return json.loads(TASKS_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return DEFAULT_TASKS


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def send(self, code, body, ctype="application/json; charset=utf-8"):
        raw = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        state["last_request"] = time.time()
        u = urlparse(self.path)
        if u.path in ("/", "/index.html"):
            return self.send(200, (DIR / "index.html").read_bytes(), "text/html; charset=utf-8")
        if u.path == "/api/data":
            force = parse_qs(u.query).get("force") == ["1"]
            stale = time.time() - state["fetched"] > CACHE_TTL
            if state["data"] is None:
                refresh()  # primera carga: esperar
            elif force or stale:
                threading.Thread(target=refresh, daemon=True).start()
                time.sleep(0.05)
            return self.send(200, {"data": state["data"], "refreshing": state["refreshing"],
                                   "fetched": state["fetched"], "error": state["error"]})
        if u.path == "/api/tareas":
            return self.send(200, load_tasks())
        if u.path == "/api/ping":
            return self.send(200, {"ok": True})
        self.send(404, {"error": "No encontrado"})

    def do_POST(self):
        state["last_request"] = time.time()
        if urlparse(self.path).path != "/api/tareas":
            return self.send(404, {"error": "No encontrado"})
        try:
            body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"[]")
            if not isinstance(body, list):
                raise ValueError("Se esperaba una lista")
            clean = [{"id": str(t.get("id"))[:60], "text": str(t.get("text", ""))[:300], "done": bool(t.get("done")),
                      "owner": str(t.get("owner", ""))[:20]} for t in body if isinstance(t, dict) and t.get("text")]
            TASKS_FILE.write_text(json.dumps(clean, indent=1, ensure_ascii=False), encoding="utf-8")
            self.send(200, clean)
        except (ValueError, TypeError) as e:
            self.send(400, {"error": str(e)})


def open_browser():
    chrome = next((p for p in (
        Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("LOCALAPPDATA", "")) / "Google/Chrome/Application/chrome.exe",
    ) if p.exists()), None)
    if chrome:
        subprocess.Popen([str(chrome), f"--profile-directory={CHROME_PROFILE}", URL])
    else:
        import webbrowser
        webbrowser.open(URL)


def port_in_use():
    with socket.socket() as s:
        s.settimeout(0.5)
        return s.connect_ex((HOST, PORT)) == 0


def watchdog(server):
    while True:
        time.sleep(30)
        if time.time() - state["last_request"] > IDLE_LIMIT:
            log("Apagado por inactividad")
            server.shutdown()
            return


def main():
    if port_in_use():
        open_browser()
        return
    load_disk_cache()
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    threading.Thread(target=refresh, daemon=True).start()
    threading.Thread(target=watchdog, args=(server,), daemon=True).start()
    if "--no-browser" not in sys.argv:
        open_browser()
    log(f"Servidor en {URL}")
    server.serve_forever()


if __name__ == "__main__":
    try:
        main()
    except Exception:  # noqa: BLE001
        log(traceback.format_exc())
        raise
