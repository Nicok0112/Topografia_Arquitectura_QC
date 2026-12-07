import { STITCH_IMAGES } from './assets';

export type BlogTopic = 'topografia' | 'arquitectura' | 'construccion' | 'tecnologia';

export interface BlogArticleSummary {
  slug: string;
  topic: BlogTopic;
  topicLabel: string;
  title: string;
  excerpt: string;
  readTime: string;
  dateLabel?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const BLOG_ARTICLES: BlogArticleSummary[] = [
  {
    slug: 'levantamiento-topografico',
    topic: 'topografia',
    topicLabel: 'Topografía',
    title: '¿Qué es un levantamiento topográfico y para qué sirve?',
    excerpt:
      'Una introducción clara al estudio técnico que describe la forma, límites y características de un terreno antes de proyectar o construir cualquier obra.',
    readTime: '5 MIN DE LECTURA',
    dateLabel: '14 OCT 2026',
    image: STITCH_IMAGES.surveyingField,
    imageAlt: 'Equipo de topografía realizando medición en campo',
    featured: true,
  },
  {
    slug: 'planimetrico-vs-altimetrico',
    topic: 'topografia',
    topicLabel: 'Topografía',
    title: 'Diferencias entre levantamiento planimétrico y altimétrico.',
    excerpt:
      'Cómo se complementan la representación en planta del predio y el registro de sus elevaciones, pendientes y desniveles.',
    readTime: '4 MIN DE LECTURA',
    image: STITCH_IMAGES.totalStationField,
    imageAlt: 'Trabajo de campo topográfico y análisis de terreno',
  },
  {
    slug: 'estacion-total-en-levantamiento',
    topic: 'topografia',
    topicLabel: 'Topografía',
    title: 'Cómo se utiliza una estación total en un levantamiento.',
    excerpt:
      'Recorrido por las etapas de instalación, orientación y registro de ángulos y distancias durante una jornada de medición en campo.',
    readTime: '5 MIN DE LECTURA',
    image: STITCH_IMAGES.surveyingField,
    imageAlt: 'Operación de estación total en levantamiento topográfico',
  },
  {
    slug: 'precision-topografica-antes-de-construir',
    topic: 'topografia',
    topicLabel: 'Topografía',
    title: 'La importancia de la precisión topográfica antes de construir.',
    excerpt:
      'Por qué contar con información confiable del terreno desde el inicio ayuda a prevenir ajustes en obra, traslapes y errores de trazo.',
    readTime: '5 MIN DE LECTURA',
    image: STITCH_IMAGES.vistaVerde,
    imageAlt: 'Terreno residencial analizado previo al inicio de obra',
  },
  {
    slug: 'que-contiene-un-plano-arquitectonico',
    topic: 'arquitectura',
    topicLabel: 'Arquitectura',
    title: '¿Qué información debe contener un plano arquitectónico?',
    excerpt:
      'Elementos esenciales como ejes, cotas, niveles, orientación, simbología y cuadros de datos para facilitar su lectura en obra.',
    readTime: '6 MIN DE LECTURA',
    dateLabel: '08 OCT 2026',
    image: STITCH_IMAGES.architectureStudio,
    imageAlt: 'Planos arquitectónicos y documentación técnica en estudio',
  },
  {
    slug: 'diseno-arquitectonico-a-proyecto-ejecutivo',
    topic: 'arquitectura',
    topicLabel: 'Arquitectura',
    title: 'Del diseño arquitectónico al proyecto ejecutivo.',
    excerpt:
      'Cómo evoluciona una idea espacial desde el anteproyecto conceptual hasta el conjunto de planos constructivos detallados.',
    readTime: '6 MIN DE LECTURA',
    image: STITCH_IMAGES.meridianCampus,
    imageAlt: 'Edificación arquitectónica desarrollada a partir de proyecto ejecutivo',
  },
  {
    slug: 'planificacion-espacial-en-un-proyecto',
    topic: 'arquitectura',
    topicLabel: 'Arquitectura',
    title: 'Cómo influye la planificación espacial en un proyecto.',
    excerpt:
      'Criterios de orientación, circulaciones, iluminación natural y aprovechamiento del predio en el diseño arquitectónico.',
    readTime: '5 MIN DE LECTURA',
    image: STITCH_IMAGES.vistaVerde,
    imageAlt: 'Distribución espacial y relación con el entorno en proyecto arquitectónico',
  },
  {
    slug: 'importancia-estudios-preliminares',
    topic: 'construccion',
    topicLabel: 'Construcción',
    title: 'La importancia de los estudios preliminares antes de construir.',
    excerpt:
      'Por qué analizar el suelo, el entorno y las condiciones del terreno reduce incertidumbres durante la planeación de la obra.',
    readTime: '5 MIN DE LECTURA',
    dateLabel: '02 OCT 2026',
    image: STITCH_IMAGES.constructionSupervision,
    imageAlt: 'Supervisión y revisión técnica en sitio de construcción',
  },
  {
    slug: 'interpretar-levantamiento-topografico-en-obra',
    topic: 'construccion',
    topicLabel: 'Construcción',
    title: 'Cómo interpretar la información de un levantamiento topográfico en obra.',
    excerpt:
      'Guía práctica para leer curvas de nivel, bancos de nivel, colindancias y referencias de trazo al ejecutar trabajos en sitio.',
    readTime: '4 MIN DE LECTURA',
    image: STITCH_IMAGES.totalStationField,
    imageAlt: 'Lectura e interpretación de planos topográficos en obra',
  },
  {
    slug: 'bim-aplicacion-arquitectura-ingenieria',
    topic: 'tecnologia',
    topicLabel: 'Tecnología',
    title: 'BIM y su aplicación en proyectos de arquitectura e ingeniería.',
    excerpt:
      'El papel del modelado de información para coordinar disciplinas, revisar interferencias y centralizar la documentación técnica.',
    readTime: '6 MIN DE LECTURA',
    image: STITCH_IMAGES.architectureStudio,
    imageAlt: 'Coordinación digital BIM en proyectos de arquitectura e ingeniería',
  },
  {
    slug: 'modelado-3d-en-proyectos-topograficos',
    topic: 'tecnologia',
    topicLabel: 'Tecnología',
    title: 'Modelado 3D aplicado a proyectos topográficos.',
    excerpt:
      'Ventajas de visualizar el relieve, plataformas y perfiles en entornos tridimensionales para respaldar decisiones de diseño.',
    readTime: '5 MIN DE LECTURA',
    image: STITCH_IMAGES.surveyingField,
    imageAlt: 'Representación tridimensional de superficie topográfica',
  },
  {
    slug: 'tecnologias-digitales-ingenieria',
    topic: 'tecnologia',
    topicLabel: 'Tecnología',
    title: 'Tecnologías digitales que están transformando la ingeniería.',
    excerpt:
      'Panorama de las herramientas digitales que agilizan la captura de datos en campo, el análisis espacial y la gestión de obra.',
    readTime: '5 MIN DE LECTURA',
    image: STITCH_IMAGES.meridianCampus,
    imageAlt: 'Infraestructura moderna desarrollada con herramientas digitales de ingeniería',
  },
];
