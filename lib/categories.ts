import { Category } from '@/types/sector';

export const categories: Record<string, Category> = {
  prompts: {
    id: 'prompts',
    name: 'Paquetes de Prompts',
    slug: 'prompts',
    icon: '💬',
    description: 'Prompts optimizados y listos para usar con ChatGPT, Claude y otras IAs',
  },
  cursos: {
    id: 'cursos',
    name: 'Cursos y Tutoriales',
    slug: 'cursos',
    icon: '🎥',
    description: 'Aprende paso a paso con nuestros cursos en video y tutoriales',
  },
  ebooks: {
    id: 'ebooks',
    name: 'Ebooks y Guias',
    slug: 'ebooks',
    icon: '📖',
    description: 'Guias completas y ebooks en formato digital descargable',
  },
  plantillas: {
    id: 'plantillas',
    name: 'Plantillas y Templates',
    slug: 'plantillas',
    icon: '📄',
    description: 'Templates listos para personalizar y usar en tu proyecto',
  },
  herramientas: {
    id: 'herramientas',
    name: 'Herramientas Digitales',
    slug: 'herramientas',
    icon: '🔧',
    description: 'Software, scripts y herramientas de productividad con IA',
  },
};

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return Object.values(categories).find(cat => cat.slug === slug);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories[id];
};
