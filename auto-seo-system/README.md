# Sistema SEO Automático - VNR.IAsolutions

Sistema 100% GRATUITO para generar y publicar contenido automáticamente.

## 🆓 Stack Tecnológico (Todo Gratis)

- **Google Trends API** - Detectar trending topics
- **Groq API + Llama 3.1 70B** - Generar artículos (14,400 requests/día gratis)
- **Python** - Automatización
- **Vercel** - Hosting (gratis)
- **GitHub** - Deploy automático (gratis)

## 📊 Capacidad

- **3-5 artículos/día** automáticos
- **100-150 artículos/mes**
- **$0 costos mensuales**

## 🚀 Cómo Funciona

### 1. Detección de Topics (trending_detector.py)
```python
# Busca en Google Trends
# Encuentra keywords con +1K búsquedas/día
# Filtra por categorías relevantes
# Retorna top 5 topics diarios
```

### 2. Generación de Artículos (article_generator.py)
```python
# Usa Groq API + Llama 3.1 70B
# Genera artículo 1,500-2,500 palabras
# SEO optimizado
# Incluye enlaces afiliados
```

### 3. Publicación Automática (publisher.py)
```python
# Convierte a HTML con SEO
# Sube a /blog/[slug]/
# Actualiza sitemap.xml
# Git commit + push
```

### 4. Cron Job Diario
```bash
# Ejecuta cada día a las 6 AM
# Genera 1-3 artículos
# Publica automáticamente
```

## 🛠️ Setup

### Paso 1: Obtener Groq API Key (Gratis)

1. Ve a: https://console.groq.com
2. Regístrate con email
3. Crea API key
4. Copia el key

### Paso 2: Configurar

```bash
cd auto-seo-system
cp .env.example .env
# Añade tu GROQ_API_KEY al .env
```

### Paso 3: Instalar Dependencias

```bash
pip3 install -r requirements.txt
```

### Paso 4: Test Manual

```bash
# Detectar trending topics
python3 trending_detector.py

# Generar artículo
python3 article_generator.py "topic aquí"

# Publicar
python3 publisher.py
```

### Paso 5: Automatizar

```bash
# Configurar cron job
python3 setup_cron.py
```

## 📁 Estructura

```
auto-seo-system/
├── trending_detector.py    # Busca trending topics
├── article_generator.py    # Genera artículos con Groq
├── publisher.py            # Publica en web
├── config.py               # Configuración
├── templates/
│   ├── article_template.py # Template artículo SEO
│   └── html_template.py    # Template HTML
├── utils/
│   ├── seo_optimizer.py    # Optimización SEO
│   └── affiliate_injector.py # Inyectar links afiliados
├── .env.example
├── requirements.txt
└── README.md
```

## 🎯 Workflow Diario Automático

**6:00 AM** - Cron job inicia
**6:01 AM** - Detecta 5 trending topics
**6:05 AM** - Genera 1-3 artículos (5-10 min c/u)
**6:30 AM** - Publica artículos
**6:35 AM** - Actualiza sitemap
**6:40 AM** - Push a GitHub → Deploy Vercel
**7:00 AM** - Artículos live en web

## 💰 Monetización Automática

Cada artículo incluye automáticamente:
- 3-5 enlaces afiliados relevantes
- Google AdSense en posiciones óptimas
- CTA a productos propios
- Enlaces internos a otros artículos

## 📈 Proyección

**Mes 1:**
- 60 artículos
- 5K-10K visitas
- €300-€600

**Mes 3:**
- 180 artículos
- 50K-100K visitas
- €2K-€4K

**Mes 6:**
- 360+ artículos
- 200K+ visitas
- €8K-€15K

## ⚙️ Configuración Avanzada

### Semi-automático (con aprobación)

```python
# En config.py
APPROVAL_REQUIRED = True
TELEGRAM_BOT_TOKEN = "tu-token"
```

Recibirás Telegram con borradores → Apruebas → Se publican

### 100% Automático

```python
# En config.py
APPROVAL_REQUIRED = False
AUTO_PUBLISH = True
ARTICLES_PER_DAY = 3
```

Genera y publica sin intervención.

## 🔐 Seguridad

- API keys en .env (no en GitHub)
- .gitignore configurado
- Rate limits respetados
- Backups automáticos

## 📞 Soporte

Problemas? vic_nav@hotmail.com
