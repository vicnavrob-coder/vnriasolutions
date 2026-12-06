# Contexto VNR IA Solutions - Sesión 6 Dic 2026

## Estado Actual

### Checkout Funcionando
- `/api/checkout` - Stripe Checkout con dirección de envío y teléfono
- `/api/webhook/stripe` - Webhook para crear pedidos en CJ Dropshipping
- `BuyButton.tsx` - Redirige a Stripe Checkout correctamente
- **Probado y funcionando en producción**

### Dashboard Local Actualizado
- `dashboard/update_dashboard.py` - Trae clientes y pedidos de Stripe
- `dashboard/index.html` - Muestra clientes, pedidos, métricas
- Ejecutar: `cd dashboard && python3 update_dashboard.py && open index.html`

## Pendiente

### Stripe Connect (Branding separado)
**Problema:** Cuando el cliente paga, aparece "Hispanos en Suiza" en lugar de "VNR IA Solutions" porque ambos proyectos usan la misma cuenta de Stripe.

**Solución:** Crear cuenta conectada de Stripe Connect para VNR.

**Bloqueado por:** Necesito la Secret Key completa (`sk_live_51UY6v5...`) en lugar de la Restricted Key (`rk_live_...`) que tengo actualmente.

**Pasos para continuar:**
1. Ir a https://dashboard.stripe.com/apikeys
2. Copiar la "Secret key" que empieza con `sk_live_...`
3. Dármela para crear la cuenta conectada VNR

### Cuenta Stripe Actual
- **Email:** vicnavrob@gmail.com
- **Nombre:** hispanosensuiza
- **País:** CH (Suiza)
- **ID:** acct_1UY6v5DCCc8zzpV9

## Archivos Clave

```
vnriasolutions/
├── app/api/checkout/route.ts      # Stripe Checkout API
├── app/api/webhook/stripe/route.ts # Webhook + CJ Dropshipping
├── components/tienda/BuyButton.tsx # Botón de compra
├── lib/cj-products.ts              # 19 productos físicos
├── dashboard/
│   ├── index.html                  # Dashboard visual
│   ├── update_dashboard.py         # Script actualización
│   └── dashboard_data.json         # Datos locales
└── .env.local                      # Claves API
```

## URLs
- **Producción:** https://vnriasolutions.vercel.app
- **Tienda accesorios:** https://vnriasolutions.vercel.app/tienda/accesorios
- **GitHub:** https://github.com/vicnavrob-coder/vnriasolutions

## Última acción
Commit `a70eaa4` - "Add phone collection + customer dashboard"

---
*Guardado: 6 Dic 2026*
