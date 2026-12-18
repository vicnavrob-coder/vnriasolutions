import type { Metadata } from 'next';
import LegalPage, { OwnerBlock } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Consulta quién gestiona VNR.IAsolutions, cómo contactar y qué condiciones se aplican al uso del sitio y sus contenidos.',
  alternates: { canonical: '/legal/aviso-legal' },
};

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal">
      <h2>Titular del sitio</h2>
      <OwnerBlock />

      <h2>Objeto</h2>
      <p>
        Este sitio presenta nuestros servicios de desarrollo de software, automatización e inteligencia artificial, publica guías y ofrece
        productos digitales (packs de prompts, plantillas y guías). La compra se rige por
        las <a href="/legal/condiciones">condiciones de venta</a>.
      </p>

      <h2>Enlaces de afiliado</h2>
      <p>
        Algunos enlaces a herramientas de terceros son de afiliado: si compras a través de ellos podemos recibir una
        comisión, sin coste adicional para ti. Lo indicamos en los artículos donde aparecen.
      </p>

      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, productos digitales y diseño del sitio pertenecen a {`VNR.IAsolutions`} salvo que se indique lo
        contrario. Los productos digitales se venden para uso personal o profesional del comprador; no está permitido
        revenderlos ni redistribuirlos. Las marcas de terceros (ChatGPT, Claude, Midjourney y otras) pertenecen a sus
        propietarios y se citan solo a efectos informativos.
      </p>

      <h2>Responsabilidad</h2>
      <p>
        El contenido es informativo y se revisa con regularidad, pero las herramientas de IA cambian a menudo:
        comprueba precios y funciones en la web de cada fabricante antes de decidir. No nos hacemos responsables del
        contenido de sitios externos enlazados.
      </p>

      <h2>Contacto</h2>
      <p>
        Para cualquier consulta sobre el sitio o tus pedidos escríbenos al email indicado arriba.
      </p>
    </LegalPage>
  );
}
