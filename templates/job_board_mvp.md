# Job Board MVP - Remote Tech Jobs para Hispanohablantes

## 📋 Especificaciones Técnicas

### Stack Recomendado (No-Code/Low-Code)
```
Frontend: Webflow o Carrd
Backend: Airtable
Pagos: Stripe (integración directa)
Email: Mailchimp o ConvertKit
Scraping: Apify o n8n
```

### Alternativa Full-Code (Si prefieres control total)
```
Frontend: Next.js + Tailwind CSS
Backend: Supabase (PostgreSQL + Auth)
Pagos: Stripe API
Email: Resend o SendGrid
Scraping: Puppeteer + Cron Jobs
```

---

## 🎨 Estructura del Sitio

### Páginas Principales

**1. Homepage** (`/`)
- Hero: "Remote Tech Jobs for Spanish Speakers"
- Filtros: Location, Role, Salary Range, Company Size
- Featured Jobs (últimos 20)
- CTA: "Post a Job - €99"

**2. Job Listings** (`/jobs`)
- Grid de trabajos
- Filtros avanzados (tech stack, remote type, visa sponsorship)
- Paginación
- Búsqueda por keywords

**3. Single Job** (`/jobs/[slug]`)
- Título, empresa, location
- Descripción completa
- Requisitos
- Salario (si disponible)
- "Apply Now" button
- Related jobs

**4. Post a Job** (`/post-job`)
- Formulario simple (10 campos)
- Preview en tiempo real
- Pago con Stripe
- Confirmation email

**5. For Companies** (`/empresas`)
- Por qué publicar aquí
- Testimonios
- Pricing
- FAQ

**6. For Candidates** (`/candidatos`)
- Cómo buscar
- Tips para aplicar
- Recursos (resume templates, interview prep)
- Blog posts relacionados

**7. About** (`/sobre-nosotros`)
- Misión
- Estadísticas (X empleos publicados, Y candidatos)
- Equipo (Víctor)

---

## 🗄️ Estructura de Datos (Airtable Schema)

### Tabla: Jobs

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `id` | Auto Number | Sí | ID único |
| `title` | Single line text | Sí | "Senior React Developer" |
| `company` | Single line text | Sí | Nombre empresa |
| `company_logo` | Attachment | No | Logo empresa |
| `location` | Single line text | Sí | "Remote (Anywhere)" |
| `remote_type` | Single select | Sí | Full Remote / Hybrid / On-site |
| `salary_min` | Number | No | 50000 |
| `salary_max` | Number | No | 80000 |
| `currency` | Single select | Sí | EUR / USD / GBP |
| `description` | Long text | Sí | Descripción completa (Markdown) |
| `requirements` | Long text | Sí | Lista requisitos |
| `apply_url` | URL | Sí | Link para aplicar |
| `category` | Single select | Sí | Engineering / Design / Product / Marketing / Sales / Data / Other |
| `tech_stack` | Multiple select | No | React, Node, Python, AWS, etc. |
| `experience_level` | Single select | Sí | Junior / Mid / Senior / Lead |
| `visa_sponsorship` | Checkbox | No | True/False |
| `posted_date` | Date | Sí | Auto-fill hoy |
| `expires_date` | Date | Sí | +30 días por defecto |
| `status` | Single select | Sí | Draft / Published / Expired |
| `payment_status` | Single select | Sí | Pending / Paid / Free |
| `stripe_payment_id` | Single line text | No | ch_xxxxx |
| `source` | Single select | Sí | Manual / Scraped / Partner |
| `company_email` | Email | Sí | Para contacto |
| `featured` | Checkbox | No | Si es destacado (€149 vs €99) |
| `views` | Number | No | Contador de vistas |
| `applies` | Number | No | Clics en "Apply Now" |

---

## 💰 Modelo de Pricing

### Básico
```
Job Posting: €99
Duración: 30 días
Visibilidad: Normal
Includes: Email a 5K+ suscriptores
```

### Featured
```
Job Posting: €149
Duración: 60 días
Visibilidad: Top of list + homepage
Includes: Email a 5K+ + social media post + highlighted border
```

### Bulk Plans (para empresas recurrentes)
```
5 Jobs: €450 (€90/job, ahorro 10%)
10 Jobs: €850 (€85/job, ahorro 15%)
20 Jobs: €1,600 (€80/job, ahorro 20%)
```

### Proyección Conservadora
```
Mes 1: 5 posts × €99 = €495
Mes 2: 10 posts × €99 = €990
Mes 3: 15 posts × €99 = €1,485
Mes 4: 20 posts × €99 = €1,980
Mes 5: 25 posts × €99 = €2,475
Mes 6: 30 posts × €99 = €2,970

Promedio mes 6: €2,970/mes
```

### Proyección Optimista (con featured + bulk)
```
Mes 6: 20 basic (€1,980) + 10 featured (€1,490) + 2 bulk-10 (€1,700) = €5,170/mes
```

---

## 🚀 Plan de Lanzamiento 30 Días

### Semana 1: Setup Técnico
**Día 1-2: Diseño**
- [ ] Diseñar homepage en Figma (usar templates de Dribbble como referencia)
- [ ] Colores: Purple gradient ya tienes (#667eea → #764ba2)
- [ ] Tipografía: Inter o IBM Plex Sans

**Día 3-4: Implementación**
- [ ] Crear proyecto en Webflow o Next.js
- [ ] Setup Airtable base con schema arriba
- [ ] Conectar Airtable API
- [ ] Implementar listado de jobs (fetch de Airtable)

**Día 5-7: Pagos y Forms**
- [ ] Crear cuenta Stripe
- [ ] Implementar formulario "Post a Job"
- [ ] Integrar Stripe Checkout
- [ ] Webhook Stripe → Airtable (cambiar status a "Paid")
- [ ] Email confirmation (Mailchimp)

---

### Semana 2: Contenido Inicial (Bootstrap)

**Objetivo:** Tener 50 jobs ANTES de lanzar para evitar look vacío

**Día 8-10: Scraping Automatizado**
- [ ] Script Apify o Puppeteer para scrapear:
  - RemoteOK (filtro "Spanish" o "Spain")
  - We Work Remotely
  - AngelList (startups EU con remote)
  - Stack Overflow Jobs
- [ ] Limpiar datos, normalizar formato
- [ ] Importar a Airtable como "Scraped" + status "Published"
- [ ] Marcar como "Free" (no cobramos por estos)

**Día 11-12: Outreach a Empresas**
- [ ] Crear lista 100 empresas tech que contratan hispanos:
  - Startups EU con founders latinos
  - Empresas con oficinas en España/LATAM
  - Remote-first companies
- [ ] Template email: "Lanzamos job board, primeros 10 posts gratis"
- [ ] Enviar 20 emails/día con Lemlist o Mailshake
- [ ] Meta: Conseguir 10 postings gratuitos

**Día 13-14: Contenido Blog**
- [ ] Artículo: "Top 20 Remote Tech Companies Hiring Spanish Speakers 2026"
- [ ] Artículo: "How to Land a Remote Job as a Spanish Developer"
- [ ] Usar artículos para SEO + linkear al job board

---

### Semana 3: Pre-Lanzamiento y Marketing

**Día 15-17: Landing Page**
- [ ] Crear página específica de lanzamiento
- [ ] Countdown timer
- [ ] Early access signup (lista email)
- [ ] Testimonios de empresas que ya postearon gratis
- [ ] Screenshots del sitio

**Día 18-19: Email List Building**
- [ ] Lead magnet: "50 Remote Tech Companies Hiring Now (PDF)"
- [ ] Landing page para descarga (a cambio de email)
- [ ] Promover en LinkedIn, Reddit (r/cscareerquestionsEU), Twitter
- [ ] Meta: 500 emails antes del launch

**Día 20-21: Social Media Setup**
- [ ] Crear Twitter/X @RemoteJobsES
- [ ] Crear LinkedIn Company Page
- [ ] Postear 3x/semana jobs destacados
- [ ] Unirse a grupos LinkedIn de programadores hispanos

---

### Semana 4: LANZAMIENTO

**Día 22: Launch en Product Hunt**
- [ ] Crear listing en Product Hunt
- [ ] Preparar imágenes, GIFs, video demo
- [ ] Tagline: "Remote tech jobs for 500M+ Spanish speakers"
- [ ] Pedir upvotes a network (LinkedIn, Twitter, email list)
- [ ] Monitorear comentarios y responder rápido

**Día 23-24: Promoción Agresiva**
- [ ] Post en Reddit: r/cscareerquestions, r/Spain, r/devs, r/forhire
- [ ] Post en Hacker News (Show HN)
- [ ] LinkedIn post personal de Víctor
- [ ] Email a lista (500 suscriptores): "Ya lanzamos!"
- [ ] Indie Hackers post

**Día 25-28: Primeros Clientes de Pago**
- [ ] Outreach directo a 50 empresas con template:
  - "Vimos que buscáis [role]. Tenemos 2K+ desarrolladores hispanos buscando remote."
  - Ofrecer primer post 50% descuento (€49)
- [ ] Follow-up con empresas que postearon gratis: "Upgrade to featured?"
- [ ] Meta: 5 posts de pago en la primera semana post-launch

**Día 29-30: Iteración**
- [ ] Revisar analytics (qué jobs más vistos, qué empresas más aplican)
- [ ] Pedir feedback a primeros clientes
- [ ] Ajustar pricing si necesario
- [ ] Planear mes 2

---

## 📊 KPIs Mes 1

| Métrica | Target Mínimo | Target Optimista |
|---------|---------------|------------------|
| Jobs publicados | 50 | 100 |
| Jobs de pago | 5 | 15 |
| Revenue | €495 | €1,485 |
| Visitantes únicos | 1,000 | 5,000 |
| Email suscriptores | 500 | 2,000 |
| Empresas en pipeline | 50 | 150 |

---

## 🎯 Estrategia de Adquisición (Empresas)

### Canales Principales

**1. Cold Email (más efectivo para B2B)**
- Lista: 1,000 empresas tech EU + US
- Tool: Lemlist o Mailshake (€50-€100/mes)
- Cadencia: 3 emails (día 0, día 3, día 7)
- Conversión esperada: 2-5%

**Template Secuencia:**
```
Email 1 (Día 0):
Subject: Acceso a 2,000+ desarrolladores hispanos buscando remote

Hola [Name],

Vi que [Company] está contratando [Role].

Acabamos de lanzar RemoteJobs.es, un job board para conectar empresas como [Company] con +2,000 desarrolladores de España y LATAM buscando trabajos remotos.

Como lanzamiento, ofrecemos los primeros 10 posts gratis (valor €99).

¿Te interesa publicar [Role]? Te toma 3 minutos.

Saludos,
Víctor - RemoteJobs.es

---

Email 2 (Día 3 - si no responde):
Subject: Re: Acceso a 2,000+ desarrolladores hispanos

[Name],

Solo quedan 3 slots gratuitos.

Si quieres publicar [Role], responde a este email y te envío el link.

Víctor

---

Email 3 (Día 7 - si no responde):
Subject: Última oportunidad - Free job posting

Hola [Name],

Se acabaron los slots gratis, pero como vi que [Company] está creciendo rápido, te ofrezco 50% descuento en tu primer post.

€49 por 30 días de exposición a 2K+ candidatos.

¿Te sirve?

Víctor
```

**2. LinkedIn Outreach**
- Target: HR managers, recruiters, founders de startups tech EU
- 20 conexiones/día
- Mensaje inicial después de conectar (usar template arriba)
- Conversión esperada: 1-3%

**3. Partner with Remote Job Aggregators**
- Contactar: RemoteOK, We Work Remotely, AngelList
- Propuesta: "Te enviamos empresas que quieren postear jobs en español, te llevas 20% comisión"
- Win-win: Ellos monetizan su tráfico, tú consigues clientes

**4. SEO + Content**
- Artículos tipo "Best Companies Hiring [Role] Remotely in Spain"
- Backlinks desde artículos a job postings
- Long-term play (mes 3-6)

**5. Referral Program**
- Empresas que refieren otra empresa → €20 crédito
- Candidatos que refieren empresa → Free resume review

---

## 🔧 Automatizaciones Clave

### 1. Auto-Scraping Daily
```python
# Cron job diario: 6am CET
# Script Python + Puppeteer
# Scrapear RemoteOK, WeWorkRemotely, AngelList
# Filtrar solo jobs con "Spanish", "Spain", "LATAM", "Remote (Worldwide)"
# Deduplicar vs jobs existentes en Airtable
# Importar nuevos como "Scraped" + "Free"
# Resultado: 5-10 jobs nuevos/día sin trabajo manual
```

### 2. Auto-Expire Jobs
```javascript
// Cron job diario: 12pm CET
// Airtable Automation
// Si posted_date + 30 días < hoy → cambiar status a "Expired"
// Email a empresa: "Tu job expiró, ¿quieres renovar por €79?"
// Conversión renovación: 20-30%
```

### 3. Auto-Email Digest
```
// Cron job semanal: Viernes 9am
// Mailchimp automation
// Enviar "Top 10 Remote Jobs This Week" a lista email
// CTR esperado: 15-25%
// Applies generados: 50-100/semana
```

### 4. Auto-Social Posts
```
// Buffer o Hootsuite
// Postear 1 job/día en Twitter, LinkedIn
// Template: "🚀 [Company] is hiring [Role] (Remote, €XX-YY) → [link]"
// Engagement: 5-10 clicks/post
```

---

## 💡 Diferenciadores vs Competencia

### Por qué empresas elegirían RemoteJobs.es vs RemoteOK:

**1. Audiencia Específica**
- "Nosotros solo hispanos → tu job llega a candidatos que realmente puedes contratar"
- RemoteOK tiene 500K jobs → tu job se pierde
- Nosotros 100 jobs → más visibilidad

**2. Pricing Competitivo**
- RemoteOK: $299/post
- WeWorkRemotely: $299/post
- Nosotros: €99/post (70% más barato)

**3. Servicio Personalizado**
- "Te ayudamos a escribir el job posting"
- "Promocionamos tu job en nuestras redes (5K+ seguidores)"
- "Email directo a candidatos que matchean"

**4. Garantía**
- "Si no recibes al menos 10 aplicaciones en 30 días → refund 100%"
- Riesgo cero para empresas

**5. Nicho Desatendido**
- 500M hispanohablantes
- Solo 3-4 job boards remotos en español (y son malos)
- Oportunidad de ser el líder

---

## 📈 Proyección 6 Meses

| Mes | Jobs/mes | Revenue | Visitantes | Email List |
|-----|----------|---------|------------|------------|
| 1 | 5 | €495 | 1,000 | 500 |
| 2 | 10 | €990 | 3,000 | 1,200 |
| 3 | 15 | €1,485 | 8,000 | 3,000 |
| 4 | 25 | €2,475 | 15,000 | 6,000 |
| 5 | 35 | €3,465 | 25,000 | 10,000 |
| 6 | 50 | €4,950 | 40,000 | 18,000 |

**Supuestos:**
- 80% jobs básicos (€99), 20% featured (€149)
- 10% bulk deals (€85/job promedio)
- Crecimiento orgánico 50%/mes (SEO + boca a boca)
- Email list crece 100%/mes (lead magnets)

---

## 🛠️ Herramientas y Costos Mes 1

| Herramienta | Propósito | Costo/mes |
|-------------|-----------|-----------|
| Webflow o Vercel | Hosting | €0 (free tier) |
| Airtable | Database | €0 (free 1,200 records) |
| Stripe | Payments | €0 + 2.9% fee |
| Mailchimp | Email marketing | €0 (free 500 subs) |
| Lemlist | Cold email | €50 |
| Apify | Scraping | €0 (free tier) |
| **TOTAL** | | **€50/mes** |

**ROI Mes 1:** €495 revenue - €50 costos = **€445 profit (890% ROI)**

---

## ⚠️ Riesgos y Mitigaciones

### Riesgo 1: "Problema del huevo y la gallina"
**Problema:** Empresas no postean si no hay candidatos, candidatos no vienen si no hay jobs.

**Mitigación:**
- Scrapear 50 jobs ANTES de lanzar (look completo)
- Ofrecer primeros 10 posts gratis a empresas
- Build email list ANTES de lanzar (500+ candidatos)

### Riesgo 2: "Empresas no pagan €99"
**Problema:** Pricing muy alto para startups pequeñas.

**Mitigación:**
- Mostrar ROI: "€99 / 10 aplicaciones = €9.90 por candidato (vs €2,000+ recruiter fee)"
- Ofrecer descuentos primeros clientes (€49-€69)
- Garantía de devolución si <10 aplicaciones

### Riesgo 3: "No consigo tráfico"
**Problema:** Nadie visita el sitio, empresas no ven valor.

**Mitigación:**
- SEO desde día 1 (artículos blog)
- Product Hunt launch (spike 5K-10K visitantes)
- Email marketing agresivo (newsletter semanal)
- Social media (Twitter, LinkedIn)

### Riesgo 4: "Competencia copia la idea"
**Problema:** RemoteOK lanza versión en español.

**Mitigación:**
- Speed to market (lanzar en 30 días)
- Build community (engagement alto, NPS alto)
- Servicio personalizado (ellos no escalan eso)
- Nicho dentro de nicho (ej: solo "Senior React devs", luego expandir)

---

## 🎯 Next Steps si Eliges Esta Opción

1. **Confirmar nicho exacto:**
   - ¿Remote Tech Jobs en general?
   - ¿O más específico: "Remote Frontend Jobs" o "Remote Jobs for Spanish CTOs"?

2. **Decidir tech stack:**
   - ¿Webflow (no-code, rápido) o Next.js (más control)?

3. **Arrancar diseño:**
   - Tengo templates listos de Dribbble/Webflow
   - Podemos clonar y customizar en 2 días

4. **Crear lista scraping:**
   - Qué job boards scrapear
   - Qué filtros aplicar

5. **Outreach list:**
   - ¿Tienes empresas en mente o las busco yo?

**¿Listo para arrancar?**
