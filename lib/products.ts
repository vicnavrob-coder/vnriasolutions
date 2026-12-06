import { Product } from '@/types/product';

export const products: Product[] = [
  // ============================================
  // PRODUCTOS EXISTENTES (migrados)
  // ============================================
  {
    id: 'prompts-50-basicos',
    slug: '50-prompts-chatgpt-basicos',
    name: '50 Prompts ChatGPT Basicos',
    description: 'Pack inicial con 50 prompts optimizados para marketing, ventas y productividad. Perfectos para empezar a dominar ChatGPT y obtener resultados profesionales desde el primer dia.',
    shortDescription: 'Tu primer paso para dominar ChatGPT',
    price: 19,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/9B6bJ12ea2kWglUeTU5wI02',
    sector: 'negocios',
    category: 'prompts',
    features: [
      '50 prompts profesionales probados',
      'Categorias: Marketing, Ventas, Productividad',
      'Formato copy-paste listo para usar',
      'Actualizaciones gratuitas de por vida',
    ],
    includes: ['PDF descargable', 'Ejemplos de uso reales', 'Guia de personalizacion'],
    badge: 'popular',
    rating: 4.8,
    reviewCount: 127,
    createdAt: '2024-01-01',
    updatedAt: '2024-11-30',
    seo: {
      title: '50 Prompts ChatGPT Profesionales | VNR IA Solutions',
      description: 'Pack de 50 prompts optimizados para ChatGPT. Marketing, ventas y productividad profesional.',
      keywords: ['prompts chatgpt', 'prompts profesionales', 'chatgpt marketing', 'chatgpt ventas'],
    }
  },
  {
    id: 'prompts-150-premium',
    slug: '150-prompts-premium',
    name: 'Bundle Premium 150 Prompts',
    description: '150 prompts profesionales organizados en 10 categorias para dominar ChatGPT y Claude. La coleccion mas completa del mercado con actualizaciones de por vida.',
    shortDescription: 'La coleccion mas completa de prompts',
    price: 47,
    originalPrice: 97,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/aFaaEXdWS3p07Po3bc5wI03',
    sector: 'negocios',
    category: 'prompts',
    features: [
      '150 prompts premium especializados',
      '10 categorias: Marketing, Ventas, Copywriting, SEO...',
      'Actualizaciones de por vida incluidas',
      'Soporte prioritario por email',
    ],
    includes: ['PDF completo 150+ paginas', 'Guia de uso avanzado', 'Bonus: 20 prompts extra', 'Acceso a comunidad'],
    badge: 'bestseller',
    rating: 4.9,
    reviewCount: 203,
    createdAt: '2024-01-01',
    updatedAt: '2024-11-30',
    seo: {
      title: 'Bundle Premium 150 Prompts | VNR IA Solutions',
      description: '150 prompts profesionales para ChatGPT y Claude. La coleccion mas completa del mercado.',
      keywords: ['prompts premium', 'bundle prompts', 'chatgpt profesional', 'prompts marketing'],
    }
  },
  {
    id: 'mini-curso-chatgpt',
    slug: 'mini-curso-chatgpt-7-dias',
    name: 'Mini-Curso ChatGPT 7 Dias',
    description: 'Domina ChatGPT en una semana con lecciones diarias estructuradas. Desde lo basico hasta tecnicas avanzadas con ejercicios practicos.',
    shortDescription: 'De principiante a experto en 7 dias',
    price: 97,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/14A4gz7yu0cO8Ts8vw5wI04',
    sector: 'profesionales-ia',
    category: 'cursos',
    features: [
      '7 lecciones en video HD',
      'Ejercicios practicos diarios',
      'Acceso de por vida al contenido',
      'Certificado de finalizacion',
    ],
    includes: ['Videos HD descargables', 'Material complementario PDF', 'Acceso a comunidad privada', 'Soporte directo'],
    badge: 'nuevo',
    rating: 4.9,
    reviewCount: 89,
    createdAt: '2024-06-01',
    updatedAt: '2024-11-30',
    seo: {
      title: 'Mini-Curso ChatGPT 7 Dias | VNR IA Solutions',
      description: 'Aprende ChatGPT en 7 dias con nuestro curso estructurado. De principiante a experto.',
      keywords: ['curso chatgpt', 'aprender chatgpt', 'tutorial chatgpt', 'formacion ia'],
    }
  },
  {
    id: 'mega-bundle',
    slug: 'mega-bundle-todo-incluido',
    name: 'MEGA BUNDLE: Todo Incluido',
    description: 'Mini-Curso + 150 Prompts Premium + Bonuses exclusivos. Todo lo que necesitas para dominar la IA en un solo pack con 40% de descuento.',
    shortDescription: 'El pack completo para dominar ChatGPT',
    price: 147,
    originalPrice: 244,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/9B6cN5g503p0glU1345wI05',
    sector: 'profesionales-ia',
    category: 'cursos',
    features: [
      'Mini-Curso 7 Dias completo',
      '150 Prompts Premium incluidos',
      '5 Bonuses exclusivos valorados en 100€',
      'Actualizaciones de por vida',
      'Soporte VIP prioritario',
    ],
    includes: ['Todo el contenido premium', '5 bonuses exclusivos', 'Acceso anticipado a nuevos productos', 'Comunidad VIP', 'Sesion de Q&A mensual'],
    badge: 'oferta',
    rating: 5.0,
    reviewCount: 54,
    createdAt: '2024-10-01',
    updatedAt: '2024-11-30',
    seo: {
      title: 'MEGA BUNDLE Todo Incluido | VNR IA Solutions',
      description: 'Pack completo: Curso + 150 Prompts + Bonuses. Ahorra 97€ con este bundle.',
      keywords: ['mega bundle', 'pack completo chatgpt', 'curso prompts', 'oferta ia'],
    }
  },

  // ============================================
  // PROFESORES Y EDUCADORES
  // ============================================
  {
    id: 'prompts-profesores-50',
    slug: '50-prompts-profesores',
    name: '50 Prompts para Profesores',
    description: 'Prompts especializados para crear material educativo, evaluar estudiantes, planificar clases y dar feedback personalizado con IA.',
    shortDescription: 'IA al servicio de la educacion',
    price: 29,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/bJefZhcSO3p02v4dPQ5wI06',
    sector: 'profesores',
    category: 'prompts',
    features: [
      '50 prompts educativos especializados',
      'Creacion automatica de examenes',
      'Planificacion de clases con IA',
      'Feedback personalizado para alumnos',
    ],
    includes: ['PDF con ejemplos reales', 'Guia de adaptacion por nivel', 'Plantillas editables'],
    badge: 'nuevo',
    rating: 4.8,
    reviewCount: 45,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '50 Prompts para Profesores | VNR IA Solutions',
      description: 'Prompts de IA disenados para educadores. Crea material y evalua mejor con ChatGPT.',
      keywords: ['prompts profesores', 'ia educacion', 'chatgpt profesores', 'prompts educativos'],
    }
  },
  {
    id: 'guia-ia-aula',
    slug: 'guia-ia-aula',
    name: 'Guia: IA en el Aula',
    description: 'Ebook completo sobre como integrar la inteligencia artificial en tu practica docente de forma etica y efectiva.',
    shortDescription: 'Transforma tu ensenanza con IA',
    price: 19,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/3cI6oHf0W9No8Ts7rs5wI07',
    sector: 'profesores',
    category: 'ebooks',
    features: [
      'Guia de 80+ paginas',
      'Casos practicos por asignatura',
      'Consideraciones eticas',
      'Recursos adicionales',
    ],
    includes: ['Ebook PDF', 'Checklist de implementacion', 'Lista de herramientas recomendadas'],
    rating: 4.7,
    reviewCount: 32,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Guia IA en el Aula | VNR IA Solutions',
      description: 'Como integrar la IA en tu practica docente. Guia completa para profesores.',
      keywords: ['ia educacion', 'chatgpt aula', 'profesores ia', 'inteligencia artificial educacion'],
    }
  },

  // ============================================
  // NINOS E INFANTIL
  // ============================================
  {
    id: 'prompts-ninos-cuentos',
    slug: 'prompts-cuentos-infantiles',
    name: 'Prompts para Cuentos Infantiles',
    description: 'Crea cuentos personalizados para ninos con IA. Historias educativas, aventuras magicas y moralejas adaptadas por edad.',
    shortDescription: 'Cuentos magicos con IA',
    price: 15,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/3cI14n3ie2kW3z8bHI5wI08',
    sector: 'ninos',
    category: 'prompts',
    features: [
      '30 prompts para cuentos',
      'Adaptados por edad (3-12 anos)',
      'Incluye valores y moralejas',
      'Personalizables con nombre del nino',
    ],
    includes: ['PDF con prompts', 'Guia para padres', '10 cuentos de ejemplo'],
    rating: 4.9,
    reviewCount: 78,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Prompts Cuentos Infantiles | VNR IA Solutions',
      description: 'Crea cuentos personalizados para ninos con ChatGPT. Historias magicas educativas.',
      keywords: ['cuentos ia', 'chatgpt ninos', 'historias personalizadas', 'cuentos infantiles'],
    }
  },
  {
    id: 'actividades-educativas-ia',
    slug: 'actividades-educativas-ia',
    name: 'Pack Actividades Educativas',
    description: 'Plantillas y prompts para crear actividades educativas interactivas para ninos. Matematicas, lengua, ciencias y mas.',
    shortDescription: 'Aprende jugando con IA',
    price: 25,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/bJebJ1062f7I5HgeTU5wI09',
    sector: 'ninos',
    category: 'plantillas',
    features: [
      '50+ plantillas de actividades',
      'Todas las asignaturas principales',
      'Adaptadas por nivel (infantil, primaria)',
      'Imprimibles y digitales',
    ],
    includes: ['Plantillas editables', 'Prompts generadores', 'Guia de uso'],
    rating: 4.8,
    reviewCount: 56,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Actividades Educativas con IA | VNR IA Solutions',
      description: 'Plantillas y actividades educativas para ninos creadas con IA. Aprendizaje divertido.',
      keywords: ['actividades ninos', 'educacion ia', 'plantillas educativas', 'aprendizaje infantil'],
    }
  },

  // ============================================
  // CREATIVOS Y DISENADORES
  // ============================================
  {
    id: 'prompts-midjourney-100',
    slug: '100-prompts-midjourney',
    name: '100 Prompts para Midjourney',
    description: 'Coleccion de prompts optimizados para Midjourney. Estilos artisticos, composiciones, iluminacion y mas para crear imagenes impresionantes.',
    shortDescription: 'Domina la generacion de imagenes',
    price: 35,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/fZu5kD7yu6Bc7PobHI5wI0a',
    sector: 'creativos',
    category: 'prompts',
    features: [
      '100 prompts para Midjourney',
      'Organizados por estilo artistico',
      'Incluye parametros optimizados',
      'Compatible con v5 y v6',
    ],
    includes: ['PDF completo', 'Galeria de ejemplos', 'Cheatsheet de parametros'],
    badge: 'popular',
    rating: 4.9,
    reviewCount: 112,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '100 Prompts Midjourney | VNR IA Solutions',
      description: 'Prompts optimizados para Midjourney. Crea imagenes impresionantes con IA.',
      keywords: ['prompts midjourney', 'midjourney espanol', 'ia imagenes', 'arte ia'],
    }
  },
  {
    id: 'curso-diseno-ia',
    slug: 'curso-diseno-con-ia',
    name: 'Curso: Diseno con IA',
    description: 'Aprende a integrar herramientas de IA en tu flujo de trabajo de diseno. Midjourney, DALL-E, Adobe Firefly y mas.',
    shortDescription: 'Revoluciona tu proceso creativo',
    price: 79,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/6oU7sL3iebVwfhQ9zA5wI0b',
    sector: 'creativos',
    category: 'cursos',
    features: [
      '12 modulos en video',
      'Proyectos practicos',
      'Certificado incluido',
      'Acceso de por vida',
    ],
    includes: ['Videos HD', 'Recursos descargables', 'Comunidad de disenadores', 'Actualizaciones'],
    rating: 4.8,
    reviewCount: 34,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Curso Diseno con IA | VNR IA Solutions',
      description: 'Aprende a usar Midjourney, DALL-E y mas en tu flujo de diseno.',
      keywords: ['curso diseno ia', 'midjourney curso', 'dalle tutorial', 'diseno inteligencia artificial'],
    }
  },

  // ============================================
  // ESTUDIANTES Y UNIVERSITARIOS
  // ============================================
  {
    id: 'prompts-estudiantes-50',
    slug: '50-prompts-estudiantes',
    name: '50 Prompts para Estudiantes',
    description: 'Prompts para mejorar tu estudio: resumenes, esquemas, preparacion de examenes, investigacion y redaccion academica.',
    shortDescription: 'Estudia mas inteligente',
    price: 15,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/cNi00j1a68Jk6Lk6no5wI0c',
    sector: 'estudiantes',
    category: 'prompts',
    features: [
      '50 prompts academicos',
      'Tecnicas de estudio con IA',
      'Preparacion de examenes',
      'Redaccion de trabajos',
    ],
    includes: ['PDF con prompts', 'Guia de estudio', 'Plantillas de resumen'],
    rating: 4.8,
    reviewCount: 89,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '50 Prompts para Estudiantes | VNR IA Solutions',
      description: 'Prompts de ChatGPT para estudiantes. Mejora tu estudio y rendimiento academico.',
      keywords: ['prompts estudiantes', 'chatgpt universidad', 'estudiar con ia', 'prompts academicos'],
    }
  },
  {
    id: 'guia-tfg-ia',
    slug: 'guia-tfg-tfm-con-ia',
    name: 'Guia: TFG/TFM con IA',
    description: 'Como usar la IA de forma etica para tu trabajo de fin de grado o master. Investigacion, redaccion y revision.',
    shortDescription: 'Completa tu TFG/TFM con exito',
    price: 25,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/fZuaEXbOK4t4fhQaDE5wI0d',
    sector: 'estudiantes',
    category: 'ebooks',
    features: [
      'Guia completa 60+ paginas',
      'Uso etico de IA academica',
      'Plantillas de estructura',
      'Checklist de revision',
    ],
    includes: ['Ebook PDF', 'Prompts especializados', 'Plantilla de TFG', 'Lista de herramientas'],
    rating: 4.9,
    reviewCount: 67,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Guia TFG TFM con IA | VNR IA Solutions',
      description: 'Como usar ChatGPT para tu TFG o TFM de forma etica. Guia completa.',
      keywords: ['tfg ia', 'tfm chatgpt', 'trabajo fin grado', 'ia universidad'],
    }
  },

  // ============================================
  // SALUD Y BIENESTAR
  // ============================================
  {
    id: 'prompts-salud-mental',
    slug: 'prompts-bienestar-mental',
    name: 'Prompts para Bienestar Mental',
    description: 'Prompts de IA para journaling, reflexion, gestion del estres y desarrollo personal. Complemento a terapia profesional.',
    shortDescription: 'Cuida tu mente con IA',
    price: 19,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/eVq28rbOKf7I5HgaDE5wI0e',
    sector: 'salud',
    category: 'prompts',
    features: [
      '40 prompts de bienestar',
      'Journaling guiado',
      'Tecnicas de relajacion',
      'Reflexion y autoconocimiento',
    ],
    includes: ['PDF con prompts', 'Plantilla de diario', 'Guia de uso responsable'],
    rating: 4.7,
    reviewCount: 43,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Prompts Bienestar Mental | VNR IA Solutions',
      description: 'Prompts de IA para journaling y bienestar mental. Complemento a terapia.',
      keywords: ['bienestar mental ia', 'journaling chatgpt', 'salud mental', 'prompts reflexion'],
    }
  },
  {
    id: 'plantillas-fitness',
    slug: 'plantillas-fitness-nutricion',
    name: 'Plantillas Fitness y Nutricion',
    description: 'Plantillas con IA para crear rutinas de ejercicio y planes de alimentacion personalizados.',
    shortDescription: 'Tu entrenador personal con IA',
    price: 29,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/14A4gz1a6bVw1r0bHI5wI0f',
    sector: 'salud',
    category: 'plantillas',
    features: [
      'Generador de rutinas',
      'Calculadora de macros',
      'Planificador de comidas',
      'Seguimiento de progreso',
    ],
    includes: ['Plantillas editables', 'Prompts para rutinas', 'Guia de alimentacion'],
    rating: 4.8,
    reviewCount: 56,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Plantillas Fitness Nutricion | VNR IA Solutions',
      description: 'Crea rutinas y planes de alimentacion con IA. Plantillas personalizables.',
      keywords: ['fitness ia', 'nutricion chatgpt', 'rutinas ejercicio', 'plan alimentacion'],
    }
  },

  // ============================================
  // VIDA COTIDIANA
  // ============================================
  {
    id: 'prompts-hogar-30',
    slug: '30-prompts-hogar',
    name: '30 Prompts para el Hogar',
    description: 'Prompts practicos para organizar tu casa, planificar comidas, gestionar tareas domesticas y mas.',
    shortDescription: 'Organiza tu vida con IA',
    price: 12,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/6oU6oH1a67Fg2v44fg5wI0g',
    sector: 'vida-cotidiana',
    category: 'prompts',
    features: [
      '30 prompts practicos',
      'Organizacion del hogar',
      'Planificacion de comidas',
      'Listas de tareas automaticas',
    ],
    includes: ['PDF con prompts', 'Plantillas de organizacion', 'Checklist semanal'],
    rating: 4.6,
    reviewCount: 34,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '30 Prompts para el Hogar | VNR IA Solutions',
      description: 'Prompts de ChatGPT para organizar tu hogar y vida diaria.',
      keywords: ['prompts hogar', 'organizacion ia', 'chatgpt vida diaria', 'productividad personal'],
    }
  },
  {
    id: 'guia-finanzas-personales',
    slug: 'guia-finanzas-personales-ia',
    name: 'Guia: Finanzas Personales con IA',
    description: 'Aprende a usar ChatGPT para gestionar tus finanzas: presupuestos, ahorro, inversiones basicas y mas.',
    shortDescription: 'Controla tu dinero con IA',
    price: 19,
    currency: 'EUR',
    stripePaymentLink: 'https://buy.stripe.com/5kQcN5bOK0cO4DcaDE5wI0h',
    sector: 'vida-cotidiana',
    category: 'ebooks',
    features: [
      'Guia de 50+ paginas',
      'Plantillas de presupuesto',
      'Prompts financieros',
      'Calculadoras incluidas',
    ],
    includes: ['Ebook PDF', 'Excel de presupuesto', 'Prompts especializados'],
    rating: 4.7,
    reviewCount: 28,
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Finanzas Personales con IA | VNR IA Solutions',
      description: 'Gestiona tus finanzas con ayuda de ChatGPT. Guia practica.',
      keywords: ['finanzas ia', 'presupuesto chatgpt', 'ahorro inteligente', 'dinero ia'],
    }
  },
];

// Funciones auxiliares
export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find(product => product.slug === slug);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsBySector = (sectorId: string): Product[] => {
  return products.filter(product => product.sector === sectorId);
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return products.filter(product => product.category === categoryId);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(product =>
    product.badge === 'bestseller' || product.badge === 'popular'
  );
};

export const getNewProducts = (): Product[] => {
  return products.filter(product => product.badge === 'nuevo');
};
