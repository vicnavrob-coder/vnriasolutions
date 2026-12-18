import type { Metadata } from 'next';
import LegalPage, { OwnerBlock } from '@/components/LegalPage';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Condiciones de compra digital',
  description: 'Consulta las condiciones de pago, entrega y uso de los productos digitales de VnR y cómo solicitar ayuda.',
  alternates: { canonical: '/legal/condiciones' },
};

export default function Condiciones() {
  return (
    <LegalPage title="Condiciones de compra digital">
      <p>
        Estas condiciones se aplican a las compras realizadas en vnriasolutions.com. Al comprar declaras haberlas
        leído. Si eres consumidor, nada de lo aquí dispuesto limita los derechos que te reconoce la ley de tu país de
        residencia.
      </p>

      <h2>1. Vendedor</h2>
      <OwnerBlock />

      <h2>2. Precios y pago</h2>
      <ul>
        <li>Los precios se muestran en euros y son el precio final, impuestos incluidos.</li>
        <li>
          El pago se realiza en la pasarela segura de Stripe. No vemos ni guardamos los datos de tu tarjeta.
        </li>
        <li>Recibirás el justificante de pago de Stripe en el email que indiques al pagar.</li>
      </ul>

      <h2>3. Productos digitales</h2>
      <ul>
        <li>
          Al completar el pago accedes al producto al instante en una página con enlace permanente, desde la que
          puedes descargarlo o guardarlo en PDF.
        </li>
        <li>
          <strong>Derecho de desistimiento:</strong> como el contenido se entrega de inmediato, antes de pagar te
          pedimos tu consentimiento expreso para recibirlo al momento y tu conformidad con que, una vez iniciada la
          entrega, pierdes el derecho de desistimiento de 14 días (art. 103.m del Real Decreto Legislativo 1/2007 y
          art. 16.m de la Directiva 2011/83/UE).
        </li>
        <li>
          Si el producto no se corresponde con su descripción, no se puede abrir o tiene un defecto, escríbenos: lo
          corregiremos o te devolveremos el importe.
        </li>
        <li>Licencia de uso personal o profesional. No está permitido revender ni redistribuir el contenido.</li>
      </ul>

      <details>
        <summary>Condiciones de pedidos físicos anteriores</summary>
        <p>Ya no vendemos productos físicos. Esta sección se conserva para quienes compraron antes de la retirada.</p>
      <h2>Envíos</h2>
      <ul>
        <li>Enviamos a los países de la Unión Europea que aparecen en la página de pago.</li>
        <li>
          Los productos se envían desde el almacén de nuestro proveedor logístico. Envío estándar gratuito: entre 7 y
          15 días hábiles. Envío prioritario (9,99 €): entre 5 y 10 días hábiles. Los plazos son estimados.
        </li>
        <li>
          El precio incluye el IVA de importación, que se declara en origen: no deberías pagar nada al recibir el
          paquete. Si un transportista te reclama algún cargo, escríbenos antes de pagarlo.
        </li>
        <li>
          Tras el pago llegas a la página de tu pedido, donde verás su estado y el número de seguimiento cuando salga
          del almacén.
        </li>
        <li>
          Si un producto se agota o no se puede enviar a tu dirección después del pago, te lo comunicaremos y te
          devolveremos el importe íntegro.
        </li>
      </ul>

      <h2>Desistimiento y devoluciones</h2>
      <ul>
        <li>
          Tienes 14 días naturales desde que recibes el producto para desistir de la compra sin dar explicaciones.
          Comunícalo por email a <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> indicando tu número de pedido
          (puedes usar este texto: «Por la presente le comunico que desisto de mi contrato de venta del siguiente
          producto: …, recibido el …, nombre, dirección y fecha»).
        </li>
        <li>
          Te indicaremos la dirección de devolución. Debes enviar el producto en los 14 días siguientes a tu
          comunicación; los gastos de devolución corren de tu cuenta.
        </li>
        <li>
          Te devolveremos el importe pagado, incluido el envío estándar, en un máximo de 14 días desde tu
          comunicación, con el mismo medio de pago. Podemos esperar a recibir el producto o la prueba de su envío.
        </li>
        <li>
          Solo respondes de la pérdida de valor del producto si se debe a una manipulación distinta de la necesaria
          para comprobar su naturaleza y funcionamiento.
        </li>
      </ul>

      <h2>Garantía</h2>
      <p>
        Los productos físicos tienen la garantía legal de conformidad que establece la ley de tu país (en España,
        3 años desde la entrega). Si el producto llega dañado, no funciona o no es el pedido, escríbenos con fotos y
        tu número de pedido y te ofreceremos la reparación, sustitución o el reembolso. En ese caso no pagas ningún
        gasto de envío.
      </p>

      </details>

      <h2>4. Atención al cliente y reclamaciones</h2>
      <p>
        Respondemos en el email <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>, normalmente en 48 horas
        laborables. Si no quedas satisfecho, puedes acudir a los organismos de consumo de tu país de residencia.
      </p>
    </LegalPage>
  );
}
