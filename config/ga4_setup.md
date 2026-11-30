# Google Analytics 4 - Setup Guide

## Estado Actual

✅ **Código GA4 instalado** en:
- `/index.html`
- `/public/blog/tutorial-claude-espanol.html`

⏳ **Pendiente:** Reemplazar `G-XXXXXXXXXX` con el Measurement ID real

## Cómo Obtener el Measurement ID

### Paso 1: Crear cuenta Google Analytics

1. Ve a https://analytics.google.com
2. Click en "Start measuring" o "Empezar a medir"
3. Nombre de cuenta: **VNR IA Solutions**
4. Configuración:
   - ✅ Compartir datos recomendados (opcionales)
   - Click "Next"

### Paso 2: Configurar propiedad

1. Nombre de propiedad: **vnriasolutions.com**
2. Zona horaria: **Switzerland (GMT+1)**
3. Moneda: **EUR - Euro**
4. Click "Next"

### Paso 3: Información del negocio

1. Categoría: **Technology & Computing**
2. Tamaño: **Small (1-10 employees)**
3. Uso de Analytics:
   - ✅ Measure online sales
   - ✅ Analyze user behavior
   - ✅ Generate leads
4. Click "Create"

### Paso 4: Aceptar términos

1. País: **Switzerland**
2. ✅ Acepto los términos de servicio
3. ✅ Acepto procesamiento de datos
4. Click "I Accept"

### Paso 5: Obtener Measurement ID

1. Selecciona "Web" como plataforma
2. Configurar data stream:
   - **URL del sitio:** https://vnriasolutions.com
   - **Nombre del stream:** vnriasolutions.com - Main
   - ✅ Enhanced measurement (dejar todo activado)
3. Click "Create stream"

4. **COPIAR el Measurement ID** (formato: `G-XXXXXXXXXX`)

## Actualizar el Sitio con el ID Real

Una vez tengas el Measurement ID:

```bash
# Ejecutar este comando desde la raíz del proyecto:
python3 config/update_ga4_id.py G-TU-ID-AQUI
```

O manualmente:
1. Buscar `G-XXXXXXXXXX` en todos los archivos HTML
2. Reemplazar con tu ID real (ej: `G-ABC1234567`)

## Eventos Tracking Configurados

El sitio ya tiene configurado tracking automático de:

### Enhanced Measurement (automático en GA4)
- ✅ Page views
- ✅ Scrolls (90%)
- ✅ Outbound clicks
- ✅ Site search
- ✅ Form interactions
- ✅ Video engagement
- ✅ File downloads

### Eventos Custom (a añadir cuando tengamos afiliados)
- `affiliate_click` - Clicks en enlaces de afiliados
- `product_view` - Vistas de productos digitales
- `email_signup` - Registros al newsletter
- `cta_click` - Clicks en botones CTA

## Verificar Instalación

### Método 1: Google Tag Assistant (Chrome Extension)

1. Instala [Tag Assistant Legacy](https://chrome.google.com/webstore)
2. Ve a https://vnriasolutions.com
3. Click en el icono de Tag Assistant
4. Debe aparecer "Google Analytics 4" en verde

### Método 2: Real-time en GA4

1. Ve a Analytics > Reports > Realtime
2. Abre https://vnriasolutions.com en otra pestaña
3. Debe aparecer "1 user right now" en el dashboard

### Método 3: Debug Mode (Consola del navegador)

```javascript
// Abre la consola (F12)
// Pega esto:
window.dataLayer
// Debe mostrar un array con eventos
```

## Google Search Console - Setup

Una vez GA4 esté funcionando:

### Paso 1: Añadir propiedad

1. Ve a https://search.google.com/search-console
2. Click "Add property"
3. Tipo: **URL prefix**
4. URL: `https://vnriasolutions.com`

### Paso 2: Verificar dominio

**Método recomendado:** HTML tag

1. Copia el meta tag de verificación
2. Añádelo al `<head>` de index.html:
```html
<meta name="google-site-verification" content="TU-CODIGO-AQUI" />
```
3. Haz commit y push
4. Espera 1-2 minutos
5. Click "Verify" en Search Console

### Paso 3: Configurar sitemap

1. En Search Console > Sitemaps
2. Añadir sitemap: `https://vnriasolutions.com/sitemap.xml`
3. Submit

### Paso 4: Solicitar indexación

Para cada artículo publicado:
1. URL Inspection tool
2. Pega la URL: `https://vnriasolutions.com/blog/tutorial-claude-espanol`
3. Click "Request indexing"

## Vincular GA4 con Search Console

1. En GA4 > Admin > Property > Product links
2. Click "Link Search Console"
3. Selecciona la propiedad vnriasolutions.com
4. Click "Confirm"

Ahora verás datos de Search Console dentro de GA4 → Reports → Acquisition → Search Console

## Objetivos de Conversión (Goals)

Configurar en GA4 > Configure > Events > Mark as conversion:

1. **email_signup** - Registros newsletter
2. **affiliate_click** - Clicks afiliados (cuando lo implementemos)
3. **purchase** - Compra productos digitales (cuando lo implementemos)

## Dashboards Recomendados

### Dashboard Revenue (crear custom report)

**Métricas:**
- Total Users
- Conversions (email_signup, affiliate_click, purchase)
- Conversion Rate
- Average Engagement Time

**Dimensiones:**
- Page path
- Traffic source
- Device category

### Dashboard Content Performance

**Métricas:**
- Views
- Average Engagement Time
- Scroll depth
- Conversions

**Dimensiones:**
- Page path + query string
- Page title

## Troubleshooting

### No veo datos en Real-time

1. Verifica que el Measurement ID sea correcto (formato `G-XXXXXXXXXX`)
2. Abre DevTools > Network > Busca peticiones a `google-analytics.com`
3. Si no aparecen → el código no está cargando
4. Revisa que el `<script>` esté en el `<head>`, no al final del body

### Los datos tardan en aparecer

- Real-time: aparecen en ~10 segundos
- Reports estándar: 24-48 horas de delay

### Tráfico parece bajo

- Verifica que no haya ad-blockers activos en tu navegador de prueba
- ~40% de usuarios tienen ad-blockers que bloquean GA4
- Usa Server-Side Tracking para datos más precisos (implementar después)

## Próximos Pasos

Después de configurar GA4 + Search Console:

1. ✅ Crear script de eventos custom para afiliados
2. ✅ Configurar Data Stream enhanced measurement
3. ✅ Setup conversions
4. ✅ Crear dashboards personalizados
5. ⏳ Implementar Server-Side Tracking (mes 2-3)
6. ⏳ Integrar con BigQuery (cuando tráfico > 10K/mes)

## Archivos Modificados

```
index.html                                    → GA4 code añadido
public/blog/tutorial-claude-espanol.html      → GA4 code añadido
config/ga4_setup.md                           → Esta guía
config/update_ga4_id.py                       → Script para actualizar ID
```

## Referencias

- [GA4 Setup Guide](https://support.google.com/analytics/answer/9304153)
- [Search Console Help](https://support.google.com/webmasters/answer/9128668)
- [GA4 Event Tracking](https://developers.google.com/analytics/devguides/collection/ga4/events)
