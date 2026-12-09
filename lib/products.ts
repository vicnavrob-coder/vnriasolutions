import { Product } from '@/types/product';

export const products: Product[] = [
  // ============================================
  // PRODUCTOS EXISTENTES (migrados)
  // ============================================
  {
    id: 'prompts-50-basicos',
    slug: '50-prompts-chatgpt-basicos',
    name: '50 Prompts ChatGPT Básicos',
    description: 'Pack inicial con 50 prompts optimizados para marketing, ventas y productividad. Perfectos para empezar a dominar ChatGPT y obtener resultados profesionales desde el primer día.',
    shortDescription: 'Tu primer paso para dominar ChatGPT',
    price: 19,
    currency: 'EUR',
    sector: 'negocios',
    category: 'prompts',
    features: [
      '50 prompts profesionales probados',
      'Categorías: Marketing, Ventas, Productividad',
      'Formato copy-paste listo para usar',
      'Actualizaciones incluidas en tu enlace de acceso',
    ],
    includes: ['PDF descargable', 'Ejemplos de uso desarrollados', 'Guía de personalización'],
    badge: 'popular',
    createdAt: '2024-01-01',
    updatedAt: '2024-11-30',
    seo: {
      title: '50 Prompts ChatGPT Profesionales',
      description: 'Pack de 50 prompts optimizados para ChatGPT. Marketing, ventas y productividad profesional.',
      keywords: ['prompts chatgpt', 'prompts profesionales', 'chatgpt marketing', 'chatgpt ventas'],
    }
  },
  {
    id: 'prompts-150-premium',
    slug: '150-prompts-premium',
    name: 'Bundle Premium 150 Prompts',
    description: '150 prompts profesionales organizados en 10 categorías para dominar ChatGPT y Claude. Con guía de uso avanzado y actualizaciones incluidas en tu enlace de acceso.',
    shortDescription: 'La colección más completa de prompts',
    price: 47,
    currency: 'EUR',
    sector: 'negocios',
    category: 'prompts',
    features: [
      '150 prompts premium especializados',
      '10 categorías: Marketing, Ventas, Copywriting, SEO...',
      'Actualizaciones incluidas en tu enlace de acceso',
      'Soporte por email para dudas de uso',
    ],
    includes: ['Los 170 prompts en PDF', 'Guía de uso avanzado', 'Bonus: 20 prompts extra', 'Acceso online y descarga en PDF'],
    badge: 'bestseller',
    createdAt: '2024-01-01',
    updatedAt: '2024-11-30',
    seo: {
      title: 'Bundle Premium 150 Prompts',
      description: '150 prompts profesionales para ChatGPT y Claude. La colección más completa del mercado.',
      keywords: ['prompts premium', 'bundle prompts', 'chatgpt profesional', 'prompts marketing'],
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
    shortDescription: 'IA al servicio de la educación',
    price: 29,
    currency: 'EUR',
    sector: 'profesores',
    category: 'prompts',
    features: [
      '50 prompts educativos especializados',
      'Creación automática de exámenes',
      'Planificación de clases con IA',
      'Feedback personalizado para alumnos',
    ],
    includes: ['PDF con ejemplos de uso', 'Guía de adaptación por nivel', 'Plantillas editables'],
    badge: 'nuevo',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '50 Prompts para Profesores',
      description: 'Prompts de IA diseñados para educadores. Crea material y evalúa mejor con ChatGPT.',
      keywords: ['prompts profesores', 'ia educacion', 'chatgpt profesores', 'prompts educativos'],
    }
  },
  {
    id: 'guia-ia-aula',
    slug: 'guia-ia-aula',
    name: 'Guía: IA en el Aula',
    description: 'Ebook completo sobre cómo integrar la inteligencia artificial en tu práctica docente de forma ética y efectiva.',
    shortDescription: 'Transforma tu enseñanza con IA',
    price: 19,
    currency: 'EUR',
    sector: 'profesores',
    category: 'ebooks',
    features: [
      'Guía de 60+ páginas',
      'Casos prácticos por asignatura',
      'Consideraciones éticas',
      'Recursos adicionales',
    ],
    includes: ['Ebook PDF', 'Checklist de implementación', 'Lista de herramientas recomendadas'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Guía IA en el Aula',
      description: 'Cómo integrar la IA en tu práctica docente. Guía completa para profesores.',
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
    description: 'Crea cuentos personalizados para niños con IA. Historias educativas, aventuras mágicas y moralejas adaptadas por edad.',
    shortDescription: 'Cuentos mágicos con IA',
    price: 15,
    currency: 'EUR',
    sector: 'ninos',
    category: 'prompts',
    features: [
      '30 prompts para cuentos',
      'Adaptados por edad (3-12 años)',
      'Incluye valores y moralejas',
      'Personalizables con nombre del niño',
    ],
    includes: ['PDF con prompts', 'Guía para padres', '10 cuentos de ejemplo'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Prompts Cuentos Infantiles',
      description: 'Crea cuentos personalizados para niños con ChatGPT. Historias mágicas educativas.',
      keywords: ['cuentos ia', 'chatgpt ninos', 'historias personalizadas', 'cuentos infantiles'],
    }
  },
  {
    id: 'actividades-educativas-ia',
    slug: 'actividades-educativas-ia',
    name: 'Pack Actividades Educativas',
    description: 'Plantillas y prompts para crear actividades educativas interactivas para niños. Matemáticas, lengua, ciencias y más.',
    shortDescription: 'Aprende jugando con IA',
    price: 25,
    currency: 'EUR',
    sector: 'ninos',
    category: 'plantillas',
    features: [
      '50+ plantillas de actividades',
      'Todas las asignaturas principales',
      'Adaptadas por nivel (infantil, primaria)',
      'Imprimibles y digitales',
    ],
    includes: ['Plantillas editables', 'Prompts generadores', 'Guía de uso'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Actividades Educativas con IA',
      description: 'Plantillas y actividades educativas para niños creadas con IA. Aprendizaje divertido.',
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
    description: 'Colección de prompts optimizados para Midjourney. Estilos artísticos, composiciones, iluminación y más para crear imágenes impresionantes.',
    shortDescription: 'Domina la generación de imágenes',
    price: 35,
    currency: 'EUR',
    sector: 'creativos',
    category: 'prompts',
    features: [
      '100 prompts para Midjourney',
      'Organizados por estilo artístico',
      'Incluye parametros optimizados',
      'Compatible con v5 y v6',
    ],
    includes: ['Guía completa (online y PDF)', 'Descripción del resultado esperado en cada estilo', 'Cheatsheet de parametros'],
    badge: 'popular',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '100 Prompts Midjourney',
      description: 'Prompts optimizados para Midjourney. Crea imágenes impresionantes con IA.',
      keywords: ['prompts midjourney', 'midjourney espanol', 'ia imagenes', 'arte ia'],
    }
  },

  // ============================================
  // ESTUDIANTES Y UNIVERSITARIOS
  // ============================================
  {
    id: 'prompts-estudiantes-50',
    slug: '50-prompts-estudiantes',
    name: '50 Prompts para Estudiantes',
    description: 'Prompts para mejorar tu estudio: resúmenes, esquemas, preparación de exámenes, investigación y redacción académica.',
    shortDescription: 'Estudia más inteligente',
    price: 15,
    currency: 'EUR',
    sector: 'estudiantes',
    category: 'prompts',
    features: [
      '50 prompts académicos',
      'Técnicas de estudio con IA',
      'Preparación de exámenes',
      'Redacción de trabajos',
    ],
    includes: ['PDF con prompts', 'Guía de estudio', 'Plantillas de resumen'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '50 Prompts para Estudiantes',
      description: 'Prompts de ChatGPT para estudiantes. Mejora tu estudio y rendimiento académico.',
      keywords: ['prompts estudiantes', 'chatgpt universidad', 'estudiar con ia', 'prompts academicos'],
    }
  },
  {
    id: 'guia-tfg-ia',
    slug: 'guia-tfg-tfm-con-ia',
    name: 'Guía: TFG/TFM con IA',
    description: 'Cómo usar la IA de forma ética para tu trabajo de fin de grado o máster. Investigación, redacción y revisión.',
    shortDescription: 'Completa tu TFG/TFM con éxito',
    price: 25,
    currency: 'EUR',
    sector: 'estudiantes',
    category: 'ebooks',
    features: [
      'Guía completa 60+ páginas',
      'Uso ético de IA académica',
      'Plantillas de estructura',
      'Checklist de revisión',
    ],
    includes: ['Ebook PDF', 'Prompts especializados', 'Plantilla de TFG', 'Lista de herramientas'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Guía TFG TFM con IA',
      description: 'Cómo usar ChatGPT para tu TFG o TFM de forma ética. Guía completa.',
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
    description: 'Prompts de IA para journaling, reflexión, gestión del estrés y desarrollo personal. Complemento a terapia profesional.',
    shortDescription: 'Cuida tu mente con IA',
    price: 19,
    currency: 'EUR',
    sector: 'salud',
    category: 'prompts',
    features: [
      '40 prompts de bienestar',
      'Journaling guiado',
      'Técnicas de relajación',
      'Reflexión y autoconocimiento',
    ],
    includes: ['PDF con prompts', 'Plantilla de diario', 'Guía de uso responsable'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Prompts Bienestar Mental',
      description: 'Prompts de IA para journaling y bienestar mental. Complemento a terapia.',
      keywords: ['bienestar mental ia', 'journaling chatgpt', 'salud mental', 'prompts reflexion'],
    }
  },
  {
    id: 'plantillas-fitness',
    slug: 'plantillas-fitness-nutricion',
    name: 'Plantillas Fitness y Nutrición',
    description: 'Plantillas con IA para crear rutinas de ejercicio y planes de alimentación personalizados.',
    shortDescription: 'Tu entrenador personal con IA',
    price: 29,
    currency: 'EUR',
    sector: 'salud',
    category: 'plantillas',
    features: [
      'Generador de rutinas',
      'Calculadora de macros',
      'Planificador de comidas',
      'Seguimiento de progreso',
    ],
    includes: ['Plantillas editables', 'Prompts para rutinas', 'Guía de alimentación'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Plantillas Fitness Nutrición',
      description: 'Crea rutinas y planes de alimentación con IA. Plantillas personalizables.',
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
    description: 'Prompts prácticos para organizar tu casa, planificar comidas, gestionar tareas domésticas y más.',
    shortDescription: 'Organiza tu vida con IA',
    price: 12,
    currency: 'EUR',
    sector: 'vida-cotidiana',
    category: 'prompts',
    features: [
      '30 prompts prácticos',
      'Organización del hogar',
      'Planificación de comidas',
      'Listas de tareas automáticas',
    ],
    includes: ['PDF con prompts', 'Plantillas de organización', 'Checklist semanal'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: '30 Prompts para el Hogar',
      description: 'Prompts de ChatGPT para organizar tu hogar y vida diaria.',
      keywords: ['prompts hogar', 'organizacion ia', 'chatgpt vida diaria', 'productividad personal'],
    }
  },
  {
    id: 'guia-finanzas-personales',
    slug: 'guia-finanzas-personales-ia',
    name: 'Guía: Finanzas Personales con IA',
    description: 'Aprende a usar ChatGPT para gestionar tus finanzas: presupuestos, ahorro, inversiones básicas y más.',
    shortDescription: 'Controla tu dinero con IA',
    price: 19,
    currency: 'EUR',
    sector: 'vida-cotidiana',
    category: 'ebooks',
    features: [
      'Guía de 50+ páginas',
      'Plantillas de presupuesto',
      'Prompts financieros',
      'Calculadoras incluidas',
    ],
    includes: ['Ebook (online y PDF)', 'Plantilla de presupuesto para Excel o Google Sheets', 'Prompts especializados'],
    createdAt: '2024-12-01',
    updatedAt: '2024-12-01',
    seo: {
      title: 'Finanzas Personales con IA',
      description: 'Gestiona tus finanzas con ayuda de ChatGPT. Guía práctica.',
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
