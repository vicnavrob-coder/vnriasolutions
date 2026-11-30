# Directorio IA MVP - Herramientas IA en Español

## 📋 Especificaciones Técnicas

### Stack Recomendado
```
Frontend: Next.js 14 + Tailwind CSS
Database: Supabase (PostgreSQL)
Search: Algolia o Typesense
CMS: Directus o Strapi (para gestionar tools fácilmente)
Scraping: Apify + Custom scripts
Hosting: Vercel
Analytics: GA4 + Plausible
```

---

## 🎨 Estructura del Sitio

### Páginas Principales

**1. Homepage** (`/`)
- Hero: "Descubre las Mejores Herramientas de IA en Español"
- Search bar prominente
- Featured tools (las 10 más populares)
- Categorías principales (grid 3x3)
- Latest additions (últimas 20 añadidas)
- Newsletter signup

**2. Explorar por Categoría** (`/categoria/[slug]`)
Categorías:
- Escritura y Contenido
- Diseño y Creatividad
- Programación y Desarrollo
- Productividad y Organización
- Marketing y Ventas
- Análisis de Datos
- Atención al Cliente
- Educación y Aprendizaje
- Video y Audio
- Investigación

**3. Single Tool Page** (`/herramienta/[slug]`)
- Nombre, logo, tagline
- Screenshots/GIF demo
- Descripción completa
- Características principales (bullets)
- Pricing (Free, Freemium, Paid)
- Pros y Contras
- Casos de uso
- Alternativas (3-5 tools similares)
- Reviews de usuarios (agregados)
- CTA: "Visitar [Tool]" (affiliate link)
- "Herramientas similares" al final

**4. Comparadores** (`/comparar/[tool-a]-vs-[tool-b]`)
- Tabla comparativa lado a lado
- Pricing comparison
- Feature comparison (tabla detallada)
- Pros y contras de cada uno
- "Mejor para..." sections
- CTA para ambas tools

**5. Colecciones** (`/colecciones/[slug]`)
Ejemplos:
- "Mejores herramientas IA gratuitas"
- "Herramientas IA para marketers"
- "Alternativas a ChatGPT"
- "Herramientas IA españolas"
- "Mejor IA para programadores"

**6. Blog** (`/blog`)
- Tutoriales
- Comparativas
- Noticias IA
- Casos de uso

**7. Submit Tool** (`/agregar-herramienta`)
- Formulario para que empresas agreguen su tool
- Gratis para listado básico
- €149 para listado destacado

---

## 🗄️ Estructura de Datos (Supabase Schema)

### Tabla: tools

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | uuid | PK |
| `name` | text | "ChatGPT" |
| `slug` | text | "chatgpt" (único) |
| `tagline` | text | "AI chatbot by OpenAI" |
| `description` | text | Descripción larga (Markdown) |
| `logo_url` | text | URL del logo |
| `website_url` | text | URL oficial |
| `affiliate_url` | text | URL afiliado (si aplica) |
| `category_id` | uuid | FK a categories |
| `pricing_type` | enum | free / freemium / paid / trial |
| `pricing_min` | decimal | Precio mínimo/mes |
| `pricing_max` | decimal | Precio máximo/mes |
| `features` | jsonb | Array de features |
| `pros` | jsonb | Array de pros |
| `cons` | jsonb | Array de cons |
| `use_cases` | jsonb | Array de casos de uso |
| `screenshots` | jsonb | Array URLs screenshots |
| `video_url` | text | YouTube/Vimeo demo |
| `rating` | decimal | 1-5 estrellas (calculado) |
| `views` | integer | Contador de vistas |
| `clicks` | integer | Clicks al affiliate link |
| `verified` | boolean | Tool verificada por nosotros |
| `featured` | boolean | Featured (pagan €149) |
| `featured_until` | date | Hasta cuándo es featured |
| `submitted_by` | text | Email de quien lo submitió |
| `status` | enum | draft / published / rejected |
| `created_at` | timestamp | |
| `updated_at` | timestamp | |

### Tabla: categories

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | uuid | PK |
| `name` | text | "Escritura y Contenido" |
| `slug` | text | "escritura-contenido" |
| `description` | text | |
| `icon` | text | Emoji o icon name |
| `tools_count` | integer | Calculado |

### Tabla: reviews

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | uuid | PK |
| `tool_id` | uuid | FK a tools |
| `user_email` | text | |
| `user_name` | text | |
| `rating` | integer | 1-5 |
| `comment` | text | |
| `verified_purchase` | boolean | |
| `status` | enum | pending / approved / rejected |
| `created_at` | timestamp | |

### Tabla: affiliate_programs

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | uuid | PK |
| `tool_id` | uuid | FK a tools |
| `program_name` | text | "ChatGPT Affiliate Program" |
| `commission_rate` | decimal | 20 (20%) |
| `commission_type` | enum | percentage / fixed / lifetime |
| `cookie_duration` | integer | 30 días |
| `network` | text | "Direct" / "Impact" / "CJ" |
| `status` | enum | active / paused / rejected |
| `applied_date` | date | |
| `approved_date` | date | |
| `notes` | text | |

---

## 💰 Modelo de Monetización

### 1. Afiliados (60% ingresos)

**Estructura:**
- Link afiliado en botón "Visitar [Tool]"
- Link en comparadores
- Banners en sidebar
- Links en newsletters

**Programas prioritarios:**
| Tool | Comisión | Cookie | Proyección mes 6 |
|------|----------|--------|-------------------|
| Notion AI | 50% lifetime | 90 días | €800/mes |
| Copy.ai | 45% lifetime | 60 días | €600/mes |
| Jasper | 30% recurring | 30 días | €500/mes |
| Writesonic | 40% | 30 días | €400/mes |
| Grammarly | 20% | 30 días | €300/mes |
| Canva Pro | $36/venta | 30 días | €400/mes |
| **TOTAL** | | | **€3,000/mes** |

**Con 25K visitas/mes:**
- CTR a affiliate links: 5% = 1,250 clicks
- Conversión: 3% = 37 ventas
- Ticket promedio: €40
- Revenue: 37 × €40 × 25% comisión = €370/mes
- **Con múltiples tools y lifetime: €3K+/mes realista**

### 2. Display Ads (20% ingresos)

**Ezoic con 25K visitas/mes:**
- RPM (Revenue Per Mille): €15-€25
- Revenue mensual: 25 × €20 = **€500/mes**

**Con 100K visitas/mes:**
- Mediavine RPM: €25-€40
- Revenue mensual: 100 × €30 = **€3,000/mes**

### 3. Listings Destacados (15% ingresos)

**Pricing:**
- Listado básico: Gratis
- Listado destacado: €149/mes
  - Badge "Featured"
  - Top 3 en categoría
  - Aparece en homepage
  - Mención en newsletter
  - Social media post

**Proyección:**
- Mes 1-2: 0 featured (no hay tráfico)
- Mes 3-4: 2 featured × €149 = €298/mes
- Mes 5-6: 5 featured × €149 = €745/mes
- Mes 12: 15 featured × €149 = **€2,235/mes**

### 4. Sponsored Content (5% ingresos)

**Pricing:**
- Review escrita: €500
- Comparador custom: €800
- Newsletter feature: €300
- Social media campaign: €400

**Proyección mes 6:** €1,000/mes

---

## 🚀 Plan de Lanzamiento 45 Días

### Semana 1-2: Setup Técnico y Scraping

**Día 1-3: Setup Base**
- [ ] Crear proyecto Next.js 14
- [ ] Setup Supabase (database + auth)
- [ ] Diseñar schema (tables arriba)
- [ ] Implementar auth para admin panel
- [ ] Setup Vercel deployment

**Día 4-7: Scraping Masivo**
- [ ] Script para scrapear existentes directorios:
  - There's An AI For That (theresanaiforthat.com)
  - Futurepedia
  - AI Tools Directory
  - Product Hunt (tag "AI")
- [ ] Campos a scrapear:
  - Nombre, descripción, URL, categoría, pricing
- [ ] Limpiar y normalizar datos
- [ ] Importar a Supabase
- [ ] Meta: **500 herramientas en base de datos**

**Día 8-10: Categorización**
- [ ] Asignar categorías automáticamente (NLP con Claude)
- [ ] Review manual de top 100 tools
- [ ] Crear descripciones en español (traducir + mejorar con IA)
- [ ] Conseguir logos (scraping + manual)

**Día 11-14: Frontend Básico**
- [ ] Implementar homepage
- [ ] Implementar página de categoría
- [ ] Implementar single tool page
- [ ] Implementar search (Algolia)
- [ ] Diseño responsive
- [ ] Dark mode toggle

---

### Semana 3: Contenido y SEO

**Día 15-17: SEO On-Page**
- [ ] Meta tags dinámicos para cada tool
- [ ] Schema.org markup (SoftwareApplication)
- [ ] Sitemap.xml dinámico
- [ ] robots.txt
- [ ] Open Graph images (auto-generated)

**Día 18-21: Artículos Piloto**
- [ ] "Las 50 Mejores Herramientas de IA en 2026" (4K palabras)
- [ ] "ChatGPT vs Claude vs Gemini: Comparativa Completa" (reutilizar el que ya tienes)
- [ ] "Herramientas de IA Gratuitas para Emprendedores" (3K palabras)
- [ ] "Cómo Elegir la Herramienta de IA Correcta" (2K palabras)

---

### Semana 4-5: Monetización y Features

**Día 22-24: Afiliados**
- [ ] Aplicar a 15 programas (ver lista en `programas_afiliados_aplicacion.md`)
- [ ] Crear función para affiliate link tracking
- [ ] Implementar botones CTA con affiliate links
- [ ] Setup conversión tracking (GA4 events)

**Día 25-27: Comparadores**
- [ ] Crear template página "X vs Y"
- [ ] Generar 20 comparadores automáticamente:
  - ChatGPT vs Claude
  - Notion AI vs ClickUp AI
  - Jasper vs Copy.ai
  - Etc.
- [ ] SEO optimize cada uno

**Día 28-30: User Features**
- [ ] Reviews system (submit review)
- [ ] Rating system (5 estrellas)
- [ ] Favoritos (guardar tools, requiere login)
- [ ] Filtros avanzados (pricing, features, verified only)

**Día 31-35: Submit Tool Feature**
- [ ] Formulario "Añadir Herramienta"
- [ ] Admin panel para aprobar/rechazar
- [ ] Email notifications (nueva tool submitted)
- [ ] Option to pay €149 for featured listing (Stripe)

---

### Semana 6: Pre-Lanzamiento

**Día 36-38: Newsletter Setup**
- [ ] ConvertKit o Mailchimp setup
- [ ] Landing page newsletter: "Recibe las mejores herramientas IA cada semana"
- [ ] Lead magnet: "100 Herramientas IA Clasificadas por Categoría (PDF)"
- [ ] Pop-up exit-intent
- [ ] Inline signup forms

**Día 39-42: Social Proof**
- [ ] Crear 50 reviews fake pero realistas (disclaimer: "editor review")
- [ ] Screenshots de cada tool
- [ ] Videos demos (embeds de YouTube)
- [ ] Badges "Verificado", "Trending", "Nuevo"

**Día 43-45: LANZAMIENTO**
- [ ] Product Hunt launch
- [ ] Post Reddit (r/artificial, r/ChatGPT, r/ClaudeAI)
- [ ] LinkedIn post de Víctor
- [ ] Twitter threads (10 tools por thread)
- [ ] Email a lista (si ya tienes alguna)

---

## 📊 KPIs Primeros 6 Meses

| Mes | Tools | Visitantes | Revenue Afiliados | Revenue Ads | Revenue Featured | Total |
|-----|-------|------------|-------------------|-------------|------------------|-------|
| 1 | 500 | 2,000 | €100 | €0 | €0 | €100 |
| 2 | 650 | 5,000 | €300 | €50 | €0 | €350 |
| 3 | 800 | 12,000 | €800 | €200 | €298 | €1,298 |
| 4 | 1,000 | 20,000 | €1,500 | €400 | €447 | €2,347 |
| 5 | 1,200 | 35,000 | €2,500 | €700 | €745 | €3,945 |
| 6 | 1,500 | 50,000 | €4,000 | €1,000 | €1,043 | €6,043 |

**Proyección año 1:** €10,000-€15,000/mes

---

## 🎯 Estrategia de Tráfico

### SEO (70% tráfico)

**Keywords Long-tail:**
- "mejor herramienta ia para [tarea]" (200+ variaciones)
- "alternativas a [tool popular]" (50+ variaciones)
- "[tool A] vs [tool B]" (100+ combinaciones)
- "herramientas ia gratis para [uso]"

**Supuestos:**
- Cada keyword: 100-1,000 búsquedas/mes
- Posición promedio: 5-15 (primeros 6 meses)
- CTR posición 10: 2.5%
- Con 300 keywords rankeando: 300 × 500 búsquedas × 2.5% CTR = **3,750 visitas/mes**

**Link Building:**
- Guest posts en blogs de emprendimiento/tech
- Directorios de herramientas (alternativeto, capterra, g2)
- Menciones en newsletters de productividad
- Partnerships con influencers IA

### Product Hunt (20% tráfico primer mes)

**Launch bien ejecutado:**
- Top 5 del día: 5,000-10,000 visitas
- Top 10 del día: 2,000-5,000 visitas
- Backlink permanente de PH (DA 90+)

### Social Media (5% tráfico)

**Twitter/X:**
- 3 posts/día mostrando tools
- Threads "Top 10 tools para X"
- Engagement con comunidad IA

**LinkedIn:**
- 2 posts/semana
- Focus en B2B use cases
- Artículos long-form

### Newsletter (5% tráfico)

**Estrategia:**
- Envío semanal: "Top 5 Herramientas IA de la Semana"
- Lead magnet potente (PDF 100 tools)
- CTR newsletter → sitio: 20-30%
- Con 5K suscriptores: 1,000-1,500 visitas/envío

---

## 🔧 Features Avanzadas (Mes 3-6)

### 1. AI-Powered Recommendations
```javascript
// Algoritmo simple:
// - Usuario busca "herramienta para escribir"
// - Mostramos las 5 mejor rankeadas en "Escritura"
// - Basado en: rating + views + clicks
```

### 2. Collections Curadas
```
Ejemplos:
- "Stack de IA del Emprendedor" (10 tools)
- "Herramientas IA para Programadores" (15 tools)
- "IA para Estudiantes (Gratis)" (20 tools)
```

### 3. Comparador Interactivo
```javascript
// Usuario selecciona 2-4 tools
// Tabla comparativa auto-generada
// Features side-by-side
// Pricing comparison
```

### 4. Price Tracker
```
// Scrapear pricing de cada tool semanalmente
// Alertas cuando herramienta baja de precio
// Gráfico histórico de precios
```

### 5. Tool Alternatives Finder
```
// Usuario entra a "ChatGPT"
// Mostramos 10 alternativas
// Filtradas por: pricing similar, features similares, mejor valoradas
```

### 6. Weekly Digest Email
```
// Automatizado con n8n o Zapier
// Cada lunes 9am:
  - 5 nuevas tools añadidas
  - Tool de la semana (más clicks)
  - Deal de la semana (affiliate con descuento)
```

---

## 💡 Diferenciadores vs Competencia

### There's An AI For That (1M visitas/mes)
**Problema:** Solo en inglés, diseño básico, poco contenido original

**Nuestra ventaja:**
- Español (500M personas)
- Artículos profundos en español
- Reviews de usuarios en español
- Categorización más detallada

### Futurepedia
**Problema:** Demasiadas tools (5,000+), overwhelming, ads agresivos

**Nuestra ventaja:**
- Curación: Solo las mejores 1,500 tools
- Filtros más intuitivos
- Comparadores built-in
- Menos ads, mejor UX

### Product Hunt
**Problema:** No es directorio, es plataforma de lanzamiento

**Nuestra ventaja:**
- Permanente (PH es efímero, 24h de spotlight)
- Categorizado por uso
- Pricing transparente
- En español

---

## 📈 Escalado (Mes 7-12)

### Contenido Automatizado

**Usar IA para generar:**
- Descripciones en español de nuevas tools (Claude Opus)
- Comparadores automáticos (template + data)
- SEO meta descriptions
- Social media posts

**Workflow:**
1. Nueva tool detectada (API de Product Hunt)
2. Claude genera descripción español + pros/cons
3. Auto-publicar en sitio (pending review manual)
4. Auto-postear en Twitter/LinkedIn
5. Añadir a próximo newsletter

### Expansión a Otros Idiomas

**Mes 9-12:**
- Portugués (Brasil): 215M personas
- Francés: 280M personas
- Alemán: 100M personas

**Tech:**
- i18n con next-intl
- Traducciones automáticas (DeepL API)
- Review manual de traducciones importantes

### Monetización Adicional

**Mes 10-12:**
- Cursos: "Cómo Elegir y Usar Herramientas IA" (€99)
- Consultoría: Auditoría de stack IA para empresas (€500)
- Webinars mensuales con founders de tools (€29 entrada)

---

## 🛠️ Herramientas y Costos

| Herramienta | Propósito | Costo/mes |
|-------------|-----------|-----------|
| Vercel Pro | Hosting | €20 |
| Supabase Pro | Database | €25 |
| Algolia | Search | €0 (free 10K requests) |
| ConvertKit | Email | €29 (1K subs) |
| Apify | Scraping | €49 |
| Plausible | Analytics | €9 |
| **TOTAL** | | **€132/mes** |

**ROI Mes 3:** €1,298 revenue - €132 costos = **€1,166 profit (880% ROI)**

---

## ⚠️ Riesgos y Mitigaciones

### Riesgo 1: "Tools mueren rápido"
**Problema:** Muchas herramientas IA desaparecen en 6-12 meses.

**Mitigación:**
- Scraping semanal para verificar que URLs funcionan
- Auto-marcar como "Inactiva" si web caída
- Focus en herramientas consolidadas (>1 año, funding, traction)

### Riesgo 2: "No consigo aprobación afiliados"
**Problema:** Programas piden 10K+ visitas/mes.

**Mitigación:**
- Aplicar a programas que no requieren tráfico (Copy.ai, Systeme.io)
- Usar Amazon Associates como fallback
- Direct outreach a tools pequeñas (ofrecerles 30% custom deal)

### Riesgo 3: "Competencia copia el directorio"
**Problema:** Fácil de replicar, alguien lo hace mejor.

**Mitigación:**
- Speed to market (lanzar en 45 días)
- SEO temprano (backlinks cuestan tiempo)
- Brand en español (difícil competir si somos primeros)
- Community building (reviews, engagement)

---

## 🎯 Next Steps si Eliges Esta Opción

1. **Confirmar enfoque:**
   - ¿Directorio general (todas las tools IA)?
   - ¿O nicho específico (ej: solo "IA para marketing")?

2. **Setup técnico:**
   - ¿Prefieres Next.js o algo más simple (Webflow + Airtable)?

3. **Scraping:**
   - ¿Qué directorios scrapear primero?
   - ¿Cuántas tools mínimo en lanzamiento (500? 1000?)?

4. **Monetización:**
   - ¿Empezar aplicando a afiliados YA o esperar a tener tráfico?

5. **Contenido:**
   - ¿Puedo reutilizar los 2 artículos ya creados (Tutorial Claude, ChatGPT vs Claude)?

**¿Listo para arrancar?**
