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
    title: 'Topografía y control geométrico',
    countLabel: '5 SERVICIOS',
    borderColorClass: 'border-light-primary',
    items: [
      {
        slug: 'testigos-reflejantes',
        label: 'Colocación de Testigos Reflejantes',
        shortLabel: 'Colocación de Testigos Reflejantes',
        summary:
          'Instalación, georreferenciación y monitoreo periódico para detectar desplazamientos, deformaciones y asentamientos diferenciales.',
      },
      {
        slug: 'deslinde-terreno',
        label: 'Deslinde y Rectificación de Terreno',
        shortLabel: 'Deslinde y Rectificación de Terreno',
        summary:
          'Medición perimetral de precisión, cotejo con escrituras, verificación de colindancias, replanteo de vértices y amojonamiento.',
      },
      {
        slug: 'areas-desplante',
        label: 'Levantamiento de Áreas y Desplante de Construcción',
        shortLabel: 'Levantamiento de Áreas y Desplante',
        summary:
          'Levantamiento detallado de terreno, replanteo de huella de edificación y traslado de niveles para inicio de obra.',
      },
      {
        slug: 'trazo-ejes',
        label: 'Trazo de Ejes y Control de Niveles',
        shortLabel: 'Trazo de Ejes y Control de Niveles',
        summary:
          'Marcación de ejes principales y secundarios y control de elevaciones para excavación, rellenos, losas y obra.',
      },
      {
        slug: 'supervision-topografia',
        label: 'Supervisión de Topografía',
        shortLabel: 'Supervisión de Topografía',
        summary:
          'Verificación técnica en campo de trazos, niveles, apego a proyecto y emisión de reportes de desviaciones.',
      },
    ],
  },
  {
    id: 'infraestructura',
    number: '02',
    title: 'Infraestructura e ingeniería',
    countLabel: '4 SERVICIOS',
    borderColorClass: 'border-light-secondary',
    items: [
      {
        slug: 'as-built-pead',
        label: 'As-Built de Tubería PEAD – Gas Natural',
        shortLabel: 'As-Built de Tubería PEAD – Gas Natural',
        summary:
          'Levantamiento y documentación de redes instaladas de tubería PEAD, trayectorias, diámetros, válvulas y cruces especiales.',
      },
      {
        slug: 'infraestructura-urbanizacion',
        label: 'Levantamiento de Infraestructura y Urbanización',
        shortLabel: 'Infraestructura y Urbanización',
        summary:
          'Levantamiento de vialidades, banquetas, drenaje, agua potable, alumbrado público y mobiliario urbano en UTM.',
      },
      {
        slug: 'patio-maniobras',
        label: 'Proyecto Integral de Patio de Maniobras',
        shortLabel: 'Proyecto Integral de Patio de Maniobras',
        summary:
          'Ingeniería y diseño geométrico de patios industriales considerando pendientes, drenaje, terracerías, cortes y rellenos.',
      },
      {
        slug: 'lotificaciones',
        label: 'Proyecto de Lotificaciones',
        shortLabel: 'Proyecto de Lotificaciones',
        summary:
          'Planeación de subdivisión de terrenos: distribución de lotes, trazo vial, áreas de donación y puntos de control.',
      },
    ],
  },
  {
    id: 'arquitectura',
    number: '03',
    title: 'Arquitectura y levantamientos',
    countLabel: '3 SERVICIOS',
    borderColorClass: 'border-light-primary',
    items: [
      {
        slug: 'planos-arquitectonicos',
        label: 'Planos Arquitectónicos',
        shortLabel: 'Planos Arquitectónicos',
        summary:
          'Levantamiento arquitectónico de edificaciones existentes y planos técnicos para remodelación, ampliación o regularización.',
      },
      {
        slug: 'topografico-arquitectonico',
        label: 'Levantamiento Topográfico para Proyecto Arquitectónico',
        shortLabel: 'Levantamiento Topográfico para Proyecto',
        summary:
          'Levantamiento detallado de terreno con curvas de nivel y Modelo Digital de Terreno para arranque de diseño.',
      },
      {
        slug: 'planos-arq-topograficos',
        label: 'Planos Arquitectónicos y Topográficos',
        shortLabel: 'Planos Arquitectónicos y Topográficos',
        summary:
          'Levantamiento integral de edificación existente y su terreno circundante en un expediente unificado.',
      },
    ],
  },
];

export const ROUTES = {
  home: '/',
  quote: '/#quote',
  services: '/servicios',
  serviceDetail: (slug: string) => `/servicios/${slug}`,
  discipline: (slug: string) => `/disciplinas/${slug}`,
  projects: '/proyectos',
  projectDetail: (slug = 'meridian') => `/proyectos/${slug}`,
  viewer3d: '/visor-3d',
  nosotros: '/nosotros',
  blog: '/blog',
  blogArticle: (slug = 'levantamiento-topografico') => `/blog/${slug}`,
  privacy: '/aviso-privacidad',
  terms: '/terminos-condiciones',
} as const;
