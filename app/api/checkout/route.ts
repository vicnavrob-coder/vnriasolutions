import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getPhysicalProductBySlug } from '@/lib/cj-products';
import { getProductBySlug } from '@/lib/products';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// Interfaz para productos dinámicos de búsqueda CJ
interface DynamicProduct {
  name: string;
  price: number;
  image: string;
  cjSku: string;
  cjPid: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productSlug, productType, quantity = 1, dynamicProduct } = body;

    // Intentar encontrar el producto en base de datos
    const physicalProduct = getPhysicalProductBySlug(productSlug);
    const digitalProduct = getProductBySlug(productSlug);

    // Si viene dynamicProduct, es un producto de la búsqueda CJ
    const isDynamicProduct = dynamicProduct && productType === 'physical';

    // Determinar tipo de producto
    const isPhysical = productType === 'physical' || (physicalProduct && !digitalProduct);
    const isDigital = productType === 'digital' || (digitalProduct && !physicalProduct);

    // Verificar que tenemos un producto válido
    if (!physicalProduct && !digitalProduct && !isDynamicProduct) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    // Configuración base del checkout
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://vnriasolutions.com';

    if (isPhysical && (physicalProduct || isDynamicProduct)) {
      // ========== PRODUCTO FÍSICO ==========
      // Requiere dirección de envío completa, teléfono, email, etc.

      // Determinar datos del producto (de base de datos o dinámico)
      const productName = physicalProduct?.name || dynamicProduct.name;
      const productPrice = physicalProduct?.price || dynamicProduct.price;
      const productImages = physicalProduct?.images || [dynamicProduct.image];
      const productDescription = physicalProduct?.shortDescription ||
        physicalProduct?.description?.slice(0, 500) ||
        `${dynamicProduct?.name} - Envío a Europa incluido`;
      const productSlugFinal = physicalProduct?.slug || productSlug;
      const productCjSku = physicalProduct?.cjSku || dynamicProduct?.cjSku || '';
      const productCjPid = dynamicProduct?.cjPid || '';

      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        locale: 'es',

        // URLs de redirección
        success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&type=physical`,
        cancel_url: `${baseUrl}/checkout/cancel`,

        // Productos
        line_items: [{
          price_data: {
            currency: 'eur',
            product_data: {
              name: productName,
              images: productImages.slice(0, 8), // Stripe permite hasta 8 imágenes
              description: productDescription,
            },
            unit_amount: Math.round(productPrice * 100),
          },
          quantity,
        }],

        // ===== DIRECCIÓN DE ENVÍO - OBLIGATORIA =====
        shipping_address_collection: {
          allowed_countries: [
            // Europa Occidental
            'ES', 'FR', 'DE', 'IT', 'PT', 'GB', 'NL', 'BE', 'CH', 'AT', 'IE', 'LU',
            // Europa del Norte
            'SE', 'NO', 'DK', 'FI',
            // Europa del Sur
            'GR', 'MT', 'CY',
            // Europa del Este
            'PL', 'CZ', 'HU', 'RO', 'BG', 'SK', 'SI', 'HR', 'EE', 'LV', 'LT',
          ],
        },

        // ===== OPCIONES DE ENVÍO =====
        shipping_options: [
          {
            shipping_rate_data: {
              type: 'fixed_amount',
              fixed_amount: {
                amount: 0, // Envío gratis
                currency: 'eur',
              },
              display_name: 'Envío estándar',
              delivery_estimate: {
                minimum: {
                  unit: 'business_day',
                  value: 7,
                },
                maximum: {
                  unit: 'business_day',
                  value: 15,
                },
              },
            },
          },
          {
            shipping_rate_data: {
              type: 'fixed_amount',
              fixed_amount: {
                amount: 999, // 9.99€
                currency: 'eur',
              },
              display_name: 'Envío prioritario',
              delivery_estimate: {
                minimum: {
                  unit: 'business_day',
                  value: 5,
                },
                maximum: {
                  unit: 'business_day',
                  value: 10,
                },
              },
            },
          },
        ],

        // ===== DIRECCIÓN DE FACTURACIÓN - OBLIGATORIA =====
        billing_address_collection: 'required',

        // ===== TELÉFONO - OBLIGATORIO =====
        phone_number_collection: {
          enabled: true,
        },

        // ===== CREAR CLIENTE EN STRIPE =====
        customer_creation: 'always',

        // ===== TEXTOS PERSONALIZADOS =====
        custom_text: {
          shipping_address: {
            message: 'Por favor, introduce tu dirección completa para el envío. Asegúrate de incluir el código postal correcto.',
          },
          submit: {
            message: 'Al completar tu compra, aceptas nuestros términos y condiciones. Los envíos se procesan en 24-48h.',
          },
          after_submit: {
            message: 'Recibirás un email de confirmación con el seguimiento del envío.',
          },
        },

        // ===== CONSENTIMIENTO PROMOCIONAL =====
        consent_collection: {
          promotions: 'auto',
        },

        // ===== METADATOS PARA WEBHOOK =====
        metadata: {
          product_type: 'physical',
          product_slug: productSlugFinal,
          product_name: productName,
          cj_sku: productCjSku,
          cj_pid: productCjPid,
          is_dynamic: isDynamicProduct ? 'true' : 'false',
          quantity: quantity.toString(),
        },

        // ===== EXPIRACIÓN =====
        expires_at: Math.floor(Date.now() / 1000) + (60 * 30), // 30 minutos
      });

      return NextResponse.json({
        url: session.url,
        sessionId: session.id
      });

    } else if (isDigital && digitalProduct) {
      // ========== PRODUCTO DIGITAL ==========
      // No requiere envío, pero sí email y datos de facturación

      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        locale: 'es',

        // URLs de redirección
        success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&type=digital&product=${digitalProduct.slug}`,
        cancel_url: `${baseUrl}/checkout/cancel`,

        // Productos
        line_items: [{
          price_data: {
            currency: 'eur',
            product_data: {
              name: digitalProduct.name,
              description: digitalProduct.shortDescription || digitalProduct.description?.slice(0, 500),
            },
            unit_amount: Math.round(digitalProduct.price * 100),
          },
          quantity: 1, // Productos digitales siempre cantidad 1
        }],

        // ===== DIRECCIÓN DE FACTURACIÓN - OBLIGATORIA =====
        // Necesaria para facturación y cumplimiento fiscal (IVA)
        billing_address_collection: 'required',

        // ===== CREAR CLIENTE EN STRIPE =====
        customer_creation: 'always',

        // ===== TEXTOS PERSONALIZADOS =====
        custom_text: {
          submit: {
            message: 'Al completar tu compra, aceptas nuestros términos y condiciones.',
          },
          after_submit: {
            message: 'Recibirás un email con el enlace de descarga inmediatamente después del pago.',
          },
        },

        // ===== CONSENTIMIENTO PROMOCIONAL =====
        consent_collection: {
          promotions: 'auto',
        },

        // ===== METADATOS PARA WEBHOOK =====
        metadata: {
          product_type: 'digital',
          product_slug: digitalProduct.slug,
          product_name: digitalProduct.name,
          product_id: digitalProduct.id,
          product_category: digitalProduct.category || '',
          delivery_method: 'email',
        },

        // ===== EXPIRACIÓN =====
        expires_at: Math.floor(Date.now() / 1000) + (60 * 30), // 30 minutos
      });

      return NextResponse.json({
        url: session.url,
        sessionId: session.id
      });

    } else {
      return NextResponse.json({ error: 'Tipo de producto no válido' }, { status: 400 });
    }

  } catch (error) {
    console.error('Checkout error:', error);
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
