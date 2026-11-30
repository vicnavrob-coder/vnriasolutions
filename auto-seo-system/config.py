"""
Configuración Central del Sistema SEO Automático
"""
import os
from dotenv import load_dotenv
from pathlib import Path

# Cargar variables de entorno
load_dotenv()

# =============================================================================
# API KEYS
# =============================================================================

GROQ_API_KEY = os.getenv('GROQ_API_KEY', '')

# =============================================================================
# CONFIGURACIÓN DE CONTENIDO
# =============================================================================

ARTICLES_PER_DAY = int(os.getenv('ARTICLES_PER_DAY', '3'))
MIN_WORDS = int(os.getenv('MIN_WORDS', '1500'))
MAX_WORDS = int(os.getenv('MAX_WORDS', '2500'))

# Categorías de Google Trends
CATEGORIES = os.getenv('CATEGORIES', 'Inteligencia Artificial,Tecnología,Productividad,Negocios,Marketing Digital').split(',')

# =============================================================================
# MONETIZACIÓN
# =============================================================================

ENABLE_AFFILIATE_LINKS = os.getenv('ENABLE_AFFILIATE_LINKS', 'true').lower() == 'true'
ENABLE_ADSENSE = os.getenv('ENABLE_ADSENSE', 'true').lower() == 'true'

# Programas de Afiliados
AFFILIATE_PROGRAMS = {
    'notion': {
        'name': 'Notion AI',
        'link': 'https://affiliate.notion.so/YOUR_ID',
        'keywords': ['notion', 'productividad', 'notas', 'organización', 'workspace']
    },
    'copyai': {
        'name': 'Copy.ai',
        'link': 'https://www.copy.ai/?via=YOUR_ID',
        'keywords': ['copy', 'copywriting', 'marketing', 'contenido', 'redacción']
    },
    'jasper': {
        'name': 'Jasper AI',
        'link': 'https://www.jasper.ai/?fpr=YOUR_ID',
        'keywords': ['jasper', 'escritura', 'blog', 'artículos', 'seo']
    },
    'chatgpt': {
        'name': 'ChatGPT Plus',
        'link': 'https://chat.openai.com/auth/login',
        'keywords': ['chatgpt', 'openai', 'gpt', 'inteligencia artificial']
    },
    'claude': {
        'name': 'Claude Pro',
        'link': 'https://claude.ai/',
        'keywords': ['claude', 'anthropic', 'análisis', 'programación']
    }
}

# =============================================================================
# MODO DE OPERACIÓN
# =============================================================================

AUTO_PUBLISH = os.getenv('AUTO_PUBLISH', 'false').lower() == 'true'
APPROVAL_REQUIRED = os.getenv('APPROVAL_REQUIRED', 'true').lower() == 'true'

# =============================================================================
# RUTAS Y REPOSITORIO
# =============================================================================

BASE_DIR = Path(__file__).parent
REPO_PATH = Path(os.getenv('GITHUB_REPO_PATH', str(BASE_DIR.parent / 'prototipo')))
BLOG_DIR = REPO_PATH / 'public' / 'blog'
DRAFTS_DIR = BASE_DIR / 'drafts'
PUBLISHED_DIR = BASE_DIR / 'published'

# Crear directorios si no existen
DRAFTS_DIR.mkdir(exist_ok=True)
PUBLISHED_DIR.mkdir(exist_ok=True)
BLOG_DIR.mkdir(parents=True, exist_ok=True)

# Git
GIT_COMMIT_AUTO = os.getenv('GIT_COMMIT_AUTO', 'true').lower() == 'true'

# =============================================================================
# TELEGRAM (Notificaciones)
# =============================================================================

TELEGRAM_BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN', '')
TELEGRAM_CHAT_ID = os.getenv('TELEGRAM_CHAT_ID', '')
TELEGRAM_ENABLED = bool(TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID)

# =============================================================================
# URLs Y SEO
# =============================================================================

SITE_URL = os.getenv('SITE_URL', 'https://vnriasolutions.com')
BLOG_PATH = os.getenv('BLOG_PATH', '/blog/')

# Meta tags default
DEFAULT_META = {
    'author': 'VNR IA Solutions',
    'site_name': 'VNR IA Solutions',
    'twitter_handle': '@vnriasolutions',
    'og_image': f'{SITE_URL}/images/og-default.jpg'
}

# =============================================================================
# GROQ API CONFIGURACIÓN
# =============================================================================

GROQ_MODEL = 'llama-3.1-70b-versatile'  # Mejor modelo gratuito
GROQ_TEMPERATURE = 0.7
GROQ_MAX_TOKENS = 4096

# =============================================================================
# GOOGLE TRENDS CONFIGURACIÓN
# =============================================================================

TRENDS_GEO = 'ES'  # España (cambiar a '' para worldwide)
TRENDS_TIMEFRAME = 'now 1-d'  # Últimas 24 horas
TRENDS_MIN_SEARCHES = 1000  # Mínimo búsquedas/día

# =============================================================================
# VALIDACIÓN
# =============================================================================

def validate_config():
    """Valida que la configuración sea correcta"""
    errors = []

    if not GROQ_API_KEY:
        errors.append("❌ GROQ_API_KEY no configurada")

    if not REPO_PATH.exists():
        errors.append(f"❌ REPO_PATH no existe: {REPO_PATH}")

    if ARTICLES_PER_DAY < 1 or ARTICLES_PER_DAY > 10:
        errors.append("❌ ARTICLES_PER_DAY debe estar entre 1 y 10")

    if errors:
        print("\n🚨 ERRORES DE CONFIGURACIÓN:\n")
        for error in errors:
            print(error)
        print("\n📝 Por favor revisa el archivo .env\n")
        return False

    print("✅ Configuración válida")
    return True

if __name__ == '__main__':
    # Test de configuración
    print("\n" + "="*60)
    print("🔧 CONFIGURACIÓN DEL SISTEMA SEO AUTOMÁTICO")
    print("="*60 + "\n")

    print(f"📁 Directorio base: {BASE_DIR}")
    print(f"📁 Repositorio: {REPO_PATH}")
    print(f"📁 Blog: {BLOG_DIR}")
    print(f"📁 Borradores: {DRAFTS_DIR}")
    print(f"\n📊 Artículos por día: {ARTICLES_PER_DAY}")
    print(f"📝 Rango palabras: {MIN_WORDS}-{MAX_WORDS}")
    print(f"📂 Categorías: {', '.join(CATEGORIES)}")
    print(f"\n🤖 Modelo: {GROQ_MODEL}")
    print(f"🔑 Groq API Key: {'✅ Configurada' if GROQ_API_KEY else '❌ No configurada'}")
    print(f"\n🚀 Auto-publicar: {'✅ SÍ' if AUTO_PUBLISH else '❌ NO (requiere aprobación)'}")
    print(f"💰 Links afiliados: {'✅ Activados' if ENABLE_AFFILIATE_LINKS else '❌ Desactivados'}")
    print(f"📢 Telegram: {'✅ Activado' if TELEGRAM_ENABLED else '❌ Desactivado'}")

    print("\n" + "="*60 + "\n")

    validate_config()
