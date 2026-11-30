/**
 * VNR.IAsolutions - Custom Analytics Events
 *
 * Script para tracking de eventos personalizados en Google Analytics 4:
 * - Clicks en enlaces de afiliados
 * - Conversiones (email signup, product views, purchases)
 * - Engagement (scroll depth, time on page)
 *
 * Autor: Nexus (VNR.IAsolutions Growth Agent)
 * Fecha: 08 Nov 2026
 */

(function() {
    'use strict';

    // Verificar que gtag esté disponible
    if (typeof gtag === 'undefined') {
        console.warn('Google Analytics no está cargado. Eventos no se trackearán.');
        return;
    }

    /**
     * Track affiliate link clicks
     *
     * Detecta clicks en enlaces con data-affiliate="true" o clase .affiliate-link
     * y los envía a GA4 con información del producto.
     */
    function trackAffiliateClicks() {
        // Seleccionar todos los enlaces de afiliados
        const affiliateLinks = document.querySelectorAll('a[data-affiliate="true"], a.affiliate-link');

        affiliateLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                // Obtener información del enlace
                const href = this.href;
                const productName = this.dataset.product || this.textContent.trim();
                const category = this.dataset.category || 'Unknown';
                const position = this.dataset.position || 'Content';

                // Enviar evento a GA4
                gtag('event', 'affiliate_click', {
                    'product_name': productName,
                    'category': category,
                    'position': position,
                    'url': href,
                    'link_text': this.textContent.trim()
                });

                console.log('📊 Affiliate click tracked:', {
                    product: productName,
                    category: category,
                    url: href
                });
            });
        });

        console.log(`✅ Tracking ${affiliateLinks.length} affiliate links`);
    }

    /**
     * Track CTA button clicks
     *
     * Detecta clicks en botones CTA y envía eventos con información contextual.
     */
    function trackCTAClicks() {
        const ctaButtons = document.querySelectorAll('.cta-button, [data-cta="true"]');

        ctaButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                const ctaText = this.textContent.trim();
                const ctaType = this.dataset.ctaType || 'Unknown';
                const ctaLocation = this.dataset.ctaLocation || 'Content';

                gtag('event', 'cta_click', {
                    'cta_text': ctaText,
                    'cta_type': ctaType,
                    'cta_location': ctaLocation
                });

                console.log('📊 CTA click tracked:', ctaText);
            });
        });

        console.log(`✅ Tracking ${ctaButtons.length} CTA buttons`);
    }

    /**
     * Track email signups
     *
     * Trackea cuando un usuario se registra al newsletter.
     * Usar llamando: trackEmailSignup('usuario@email.com')
     */
    window.trackEmailSignup = function(email = null) {
        gtag('event', 'email_signup', {
            'method': 'Newsletter',
            'email_provided': email ? 'yes' : 'no'
        });

        // Marcar conversión
        gtag('event', 'conversion', {
            'send_to': 'AW-CONVERSION-ID/email_signup'  // Actualizar cuando tengamos Google Ads
        });

        console.log('📊 Email signup tracked');
    };

    /**
     * Track product views
     *
     * Trackea cuando un usuario ve un producto digital.
     */
    window.trackProductView = function(productName, price, category = 'Digital Product') {
        gtag('event', 'view_item', {
            'currency': 'EUR',
            'value': parseFloat(price),
            'items': [{
                'item_name': productName,
                'item_category': category,
                'price': parseFloat(price)
            }]
        });

        console.log('📊 Product view tracked:', productName);
    };

    /**
     * Track product purchases
     *
     * Trackea cuando se completa una compra.
     */
    window.trackPurchase = function(transactionId, productName, price, quantity = 1) {
        gtag('event', 'purchase', {
            'transaction_id': transactionId,
            'currency': 'EUR',
            'value': parseFloat(price) * quantity,
            'items': [{
                'item_name': productName,
                'price': parseFloat(price),
                'quantity': quantity
            }]
        });

        console.log('📊 Purchase tracked:', {
            id: transactionId,
            product: productName,
            value: price
        });
    };

    /**
     * Track scroll depth
     *
     * Trackea cuando el usuario alcanza ciertos puntos de scroll (25%, 50%, 75%, 100%).
     */
    function trackScrollDepth() {
        const thresholds = [25, 50, 75, 100];
        const trackedThresholds = new Set();

        window.addEventListener('scroll', function() {
            const scrollPercent = Math.round(
                (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100
            );

            thresholds.forEach(threshold => {
                if (scrollPercent >= threshold && !trackedThresholds.has(threshold)) {
                    trackedThresholds.add(threshold);

                    gtag('event', 'scroll_depth', {
                        'percent': threshold,
                        'page_path': window.location.pathname
                    });

                    console.log(`📊 Scroll depth tracked: ${threshold}%`);
                }
            });
        });
    }

    /**
     * Track time on page
     *
     * Trackea el tiempo que el usuario pasa en la página en intervalos.
     */
    function trackTimeOnPage() {
        const intervals = [30, 60, 120, 300]; // 30s, 1min, 2min, 5min
        const trackedIntervals = new Set();
        const startTime = Date.now();

        intervals.forEach(interval => {
            setTimeout(() => {
                if (!trackedIntervals.has(interval)) {
                    trackedIntervals.add(interval);

                    gtag('event', 'time_on_page', {
                        'seconds': interval,
                        'page_path': window.location.pathname
                    });

                    console.log(`📊 Time on page tracked: ${interval}s`);
                }
            }, interval * 1000);
        });
    }

    /**
     * Track outbound links
     *
     * Trackea clicks en enlaces externos (no afiliados).
     */
    function trackOutboundLinks() {
        const links = document.querySelectorAll('a[href^="http"]');

        links.forEach(link => {
            // Saltar si es enlace de afiliado (ya se trackea arriba)
            if (link.hasAttribute('data-affiliate') || link.classList.contains('affiliate-link')) {
                return;
            }

            // Saltar si es enlace interno
            if (link.hostname === window.location.hostname) {
                return;
            }

            link.addEventListener('click', function(e) {
                gtag('event', 'outbound_link_click', {
                    'url': this.href,
                    'link_text': this.textContent.trim(),
                    'link_domain': this.hostname
                });

                console.log('📊 Outbound link tracked:', this.href);
            });
        });
    }

    /**
     * Track file downloads
     *
     * Trackea descargas de archivos (PDFs, templates, etc.).
     */
    function trackFileDownloads() {
        const downloadExtensions = ['.pdf', '.zip', '.docx', '.xlsx', '.csv', '.txt', '.json'];

        document.addEventListener('click', function(e) {
            const link = e.target.closest('a');

            if (!link) return;

            const href = link.href.toLowerCase();
            const isDownload = downloadExtensions.some(ext => href.endsWith(ext));

            if (isDownload) {
                const fileName = href.split('/').pop();
                const fileType = fileName.split('.').pop();

                gtag('event', 'file_download', {
                    'file_name': fileName,
                    'file_type': fileType,
                    'link_text': link.textContent.trim()
                });

                console.log('📊 File download tracked:', fileName);
            }
        });
    }

    /**
     * Track search queries (si implementamos búsqueda)
     */
    window.trackSearch = function(query, resultsCount = 0) {
        gtag('event', 'search', {
            'search_term': query,
            'results_count': resultsCount
        });

        console.log('📊 Search tracked:', query);
    };

    /**
     * Inicializar todos los trackers
     */
    function init() {
        console.log('🚀 VNR.IAsolutions Analytics initialized');

        // Tracking de clicks
        trackAffiliateClicks();
        trackCTAClicks();
        trackOutboundLinks();
        trackFileDownloads();

        // Tracking de engagement
        trackScrollDepth();
        trackTimeOnPage();

        console.log('✅ All event trackers active');
    }

    // Inicializar cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
