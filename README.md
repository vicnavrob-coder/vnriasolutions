# VNR.IAsolutions - Proyecto Agente de Growth

## Objetivo

Generar **€2.000-€8.000/mes** en 6 meses con vnriasolutions.com

## Sitio Web

**Live:** https://vnriasolutions.com

### Contenido Actual
- **Landing page** optimizada para conversiones
- **4 articulos SEO** profesionales:
  - ChatGPT vs Claude 2026 (comparadores/)
  - Claude para Programacion (tutoriales/)
  - 50+ Herramientas IA Gratis (herramientas/)
  - Tutorial Claude en Espanol (blog/)
- **sitemap.xml** y **robots.txt** para indexacion

## Estrategia Monetizacion

1. **Afiliados (60%):** Notion AI, Copy.ai, Jasper (comision recurrente lifetime)
2. **Display Ads (20%):** AdSense → Ezoic → Mediavine
3. **Productos Digitales (15%):** Templates, cursos, membresías
4. **B2B (5%):** Consultoria, implementaciones

## Producto Digital

**50 Prompts ChatGPT para Profesionales** - €19 (€39 valor real)

## Estructura

```
vnriasolutions/
├── index.html              # Landing page
├── sitemap.xml             # SEO sitemap
├── robots.txt              # Crawlers config
├── CLAUDE.md               # Identidad agente
├── CONTEXTO_VNR.md         # Estado actual
├── comparadores/           # Articulos comparativos
├── tutoriales/             # Tutoriales tecnicos
├── herramientas/           # Guias de herramientas
├── blog/                   # Articulos generales
└── prototipo/              # App Next.js (pausada)
```

## Deploy

**Hosting:** Vercel (auto-deploy desde GitHub main)

```bash
git add . && git commit -m "descripcion" && git push
# Vercel despliega automaticamente
```

## Prototipo IA (Pausado)

La plataforma de soluciones IA en `/prototipo/` esta pausada hasta tener API credits.

Requiere:
- Node.js + npm install
- ANTHROPIC_API_KEY en .env
- npm run dev

---

**Ultima actualizacion:** 30 Nov 2026
