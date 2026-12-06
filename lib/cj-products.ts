import { PhysicalProduct } from '@/types/physical-product';

export const physicalProducts: PhysicalProduct[] = [
  // ============================================
  // ESCRITORIO - Teclados y Accesorios
  // ============================================
  {
    id: 'teclado-mecanico-gaming',
    slug: 'teclado-mecanico-gaming-rgb',
    name: 'Teclado Mecanico Gaming RGB',
    nameEn: 'Mechanical Keyboard Tea Switches And Red Switches Wired',
    description: 'Teclado mecanico profesional con switches intercambiables (Tea/Red), retroiluminacion RGB personalizable y construccion robusta. Perfecto para gaming y trabajo intensivo con IA. Respuesta tactil precisa y durabilidad de mas de 50 millones de pulsaciones.',
    shortDescription: 'Teclado mecanico RGB con switches intercambiables',
    price: 34.99,
    costPrice: 10.42,
    currency: 'EUR',
    cjSku: 'CJYD3782120',
    cjPid: '2612051349251636700',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/06/03/e916229a-0b33-4b5e-93e5-8e8a054acd78.jpg',
      'https://cf.cjdropshipping.com/quick/product/1a2dbb2a-7ccc-4470-9d6f-99ce34030d2e.jpg',
      'https://cf.cjdropshipping.com/quick/product/7235f0ef-3351-4efc-90dd-fd3cec7d53e8.jpg',
      'https://cf.cjdropshipping.com/quick/product/4606f602-fc27-4569-a231-1c9cbe1d9ac9.jpg'
    ],
    category: 'escritorio',
    features: [
      'Switches mecanicos intercambiables (Tea/Red)',
      'Retroiluminacion RGB personalizable',
      'Construccion robusta anti-derrames',
      'Compatible Windows/Mac',
      '50M+ pulsaciones de durabilidad'
    ],
    specs: [
      { label: 'Tipo', value: 'Mecanico' },
      { label: 'Switches', value: 'Tea/Red intercambiables' },
      { label: 'Retroiluminacion', value: 'RGB' },
      { label: 'Conexion', value: 'USB con cable' },
      { label: 'Peso', value: '700g' }
    ],
    weight: 700,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'popular',
    rating: 4.8,
    reviewCount: 234
  },

  // ============================================
  // VIDEO - Webcams
  // ============================================
  {
    id: 'webcam-4k-streaming',
    slug: 'webcam-4k-ultra-hd-streaming',
    name: 'Webcam 4K Ultra HD Streaming',
    nameEn: 'Ultra-High-Definition 4K Live Streaming Computer Webcam',
    description: 'Webcam profesional 4K para streaming, videollamadas y creacion de contenido. Sensor de alta sensibilidad, autoenfoque rapido y microfono integrado con cancelacion de ruido. Ideal para creadores de contenido y profesionales remotos.',
    shortDescription: 'Webcam 4K profesional para streaming',
    price: 89.99,
    costPrice: 39.50,
    originalPrice: 119.99,
    currency: 'EUR',
    cjSku: 'CJYD3537210',
    cjPid: '2610300358271602700',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/10/30/07/af4527da-6a85-44ae-ad19-67bd59362a0a.jpg',
      'https://cf.cjdropshipping.com/quick/product/7bf7d77b-ad3f-445b-8627-b4df5f27224a.jpg',
      'https://oss-cf.cjdropshipping.com/product/2026/10/30/03/569efa16-a5cd-428b-8129-1e4dec018418.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/10/30/03/2fd0195e-0a4b-46c3-8aba-8b00ab87a115.jpeg'
    ],
    category: 'video',
    features: [
      'Resolucion 4K Ultra HD (3840x2160)',
      'Autoenfoque rapido y preciso',
      'Microfono con cancelacion de ruido',
      'Compatible con OBS, Zoom, Teams',
      'Clip universal para monitor'
    ],
    specs: [
      { label: 'Resolucion', value: '4K Ultra HD' },
      { label: 'FPS', value: '30fps en 4K, 60fps en 1080p' },
      { label: 'Microfono', value: 'Integrado con cancelacion ruido' },
      { label: 'Conexion', value: 'USB 3.0' },
      { label: 'Peso', value: '470g' }
    ],
    weight: 470,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'bestseller',
    rating: 4.9,
    reviewCount: 189
  },
  {
    id: 'webcam-1080p-autofocus',
    slug: 'webcam-1080p-full-hd-autofocus',
    name: 'Webcam 1080P Full HD Autofocus',
    nameEn: 'Webcam Full HD 1080P Web Camera Auto Focus 2 Million Pixel Built-in Microphone',
    description: 'Webcam Full HD 1080P con autoenfoque y microfono integrado. Perfecta para videollamadas profesionales, clases online y reuniones. Plug & play sin necesidad de drivers.',
    shortDescription: 'Webcam 1080P con autofocus y microfono',
    price: 54.99,
    costPrice: 23.00,
    currency: 'EUR',
    cjSku: 'CJBX3207913',
    cjPid: '2104786770867523585',
    images: [
      'https://cf.cjdropshipping.com/9e24ad78-2660-4aca-8711-355bf7f804c7.jpg',
      'https://cf.cjdropshipping.com/82775b5f-27d0-4aae-9ff7-179e9ddfc3dd.jpg',
      'https://cf.cjdropshipping.com/f5cd7d1b-6dd1-45cb-bf35-05b52c98ca0d.jpg',
      'https://cf.cjdropshipping.com/78593331-ef02-4c70-8a6b-a543badd0760.jpg'
    ],
    category: 'video',
    features: [
      'Full HD 1080P a 30fps',
      'Autoenfoque automatico',
      'Microfono integrado',
      'Plug & Play USB',
      'Clip ajustable universal'
    ],
    specs: [
      { label: 'Resolucion', value: '1080P Full HD' },
      { label: 'Pixeles', value: '2 Megapixeles' },
      { label: 'Enfoque', value: 'Autofocus' },
      { label: 'Conexion', value: 'USB 2.0' },
      { label: 'Peso', value: '100g' }
    ],
    weight: 100,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.7,
    reviewCount: 156
  },
  {
    id: 'webcam-usb-4k-economica',
    slug: 'webcam-usb-4k-plug-play',
    name: 'Webcam USB 4K Plug & Play',
    nameEn: 'Computer Webcam USB Plug-and-play HD 4K Network Camera',
    description: 'Webcam 4K economica y funcional. Conexion USB plug & play sin drivers. Ideal para videollamadas diarias y trabajo remoto. Excelente relacion calidad-precio.',
    shortDescription: 'Webcam 4K economica plug & play',
    price: 29.99,
    costPrice: 8.50,
    currency: 'EUR',
    cjSku: 'CJYD3098731',
    cjPid: '2608260917411614200',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/08/26/09/ac0285b3-4127-4d8b-b54b-db072fc2fc90_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/08/26/09/c8bcc855-d2cc-4c88-aee7-17e4973ccc44_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/08/26/09/629a53f7-ec97-4d09-adda-e751bdcc8170_trans.jpeg',
      'https://cf.cjdropshipping.com/quick/product/7e2dea68-70c7-40cd-8a17-3370913182fe.jpg'
    ],
    category: 'video',
    features: [
      'Resolucion HD 4K',
      'USB Plug & Play',
      'Sin drivers necesarios',
      'Compatible todos los sistemas',
      'Diseno compacto'
    ],
    specs: [
      { label: 'Resolucion', value: 'HD 4K' },
      { label: 'Conexion', value: 'USB' },
      { label: 'Instalacion', value: 'Plug & Play' },
      { label: 'Peso', value: '140g' }
    ],
    weight: 140,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'oferta',
    rating: 4.5,
    reviewCount: 98
  },

  // ============================================
  // AUDIO - Auriculares
  // ============================================
  {
    id: 'auriculares-gaming-bluetooth-pro',
    slug: 'auriculares-gaming-bluetooth-profesional',
    name: 'Auriculares Gaming Bluetooth Pro',
    nameEn: 'Bluetooth Headset Over-ear Wired For Esports Gaming',
    description: 'Auriculares gaming profesionales con conexion dual Bluetooth/cable. Sonido envolvente 7.1, microfono con cancelacion de ruido y almohadillas de memoria. Perfectos para gaming competitivo y largas sesiones de trabajo.',
    shortDescription: 'Auriculares gaming con sonido 7.1 surround',
    price: 79.99,
    costPrice: 33.68,
    currency: 'EUR',
    cjSku: 'CJYD3782129',
    cjPid: '2612051403481620700',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/14/bd494dd0-a9a4-408d-80c9-fc34546fdc50_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/14/8bef47c2-3cc1-43ba-8fa4-948f9d3e6deb_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/14/fc12b9ec-0fe5-4169-8cec-085d9db4038f_trans.jpeg',
      'https://cf.cjdropshipping.com/quick/product/95f85b47-2749-47ed-ba77-a23ab5d517c1.jpg'
    ],
    category: 'audio',
    features: [
      'Sonido envolvente 7.1',
      'Conexion dual: Bluetooth + Cable',
      'Microfono con cancelacion de ruido',
      'Almohadillas de espuma memoria',
      'Iluminacion RGB'
    ],
    specs: [
      { label: 'Tipo', value: 'Over-ear circumaural' },
      { label: 'Conectividad', value: 'Bluetooth 5.0 + Cable 3.5mm' },
      { label: 'Respuesta', value: '20Hz - 20kHz' },
      { label: 'Bateria', value: '30 horas' },
      { label: 'Peso', value: '350g' }
    ],
    weight: 350,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.8,
    reviewCount: 167
  },
  {
    id: 'auriculares-wireless-gaming',
    slug: 'auriculares-inalambricos-gaming',
    name: 'Auriculares Inalambricos Gaming',
    nameEn: 'Gaming Headset Over-ear Wireless Bluetooth',
    description: 'Auriculares gaming completamente inalambricos con baja latencia. Bateria de larga duracion, comodos para sesiones extensas. Ideales para gaming, musica y trabajo.',
    shortDescription: 'Auriculares gaming inalambricos',
    price: 59.99,
    costPrice: 22.40,
    currency: 'EUR',
    cjSku: 'CJYD3781907',
    cjPid: '2612051126511667200',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/06/03/cf9df824-11ca-47ed-89d8-30ed47e58941_fine.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/11/0b3539fc-a35b-4899-8496-044a4f400d85_fine.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/11/ed1df253-58db-47f6-a446-ac8135058e42_fine.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/11/a035ee49-27bc-4a38-8f57-b557c397eefd_fine.jpeg'
    ],
    category: 'audio',
    features: [
      'Totalmente inalambrico',
      'Baja latencia para gaming',
      'Bateria de larga duracion',
      'Microfono retractil',
      'Almohadillas transpirables'
    ],
    specs: [
      { label: 'Tipo', value: 'Over-ear inalambrico' },
      { label: 'Conectividad', value: 'Bluetooth 5.2' },
      { label: 'Latencia', value: '<40ms modo gaming' },
      { label: 'Bateria', value: '25 horas' },
      { label: 'Peso', value: '425g' }
    ],
    weight: 425,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.7,
    reviewCount: 143
  },
  {
    id: 'auriculares-gaming-basicos',
    slug: 'auriculares-gaming-economicos',
    name: 'Auriculares Gaming Economicos',
    nameEn: 'Single-plug Headset Gaming Headphones For Laptops',
    description: 'Auriculares gaming con excelente relacion calidad-precio. Conexion jack 3.5mm universal, microfono integrado y sonido claro. Perfectos para comenzar en el gaming o uso diario.',
    shortDescription: 'Auriculares gaming con microfono',
    price: 24.99,
    costPrice: 6.77,
    currency: 'EUR',
    cjSku: 'CJSJ3782131',
    cjPid: '2612051407101672300',
    images: [
      'https://cf.cjdropshipping.com/quick/product/41f1cb2c-8d98-453b-be24-62f3b798112d.jpg',
      'https://cf.cjdropshipping.com/quick/product/6b205ff3-6970-4d72-9f51-9493fce7f3e4.jpg',
      'https://cf.cjdropshipping.com/quick/product/5a92060f-65b8-4e89-96b5-20519d1a2551.jpg',
      'https://cf.cjdropshipping.com/quick/product/7c72b0a2-4de6-4473-8aaf-4b02f673d8b2.jpg'
    ],
    category: 'audio',
    features: [
      'Conexion jack 3.5mm universal',
      'Microfono integrado',
      'Diadema ajustable',
      'Compatible PC/Mac/Consolas',
      'Ligeros y comodos'
    ],
    specs: [
      { label: 'Tipo', value: 'Over-ear con cable' },
      { label: 'Conexion', value: 'Jack 3.5mm' },
      { label: 'Microfono', value: 'Integrado omnidireccional' },
      { label: 'Cable', value: '1.5m' },
      { label: 'Peso', value: '399g' }
    ],
    weight: 399,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.5,
    reviewCount: 89
  },
  {
    id: 'altavoz-bluetooth-carga-wireless',
    slug: 'altavoz-bluetooth-cargador-inalambrico',
    name: 'Altavoz Bluetooth + Cargador Inalambrico',
    nameEn: 'Wireless Charging Bluetooth Bedside Speaker',
    description: 'Altavoz Bluetooth multifuncional con cargador inalambrico integrado. Perfecto para escritorio o mesita de noche. Sonido potente, reloj LED y base de carga Qi para tu smartphone.',
    shortDescription: 'Altavoz Bluetooth con carga inalambrica',
    price: 59.99,
    costPrice: 22.40,
    currency: 'EUR',
    cjSku: 'CJYD3774898',
    cjPid: '2612031003371601800',
    images: [
      'https://cf.cjdropshipping.com/quick/product/0e77ba7c-9b0d-45be-ab85-168fcbbc87ca.jpg',
      'https://cf.cjdropshipping.com/quick/product/9f1dbbbf-2cf8-4079-88b3-cba10a2127bb.jpg',
      'https://cf.cjdropshipping.com/quick/product/2a969342-3f64-4e1f-a7a6-15d5f262ecff.jpg',
      'https://cf.cjdropshipping.com/quick/product/46dad031-2837-4bd7-8235-cb4a48177828.jpg'
    ],
    category: 'audio',
    features: [
      'Altavoz Bluetooth 5.0',
      'Cargador inalambrico Qi 15W',
      'Reloj LED integrado',
      'Alarma programable',
      'Conexion AUX adicional'
    ],
    specs: [
      { label: 'Potencia', value: '10W' },
      { label: 'Bluetooth', value: '5.0' },
      { label: 'Carga', value: 'Qi 15W' },
      { label: 'Bateria', value: 'Funciona conectado' },
      { label: 'Peso', value: '1000g' }
    ],
    weight: 1000,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'nuevo',
    rating: 4.6,
    reviewCount: 78
  },
  {
    id: 'soundbar-bluetooth-escritorio',
    slug: 'soundbar-bluetooth-pc-escritorio',
    name: 'Soundbar Bluetooth para Escritorio',
    nameEn: 'Dual Driver Soundbar Bluetooth Speaker - Wired Desktop Computer Audio System With Subwoofer',
    description: 'Barra de sonido compacta para PC y escritorio. Doble driver para sonido estereo potente. Conexion Bluetooth y cable. Perfecta para mejorar el audio de tu setup.',
    shortDescription: 'Soundbar compacta para PC',
    price: 19.99,
    costPrice: 3.50,
    currency: 'EUR',
    cjSku: 'CJYD3774423',
    cjPid: '2612030724571638800',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/07/cd0f0d94-9b05-43cb-bcd2-081c017ade65_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/07/5b45a0f3-cd2b-4738-bcbf-cf130807724d_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/07/d979a099-5a4f-4e97-932d-d732ce413402_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/07/90ff0f05-bbd2-4c34-81d2-f55865ac317e_trans.jpeg'
    ],
    category: 'audio',
    features: [
      'Doble driver estereo',
      'Bluetooth + Cable USB',
      'Alimentacion USB',
      'Diseno compacto',
      'Control de volumen'
    ],
    specs: [
      { label: 'Drivers', value: '2 x 3W' },
      { label: 'Conectividad', value: 'Bluetooth 5.0 + USB' },
      { label: 'Alimentacion', value: 'USB 5V' },
      { label: 'Tamano', value: '35 x 7 x 7 cm' },
      { label: 'Peso', value: '300g' }
    ],
    weight: 300,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'oferta',
    rating: 4.4,
    reviewCount: 112
  },
  {
    id: 'earbuds-touch-screen',
    slug: 'auriculares-inalambricos-pantalla-tactil',
    name: 'Earbuds con Pantalla Tactil',
    nameEn: 'Wireless Bluetooth Earbuds With Color Touch Screen Active Noise Cancelling',
    description: 'Auriculares inalambricos con estuche de carga con pantalla tactil a color. Cancelacion activa de ruido, baja latencia y sonido Hi-Fi. Control total desde el estuche.',
    shortDescription: 'Earbuds con ANC y pantalla tactil',
    price: 49.99,
    costPrice: 20.83,
    currency: 'EUR',
    cjSku: 'CJJT3780683',
    cjPid: '2612050341001610500',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/ff5c992a-4981-404c-be21-eaf5cc8b68d7_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/30791893-e15a-48cc-bc8a-be947ca4e631_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/b3bbaede-2920-4306-aada-2c8e8d7d4901_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/b2937859-b00b-4544-b2a0-65e45596e06b_trans.jpeg'
    ],
    category: 'audio',
    features: [
      'Pantalla tactil a color en estuche',
      'Cancelacion activa de ruido (ANC)',
      'Modo transparencia',
      'Baja latencia para gaming',
      'Resistencia al agua IPX5'
    ],
    specs: [
      { label: 'ANC', value: 'Cancelacion activa -35dB' },
      { label: 'Bluetooth', value: '5.3' },
      { label: 'Bateria', value: '8h + 32h con estuche' },
      { label: 'Latencia', value: '<50ms modo gaming' },
      { label: 'Peso', value: '55g total' }
    ],
    weight: 55,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'popular',
    rating: 4.7,
    reviewCount: 203
  },

  // ============================================
  // CARGA - Power Banks y Cargadores
  // ============================================
  {
    id: 'power-bank-solar-20000',
    slug: 'bateria-externa-solar-20000mah',
    name: 'Bateria Externa Solar 20000mAh',
    nameEn: '20000mAh Solar Power Bank - Waterproof Portable Charger With LED Light',
    description: 'Power bank de alta capacidad con panel solar integrado. Resistente al agua, linterna LED de emergencia y doble puerto USB. Ideal para viajes, camping y emergencias.',
    shortDescription: 'Power bank solar resistente al agua',
    price: 34.99,
    costPrice: 8.50,
    currency: 'EUR',
    cjSku: 'CJYD3780038',
    cjPid: '2612050158241676600',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/09/ed535117-8f5f-4546-b5e1-c542ac41483c.jpg',
      'https://cf.cjdropshipping.com/quick/product/2dc81407-31bb-46a9-b198-731006639db1.jpg',
      'https://cf.cjdropshipping.com/quick/product/99af64eb-20d4-420c-9c92-f5bd0ecdb667.jpg',
      'https://cf.cjdropshipping.com/quick/product/8d430eff-e133-4382-b7df-5213991e3316.jpg'
    ],
    category: 'carga',
    features: [
      'Capacidad 20000mAh',
      'Panel solar integrado',
      'Resistente al agua IP65',
      'Linterna LED emergencia',
      'Doble puerto USB'
    ],
    specs: [
      { label: 'Capacidad', value: '20000mAh' },
      { label: 'Puertos', value: '2x USB-A, 1x USB-C' },
      { label: 'Panel solar', value: '5V/200mA' },
      { label: 'Proteccion', value: 'IP65 agua y polvo' },
      { label: 'Peso', value: '800-1100g' }
    ],
    weight: 950,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'popular',
    rating: 4.6,
    reviewCount: 178
  },
  {
    id: 'cargador-wireless-plegable',
    slug: 'cargador-inalambrico-soporte-plegable',
    name: 'Cargador Inalambrico Plegable',
    nameEn: 'Flat-panel Bracket Multi-functional Wireless Charger',
    description: 'Cargador inalambrico multifuncional con soporte plegable. Funciona como base de carga y soporte para ver contenido. Compatible con todos los smartphones Qi.',
    shortDescription: 'Cargador Qi con soporte plegable',
    price: 34.99,
    costPrice: 10.42,
    currency: 'EUR',
    cjSku: 'CJSJ3773495',
    cjPid: '2612030312111650900',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/03/7bf92ba4-b488-4722-8358-9e49dcba04a3.jpg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/03/41e186f6-8ba3-4c2f-bff1-45f9e29c156e.jpg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/03/088d55e6-42d1-4943-a271-4e39383aa7e1.jpg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/03/03/352a230d-7ada-4262-b2cc-bf9ac287fb44.jpg'
    ],
    category: 'carga',
    features: [
      'Carga inalambrica Qi 15W',
      'Soporte plegable ajustable',
      'Compatible iPhone y Android',
      'Diseno ultrafino',
      'LED indicador de carga'
    ],
    specs: [
      { label: 'Potencia', value: '15W max' },
      { label: 'Compatibilidad', value: 'Qi universal' },
      { label: 'Entrada', value: 'USB-C' },
      { label: 'Angulos', value: 'Multiple posiciones' },
      { label: 'Peso', value: '65g' }
    ],
    weight: 65,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.5,
    reviewCount: 94
  },
  {
    id: 'cable-carga-rapida',
    slug: 'cable-usb-carga-rapida-universal',
    name: 'Cable USB Carga Rapida',
    nameEn: 'Data Cable Fast Charging For Phones',
    description: 'Cable de carga rapida y transferencia de datos de alta velocidad. Compatible con carga rapida de todas las marcas. Fabricacion resistente con malla de nylon.',
    shortDescription: 'Cable carga rapida reforzado',
    price: 12.99,
    costPrice: 3.60,
    currency: 'EUR',
    cjSku: 'CJYD3782056',
    cjPid: '2612051301031603700',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/5568d358-8254-40d3-a41e-f32adc6f6e78_water_fine.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/32d1c748-d18c-4b1a-9804-8d41dcab29a2_water_fine.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/b3076b4f-36ac-46be-8f8c-ff163279b095_water_fine.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/12/c99baf46-a740-42f2-bab2-3693800448c7_water_fine.jpeg'
    ],
    category: 'carga',
    features: [
      'Carga rapida hasta 100W',
      'Transferencia datos alta velocidad',
      'Malla de nylon resistente',
      'Conectores reforzados',
      'Longitud 1.5m'
    ],
    specs: [
      { label: 'Potencia', value: 'Hasta 100W' },
      { label: 'Datos', value: 'USB 3.0 - 5Gbps' },
      { label: 'Longitud', value: '1.5m' },
      { label: 'Material', value: 'Nylon trenzado' },
      { label: 'Peso', value: '40-70g' }
    ],
    weight: 55,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.6,
    reviewCount: 234
  },

  // ============================================
  // ESCRITORIO - Organizacion y Accesorios
  // ============================================
  {
    id: 'reloj-smart-escritorio',
    slug: 'reloj-digital-smart-led-escritorio',
    name: 'Reloj Digital Smart LED',
    nameEn: 'Multifunctional Smart Electronic Clock',
    description: 'Reloj digital multifuncional con pantalla LED grande. Muestra hora, temperatura, humedad y fecha. Alarma programable con snooze. Perfecto para escritorio u oficina.',
    shortDescription: 'Reloj LED multifuncion para escritorio',
    price: 29.99,
    costPrice: 9.00,
    currency: 'EUR',
    cjSku: 'CJYD3781339',
    cjPid: '2612050724271645200',
    images: [
      'https://cf.cjdropshipping.com/quick/product/76272d40-3afe-4806-ad90-654f1a961494.jpg',
      'https://cf.cjdropshipping.com/quick/product/1fb0ca2e-38ec-43d2-aedd-8eda78859b8a.jpg',
      'https://cf.cjdropshipping.com/quick/product/654b5b2c-02e0-401d-8da9-0c10ec922b57.jpg',
      'https://cf.cjdropshipping.com/quick/product/f4ae8b2e-018a-486e-9f4b-b03cabf7e5e5.jpg'
    ],
    category: 'escritorio',
    features: [
      'Pantalla LED grande',
      'Muestra hora, fecha, temperatura, humedad',
      'Alarma con snooze',
      'Brillo ajustable',
      'Alimentacion USB o pilas'
    ],
    specs: [
      { label: 'Pantalla', value: 'LED digitos grandes' },
      { label: 'Funciones', value: 'Hora, alarma, temp, humedad' },
      { label: 'Alimentacion', value: 'USB 5V o 3xAAA' },
      { label: 'Material', value: 'Madera + Plastico' },
      { label: 'Peso', value: '285g' }
    ],
    weight: 285,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.5,
    reviewCount: 112
  },
  {
    id: 'reloj-escritorio-led-grande',
    slug: 'reloj-digital-pantalla-grande-led',
    name: 'Reloj Digital Pantalla Grande',
    nameEn: 'Large-screen Digital Electronic Desk Clock',
    description: 'Reloj electronico con pantalla extra grande para facil lectura. Display LED de alta visibilidad, perfecto para oficina o escritorio. Funciones de alarma y calendario.',
    shortDescription: 'Reloj digital pantalla XL',
    price: 24.99,
    costPrice: 6.60,
    currency: 'EUR',
    cjSku: 'CJYD3780303',
    cjPid: '2612050235281634600',
    images: [
      'https://cf.cjdropshipping.com/quick/product/dd0fff4b-743e-42b5-8515-ae1ca3e75311.jpg',
      'https://cf.cjdropshipping.com/quick/product/42b697bd-592f-4909-9cbc-37eb5c4895a9.jpg',
      'https://cf.cjdropshipping.com/quick/product/cc1c4409-3fde-4e03-9135-6f281364df56.jpg',
      'https://cf.cjdropshipping.com/quick/product/46ea1a49-694e-45f9-b457-3a536800b23c.jpg'
    ],
    category: 'escritorio',
    features: [
      'Pantalla LED extra grande',
      'Alta visibilidad',
      'Alarma y calendario',
      'Brillo automatico',
      'Diseno minimalista'
    ],
    specs: [
      { label: 'Pantalla', value: 'LED XL' },
      { label: 'Display', value: 'Hora + Fecha' },
      { label: 'Alimentacion', value: 'USB o pilas' },
      { label: 'Peso', value: '209g' }
    ],
    weight: 209,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.4,
    reviewCount: 87
  },
  {
    id: 'organizador-escritorio-bolsa',
    slug: 'organizador-papeleria-notebook',
    name: 'Organizador de Escritorio',
    nameEn: 'Large-capacity Notebook And Stationery Organizer Bag',
    description: 'Bolsa organizadora de gran capacidad para notebooks, tablets y material de oficina. Multiples compartimentos para mantener todo ordenado. Perfecta para trabajo remoto o viajes.',
    shortDescription: 'Organizador multicompartimento',
    price: 14.99,
    costPrice: 2.17,
    currency: 'EUR',
    cjSku: 'CJYD3782115',
    cjPid: '2612051341181678000',
    images: [
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/13/52d000f4-0d56-4e25-ac26-1fde3aae4f3e_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/13/2085b84f-51af-476d-ab86-423072b195ab_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/13/34bbd705-990b-440b-a768-4ba4febfa573_trans.jpeg',
      'https://oss-cf.cjdropshipping.com/product/2026/12/05/13/360f1bf4-3be9-4ec2-8953-07c46204f0c8_trans.jpeg'
    ],
    category: 'almacenamiento',
    features: [
      'Gran capacidad',
      'Multiples compartimentos',
      'Bolsillos con cremallera',
      'Material resistente',
      'Portatil y ligero'
    ],
    specs: [
      { label: 'Material', value: 'Nylon resistente' },
      { label: 'Compartimentos', value: '8+ bolsillos' },
      { label: 'Capacidad', value: 'Tablets hasta 11"' },
      { label: 'Peso', value: '186g' }
    ],
    weight: 186,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'oferta',
    rating: 4.3,
    reviewCount: 65
  },

  // ============================================
  // ACCESORIOS - Soportes y Tripodes
  // ============================================
  {
    id: 'soporte-microfono-escritorio',
    slug: 'soporte-microfono-brazo-articulado',
    name: 'Soporte Microfono Escritorio',
    nameEn: 'Desktop Table Desk Mic Microphone Stand W Clip Holder Mount Clamp Round Base',
    description: 'Soporte de escritorio profesional para microfono. Base con clip para fijar al escritorio, brazo ajustable y compatible con la mayoria de microfonos. Ideal para streaming y podcasting.',
    shortDescription: 'Soporte de microfono con clip',
    price: 29.99,
    costPrice: 10.00,
    currency: 'EUR',
    cjSku: 'CJMK3780094',
    cjPid: '2129034866947723266',
    images: [
      'https://cf.cjdropshipping.com/44b75d5c-6f3b-4dde-927c-fd1764ff3136.jpg',
      'https://cf.cjdropshipping.com/ab9d851d-8f7f-4a5c-addb-375e5c2b8572.jpg',
      'https://cf.cjdropshipping.com/9a45b9d9-74fa-4f14-98df-17401ba3a00f.jpg',
      'https://cf.cjdropshipping.com/a7e75246-a759-416d-9992-9af8a4491d4e.jpg'
    ],
    category: 'accesorios',
    features: [
      'Base con clip para escritorio',
      'Brazo totalmente ajustable',
      'Compatible microfonos estandar',
      'Construccion metalica',
      'Facil instalacion'
    ],
    specs: [
      { label: 'Material', value: 'Metal + Plastico' },
      { label: 'Altura', value: 'Ajustable hasta 40cm' },
      { label: 'Clip', value: 'Hasta 5cm grosor' },
      { label: 'Compatibilidad', value: 'Universal' },
      { label: 'Peso', value: '395g' }
    ],
    weight: 395,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.6,
    reviewCount: 134
  },
  {
    id: 'tripode-smartphone-magsafe',
    slug: 'tripode-movil-magsafe-plegable',
    name: 'Tripode Smartphone MagSafe',
    nameEn: 'Smartphone Tripod MagSafe Compatible, Double Sided Magnetic, Aluminum',
    description: 'Tripode ultracompacto compatible con MagSafe. Magnetico de doble cara, aluminio premium y plegable. Perfecto para fotos, videollamadas y creacion de contenido.',
    shortDescription: 'Mini tripode magnetico MagSafe',
    price: 19.99,
    costPrice: 5.99,
    currency: 'EUR',
    cjSku: 'CJSJ3768509',
    cjPid: '2127694920062681089',
    images: [
      'https://cf.cjdropshipping.com/e7c9dc59-9410-45af-ab0d-506cb84e5736.jpg',
      'https://cf.cjdropshipping.com/664c3428-e730-458d-a7d6-e18904118c50.jpg',
      'https://cf.cjdropshipping.com/958c0381-a1c2-4a03-aad9-cda3bee3882f.jpg',
      'https://cf.cjdropshipping.com/26574c20-10f2-4986-9bbb-bd4ba07c1bea.jpg'
    ],
    category: 'accesorios',
    features: [
      'Compatible MagSafe',
      'Magnetico doble cara',
      'Aluminio ultraligero',
      'Plegable y portatil',
      'Angulo ajustable'
    ],
    specs: [
      { label: 'Material', value: 'Aluminio' },
      { label: 'Compatibilidad', value: 'MagSafe / iPhone / Android' },
      { label: 'Plegado', value: 'Ultra compacto' },
      { label: 'Peso', value: '90g' }
    ],
    weight: 90,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    rating: 4.7,
    reviewCount: 156
  },

  // ============================================
  // WEARABLES
  // ============================================
  {
    id: 'smartwatch-ninos-4g',
    slug: 'smartwatch-infantil-4g-gps',
    name: 'Smartwatch Infantil 4G GPS',
    nameEn: '4G All-network Compatible Smart Children\'s Smartwatch',
    description: 'Smartwatch para ninos con conectividad 4G, GPS y videollamadas. Control parental completo, zona segura y boton SOS. Perfecto para mantener a los ninos conectados y seguros.',
    shortDescription: 'Reloj inteligente infantil con GPS',
    price: 69.99,
    costPrice: 25.69,
    currency: 'EUR',
    cjSku: 'CJJX3780974',
    cjPid: '2612050519221637000',
    images: [
      'https://cf.cjdropshipping.com/quick/product/aff071dc-4372-4d36-849b-225dbda60763.jpg',
      'https://cf.cjdropshipping.com/quick/product/31c0304d-6b25-4b72-80bd-41af20566d4d.jpg',
      'https://cf.cjdropshipping.com/quick/product/6c6f45ec-a843-44c4-9766-9fe6a5e22407.jpg',
      'https://cf.cjdropshipping.com/quick/product/9c16f603-749c-4f94-9a58-4808bf3e56c6.jpg'
    ],
    category: 'wearables',
    features: [
      'Conectividad 4G',
      'GPS + LBS localizacion',
      'Videollamadas',
      'Boton SOS emergencia',
      'Control parental app'
    ],
    specs: [
      { label: 'Conectividad', value: '4G LTE' },
      { label: 'GPS', value: 'GPS + LBS + WiFi' },
      { label: 'Pantalla', value: '1.4" tactil' },
      { label: 'Bateria', value: '680mAh' },
      { label: 'Peso', value: '175g' }
    ],
    weight: 175,
    shippingDays: '7-15 dias',
    stock: 'in_stock',
    badge: 'nuevo',
    rating: 4.6,
    reviewCount: 89
  }
];

// Funciones auxiliares
export const getPhysicalProductBySlug = (slug: string): PhysicalProduct | undefined => {
  return physicalProducts.find(product => product.slug === slug);
};

export const getPhysicalProductById = (id: string): PhysicalProduct | undefined => {
  return physicalProducts.find(product => product.id === id);
};

export const getPhysicalProductsByCategory = (category: string): PhysicalProduct[] => {
  return physicalProducts.filter(product => product.category === category);
};

export const getFeaturedPhysicalProducts = (): PhysicalProduct[] => {
  return physicalProducts.filter(product =>
    product.badge === 'bestseller' || product.badge === 'popular'
  );
};
