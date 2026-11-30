# Guía de Uso - Analytics Events

## Estado Actual

✅ **Script instalado** en:
- `public/js/analytics_events.js`
- Cargado en `index.html` y todos los artículos del blog

✅ **Eventos configurados:**
- Affiliate clicks
- CTA clicks
- Email signups
- Product views/purchases
- Scroll depth
- Time on page
- Outbound links
- File downloads
- Search queries

## Cómo Usar los Eventos

### 1. Tracking de Affiliate Links

Cuando añadas enlaces de afiliados a tus artículos, usa uno de estos formatos:

#### Opción A: Atributo data-affiliate (recomendado)

```html
<a href="https://affiliate.com/producto"
   data-affiliate="true"
   data-product="Notion AI"
   data-category="Productivity"
   data-position="Content">
   Prueba Notion AI
</a>
```

#### Opción B: Clase CSS

```html
<a href="https://affiliate.com/producto"
   class="affiliate-link"
   data-product="Copy.ai">
   Empieza con Copy.ai
</a>
```

**Atributos opcionales:**
- `data-product`: Nombre del producto (default: texto del enlace)
- `data-category`: Categoría (ej: "Productivity", "Writing", "AI Tools")
- `data-position`: Ubicación (ej: "Content", "Sidebar", "Footer", "Header")

**Evento enviado a GA4:**
```javascript
{
  event: 'affiliate_click',
  product_name: 'Notion AI',
  category: 'Productivity',
  position: 'Content',
  url: 'https://affiliate.com/producto',
  link_text: 'Prueba Notion AI'
}
```

### 2. Tracking de CTAs (Call-to-Action)

Para botones y CTAs, usa:

```html
<button class="cta-button"
        data-cta="true"
        data-cta-type="Newsletter"
        data-cta-location="Sidebar">
   Suscríbete al Newsletter
</button>
```

O para enlaces:

```html
<a href="/productos"
   class="cta-button"
   data-cta-type="Product"
   data-cta-location="Article End">
   Ver Productos
</a>
```

**Evento enviado a GA4:**
```javascript
{
  event: 'cta_click',
  cta_text: 'Suscríbete al Newsletter',
  cta_type: 'Newsletter',
  cta_location: 'Sidebar'
}
```

### 3. Email Signups

Cuando un usuario se suscriba al newsletter, llama a la función:

```javascript
// En tu código de formulario
trackEmailSignup('usuario@example.com');

// O sin email (solo cuenta conversión)
trackEmailSignup();
```

**Ejemplo completo:**
```html
<form id="newsletter-form">
    <input type="email" id="email" required>
    <button type="submit">Suscribirse</button>
</form>

<script>
document.getElementById('newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;

    // Enviar a tu backend
    fetch('/api/subscribe', {
        method: 'POST',
        body: JSON.stringify({ email })
    })
    .then(() => {
        // Track en GA4
        trackEmailSignup(email);
        alert('¡Gracias por suscribirte!');
    });
});
</script>
```

### 4. Product Views

Cuando un usuario ve la página de un producto digital:

```javascript
// En la página del producto
trackProductView('Templates de Prompts ChatGPT', 19.00, 'Templates');
```

**Parámetros:**
- `productName`: Nombre del producto
- `price`: Precio en EUR
- `category` (opcional): Categoría (default: 'Digital Product')

### 5. Purchases

Cuando se completa una compra (ej: Lemon Squeezy webhook):

```javascript
// Después de confirmar el pago
trackPurchase(
    'TXN-123456',           // Transaction ID
    'Curso IA para Empresas', // Producto
    199.00,                 // Precio
    1                       // Cantidad
);
```

### 6. Eventos Automáticos (sin configuración)

Estos se trackean automáticamente:

#### Scroll Depth
Se trackea cuando el usuario alcanza:
- 25% del artículo
- 50% del artículo
- 75% del artículo
- 100% del artículo (leyó completo)

#### Time on Page
Se trackea a los:
- 30 segundos
- 1 minuto
- 2 minutos
- 5 minutos

#### Outbound Links
Cualquier click en enlace externo (que no sea afiliado).

#### File Downloads
Clicks en archivos: `.pdf`, `.zip`, `.docx`, `.xlsx`, `.csv`, `.txt`, `.json`

### 7. Search Tracking (cuando implementemos búsqueda)

```javascript
// Al hacer búsqueda
trackSearch('chatgpt vs claude', 12);  // 12 resultados
```

## Ejemplos Prácticos

### Artículo con Afiliados

```html
<article>
    <h1>Las Mejores Herramientas IA 2026</h1>

    <h2>1. Notion AI</h2>
    <p>Notion AI es increíble para productividad...</p>

    <!-- Affiliate link con tracking -->
    <a href="https://affiliate.notion.so/signup?ref=vnr123"
       data-affiliate="true"
       data-product="Notion AI"
       data-category="Productivity"
       data-position="Section 1">
       Prueba Notion AI (50% comisión)
    </a>

    <h2>2. Copy.ai</h2>
    <p>Para escritura de contenido, Copy.ai es la mejor opción...</p>

    <a href="https://copy.ai/?via=vnr"
       data-affiliate="true"
       data-product="Copy.ai"
       data-category="Writing"
       data-position="Section 2">
       Empieza gratis con Copy.ai
    </a>
</article>
```

### Sidebar con Newsletter

```html
<aside class="sidebar">
    <div class="newsletter-box">
        <h3>Newsletter Semanal</h3>
        <p>Recibe las mejores herramientas IA cada semana</p>

        <form id="newsletter-form">
            <input type="email" id="email" placeholder="tu@email.com" required>
            <button type="submit"
                    class="cta-button"
                    data-cta="true"
                    data-cta-type="Newsletter"
                    data-cta-location="Sidebar">
                Suscribirme
            </button>
        </form>
    </div>
</aside>

<script>
document.getElementById('newsletter-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;

    // Aquí tu lógica de suscripción (ConvertKit, Mailchimp, etc.)
    // ...

    // Track conversión
    trackEmailSignup(email);
});
</script>
```

### Product Page

```html
<!DOCTYPE html>
<html>
<head>
    <title>Templates de Prompts ChatGPT - €19</title>
</head>
<body>
    <h1>Templates de Prompts ChatGPT</h1>
    <p class="price">€19</p>

    <a href="https://vnriasolutions.lemonsqueezy.com/checkout/buy/template-prompts"
       class="cta-button"
       data-cta="true"
       data-cta-type="Purchase"
       data-cta-location="Product Page">
       Comprar Ahora
    </a>

    <script>
        // Track product view cuando carga la página
        trackProductView('Templates de Prompts ChatGPT', 19.00, 'Templates');
    </script>
</body>
</html>
```

## Verificar Eventos en GA4

### Método 1: Consola del navegador

1. Abre DevTools (F12)
2. Ve a la consola
3. Deberías ver mensajes como:
   ```
   📊 Affiliate click tracked: {product: "Notion AI", ...}
   📊 CTA click tracked: Suscríbete al Newsletter
   ```

### Método 2: GA4 DebugView

1. Instala [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger)
2. Actívalo
3. Refresca la página
4. Ve a GA4 > Configure > DebugView
5. Verás eventos en tiempo real

### Método 3: GA4 Realtime

1. Ve a GA4 > Reports > Realtime
2. Scroll down a "Event count by Event name"
3. Haz un click en un affiliate link
4. Debe aparecer `affiliate_click` en la lista (tarda ~10 segundos)

## Conversiones en GA4

Para marcar eventos como conversiones (importantes para medir ROI):

1. Ve a GA4 > Configure > Events
2. Encuentra el evento (ej: `email_signup`)
3. Click en el toggle "Mark as conversion"

**Eventos recomendados como conversiones:**
- ✅ `email_signup`
- ✅ `purchase`
- ✅ `affiliate_click` (si quieres medir clicks, no revenue)

## Dashboards Recomendados

### Revenue Dashboard

**Dimensión principal:** Event name

**Métricas:**
- Event count (cuántos clicks/signups/purchases)
- Total users (cuántos usuarios únicos)
- Event value (si configuramos valores)

**Filtros:**
- `affiliate_click` → Ver qué productos se clickean más
- `purchase` → Ver qué se vende más
- `email_signup` → Ver conversión newsletter

### Content Performance Dashboard

**Dimensión principal:** Page path

**Métricas:**
- Views
- Average engagement time
- Scroll depth (90% alcanzado)
- Conversions (email_signup, affiliate_click)

**Ordenar por:** Conversions (descendente)

→ Te muestra qué artículos generan más revenue

## Próximos Pasos

### Semana 1-2 (Setup Inicial)
1. ✅ Código instalado
2. ⏳ Obtener GA4 Measurement ID
3. ⏳ Reemplazar placeholder con ID real
4. ⏳ Verificar tracking en DebugView

### Semana 3-4 (Primeros Afiliados)
1. ⏳ Aplicar a programas: Notion AI, Copy.ai, Jasper
2. ⏳ Obtener links de afiliado
3. ⏳ Añadir enlaces con `data-affiliate="true"`
4. ⏳ Verificar eventos en GA4

### Mes 2 (Optimización)
1. ⏳ Analizar qué productos se clickean más
2. ⏳ A/B testing de placement (content vs sidebar)
3. ⏳ Añadir más CTAs donde funcione
4. ⏳ Crear custom reports en GA4

### Mes 3+ (Avanzado)
1. ⏳ Server-Side Tracking (evitar ad-blockers)
2. ⏳ Integrar con Google Ads (si hacemos PPC)
3. ⏳ BigQuery export (análisis avanzado)
4. ⏳ Predictive analytics (qué usuarios compran más)

## Troubleshooting

### No veo eventos en GA4

**Problema:** Hago click pero no aparece en Realtime

**Soluciones:**
1. Verifica que GA4 Measurement ID esté actualizado (no `G-XXXXXXXXXX`)
2. Abre consola del navegador - ¿ves los mensajes de tracking?
3. Desactiva ad-blockers (uBlock, AdBlock, etc.)
4. Espera 30-60 segundos (GA4 no es instantáneo)

### Eventos se envían pero no aparecen en Reports

**Problema:** Veo eventos en DebugView pero no en Reports

**Solución:** Los Reports estándar tardan 24-48 horas. Usa Realtime o DebugView para verificación inmediata.

### Script no carga

**Problema:** Error 404 al cargar `/js/analytics_events.js`

**Solución:**
1. Verifica que el archivo exista en `public/js/analytics_events.js`
2. Si usas Vercel, asegúrate de que la carpeta `public/` esté en el deploy
3. Check build logs en Vercel

### gtag is not defined

**Problema:** Error en consola: `gtag is not defined`

**Solución:** El script de GA4 (`gtag/js`) debe cargar ANTES que `analytics_events.js`. Verifica el orden en el HTML:
```html
<!-- Primero GA4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-..."></script>
<script>/* gtag config */</script>

<!-- Después custom events -->
<script src="/js/analytics_events.js"></script>
```

## Referencias

- [GA4 Events Reference](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)
- [Enhanced Measurement](https://support.google.com/analytics/answer/9216061)
- [Custom Events Best Practices](https://support.google.com/analytics/answer/12229021)
- [DebugView Guide](https://support.google.com/analytics/answer/7201382)
