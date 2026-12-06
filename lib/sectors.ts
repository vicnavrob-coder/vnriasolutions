import { Sector } from '@/types/sector';

export const sectors: Record<string, Sector> = {
  profesores: {
    id: 'profesores',
    name: 'Profesores y Educadores',
    slug: 'profesores-educadores',
    icon: '📚',
    description: 'Recursos de IA para transformar tu ensenanza y crear material educativo de calidad',
    color: '#3b82f6',
    seo: {
      title: 'IA para Profesores y Educadores | VNR IA Solutions',
      description: 'Prompts, cursos y herramientas de IA disenados para educadores. Crea examenes, planifica clases y da feedback personalizado.',
    }
  },
  ninos: {
    id: 'ninos',
    name: 'Ninos e Infantil',
    slug: 'ninos-infantil',
    icon: '🧒',
    description: 'Contenido educativo adaptado para los mas pequenos con IA',
    color: '#f59e0b',
    seo: {
      title: 'IA Educativa para Ninos | VNR IA Solutions',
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
      title: 'Recursos Pro de IA | VNR IA Solutions',
      description: 'Herramientas y recursos avanzados para profesionales de IA. Prompts especializados y cursos tecnicos.',
    }
  },
  'vida-cotidiana': {
    id: 'vida-cotidiana',
    name: 'Vida Cotidiana',
    slug: 'vida-cotidiana',
    icon: '🏠',
    description: 'IA practica para simplificar tu dia a dia y ser mas productivo',
    color: '#22c55e',
    seo: {
      title: 'IA para tu Dia a Dia | VNR IA Solutions',
      description: 'Simplifica tu vida diaria con prompts y herramientas de IA. Organizacion, productividad y tareas del hogar.',
    }
  },
  negocios: {
    id: 'negocios',
    name: 'Negocios y Emprendedores',
    slug: 'negocios-emprendedores',
    icon: '💼',
    description: 'Escala tu negocio con inteligencia artificial y automatizacion',
    color: '#06b6d4',
    seo: {
      title: 'IA para Negocios | VNR IA Solutions',
      description: 'Automatiza y escala tu negocio con herramientas de IA. Marketing, ventas, productividad y mas.',
    }
  },
  creativos: {
    id: 'creativos',
    name: 'Creativos y Disenadores',
    slug: 'creativos-disenadores',
    icon: '🎨',
    description: 'Potencia tu creatividad con IA para diseno, arte y contenido visual',
    color: '#ec4899',
    seo: {
      title: 'IA para Creativos | VNR IA Solutions',
      description: 'Recursos de IA para disenadores y profesionales creativos. Prompts para Midjourney, DALL-E y mas.',
    }
  },
  estudiantes: {
    id: 'estudiantes',
    name: 'Estudiantes y Universitarios',
    slug: 'estudiantes-universitarios',
    icon: '🎓',
    description: 'Aprende mas rapido y mejor con asistencia de IA',
    color: '#f97316',
    seo: {
      title: 'IA para Estudiantes | VNR IA Solutions',
      description: 'Herramientas de IA para potenciar tu aprendizaje. Resúmenes, investigacion, TFG/TFM y productividad academica.',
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
      title: 'IA para Salud y Bienestar | VNR IA Solutions',
      description: 'Recursos de IA para profesionales de la salud. Fitness, nutricion, salud mental y bienestar.',
    }
  },
};

export const getSectorBySlug = (slug: string): Sector | undefined => {
  return Object.values(sectors).find(sector => sector.slug === slug);
};

export const getSectorById = (id: string): Sector | undefined => {
  return sectors[id];
};
