import { Sector } from '@/types/sector';

export const sectors: Record<string, Sector> = {
  profesores: {
    id: 'profesores',
    name: 'Profesores y Educadores',
    slug: 'profesores-educadores',
    icon: '📚',
    description: 'Recursos de IA para transformar tu enseñanza y crear material educativo de calidad',
    color: '#3b82f6',
    seo: {
      title: 'IA para Profesores y Educadores',
      description: 'Prompts, cursos y herramientas de IA diseñados para educadores. Crea exámenes, planifica clases y da feedback personalizado.',
    }
  },
  ninos: {
    id: 'ninos',
    name: 'Niños e Infantil',
    slug: 'ninos-infantil',
    icon: '🧒',
    description: 'Contenido educativo adaptado para los más pequeños con IA',
    color: '#f59e0b',
    seo: {
      title: 'IA Educativa para Niños',
      description: 'Recursos educativos con IA para aprendizaje infantil. Actividades interactivas y contenido adaptado por edad.',
    }
  },
  'profesionales-ia': {
    id: 'profesionales-ia',
    name: 'Profesionales de IA',
    slug: 'profesionales-ia',
    icon: '🤖',
    description: 'Herramientas avanzadas y recursos para expertos en inteligencia artificial',
    color: '#8b5cf6',
    seo: {
      title: 'Recursos Pro de IA',
      description: 'Herramientas y recursos avanzados para profesionales de IA. Prompts especializados y cursos técnicos.',
    }
  },
  'vida-cotidiana': {
    id: 'vida-cotidiana',
    name: 'Vida Cotidiana',
    slug: 'vida-cotidiana',
    icon: '🏠',
    description: 'IA práctica para simplificar tu día a día y ser más productivo',
    color: '#22c55e',
    seo: {
      title: 'IA para tu Día a Día',
      description: 'Simplifica tu vida diaria con prompts y herramientas de IA. Organización, productividad y tareas del hogar.',
    }
  },
  negocios: {
    id: 'negocios',
    name: 'Negocios y Emprendedores',
    slug: 'negocios-emprendedores',
    icon: '💼',
    description: 'Escala tu negocio con inteligencia artificial y automatización',
    color: '#06b6d4',
    seo: {
      title: 'IA para Negocios',
      description: 'Automatiza y escala tu negocio con herramientas de IA. Marketing, ventas, productividad y más.',
    }
  },
  creativos: {
    id: 'creativos',
    name: 'Creativos y Diseñadores',
    slug: 'creativos-disenadores',
    icon: '🎨',
    description: 'Potencia tu creatividad con IA para diseño, arte y contenido visual',
    color: '#ec4899',
    seo: {
      title: 'IA para Creativos',
      description: 'Recursos de IA para diseñadores y profesionales creativos. Prompts para Midjourney, DALL-E y más.',
    }
  },
  estudiantes: {
    id: 'estudiantes',
    name: 'Estudiantes y Universitarios',
    slug: 'estudiantes-universitarios',
    icon: '🎓',
    description: 'Aprende más rápido y mejor con asistencia de IA',
    color: '#f97316',
    seo: {
      title: 'IA para Estudiantes',
      description: 'Herramientas de IA para potenciar tu aprendizaje. Resúmenes, investigación, TFG/TFM y productividad académica.',
    }
  },
  salud: {
    id: 'salud',
    name: 'Salud y Bienestar',
    slug: 'salud-bienestar',
    icon: '🏥',
    description: 'IA al servicio de profesionales de la salud y el bienestar personal',
    color: '#14b8a6',
    seo: {
      title: 'IA para Salud y Bienestar',
      description: 'Recursos de IA para profesionales de la salud. Fitness, nutrición, salud mental y bienestar.',
    }
  },
};

export const getSectorBySlug = (slug: string): Sector | undefined => {
  return Object.values(sectors).find(sector => sector.slug === slug);
};

export const getSectorById = (id: string): Sector | undefined => {
  return sectors[id];
};
