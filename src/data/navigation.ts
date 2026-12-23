export interface NavServiceItem {
  slug: string;
  label: string;
  shortLabel: string;
  summary: string;
}

export interface NavServiceCategory {
  id: string;
  number: string;
  title: string;
  countLabel: string;
  borderColorClass: string;
  items: NavServiceItem[];
}

export const SERVICE_CATEGORIES: NavServiceCategory[] = [
  {
    id: 'topografia',
    number: '01',
    title: 'Topografía y medición de terrenos',
    countLabel: '',
    borderColorClass: 'border-light-primary',
    items: [],
  },
  {
    id: 'infraestructura',
    number: '02',
    title: 'Infraestructura y proyectos de obra',
    countLabel: '',
    borderColorClass: 'border-light-secondary',
    items: [],
  },
  {
    id: 'arquitectura',
    number: '03',
    title: 'Arquitectura y planos',
    countLabel: '',
    borderColorClass: 'border-light-primary',
    items: [],
  },
];

export const ROUTES = {
  home: '/',
  quote: '/#quote',
  services: '/servicios',
  serviceDetail: (slug: string) => `/servicios/${slug}`,
  projects: '/proyectos',
  projectDetail: (slug = 'meridian') => `/proyectos/${slug}`,
  viewer3d: '/visor-3d',
  nosotros: '/nosotros',
  contacto: '/contacto',
  blog: '/blog',
  blogArticle: (slug = 'levantamiento-topografico') => `/blog/${slug}`,
  privacy: '/aviso-privacidad',
  terms: '/terminos-condiciones',
} as const;