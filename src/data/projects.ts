import { STITCH_IMAGES } from './assets';

export type ProjectCategory = 'commercial' | 'residential' | 'surveying';

export interface PortfolioProject {
  id: string;
  slug: string;
  number: string;
  category: ProjectCategory;
  categoryLabel: string;
  badgeText: string;
  coordinatesBadge?: string;
  metricsLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  hasDetailPage?: boolean;
  viewerProjectParam?: string;
  featuredSpan?: 'full' | 'half';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'meridian',
    slug: 'meridian',
    number: '01',
    category: 'commercial',
    categoryLabel: 'Proyecto Comercial · Destacado',
    badgeText: 'LiDAR + BIM · 42 Hectáreas',
    coordinatesBadge: '19.642° N · 99.210° O',
    metricsLabel: '±2.0 mm · 14 Semanas',
    title: 'Centro Logístico y Corporativo Meridian',
    subtitle: 'Levantamiento LiDAR, control de terracerías y envolvente arquitectónica',
    description:
      'Entrega de red de control georreferenciada completa y paquete de licencias arquitectónicas por etapas 3 semanas antes de lo programado.',
    image: STITCH_IMAGES.meridianCampus,
    imageAlt: 'Complejo corporativo y logístico Meridian en concreto y cristal',
    hasDetailPage: true,
    viewerProjectParam: 'meridian',
    featuredSpan: 'full',
  },
  {
    id: 'vista-verde',
    slug: 'vista-verde',
    number: '02',
    category: 'residential',
    categoryLabel: 'Proyecto Residencial',
    badgeText: 'Curvas 0.25 m · 1,450 m²',
    metricsLabel: 'COTA +104.50 m · 8 Semanas',
    title: 'Residencia en Ladera Vista Verde',
    subtitle: 'Mapeo de curvas de nivel y diseño arquitectónico a la medida',
    description:
      'Integración de levantamiento topográfico cada 0.25 m en pendiente pronunciada con arquitectura en concreto y madera adaptada al terreno.',
    image: STITCH_IMAGES.vistaVerde,
    imageAlt: 'Residencia Vista Verde en ladera con terrazas en voladizo',
    viewerProjectParam: 'vista-verde',
    featuredSpan: 'half',
  },
  {
    id: 'sierra-norte',
    slug: 'sierra-norte',
    number: '03',
    category: 'surveying',
    categoryLabel: 'Topografía y Geomática',
    badgeText: 'UAV LiDAR · Corredor 18 km',
    metricsLabel: '28 Mojoneras · 3 Semanas',
    title: 'Trazo Carretero Sierra Norte',
    subtitle: 'Escaneo LiDAR de corredor con dron y control primario GNSS',
    description:
      'Captura LiDAR aérea de alta densidad y establecimiento de 28 vértices geodésicos en terreno montañoso para ampliación vial.',
    image: STITCH_IMAGES.surveyingField,
    imageAlt: 'Equipo de topografía GNSS RTK operando en ladera',
    featuredSpan: 'half',
  },
  {
    id: 'alameda',
    slug: 'alameda',
    number: '04',
    category: 'commercial',
    categoryLabel: 'Remodelación Comercial',
    badgeText: 'BIM LOD 350 · 6,800 m²',
    metricsLabel: 'BIM As-Built · 10 Semanas',
    title: 'Pabellón Médico y de Investigación Alameda',
    subtitle: 'Escaneo láser as-built y modelado BIM LOD 350',
    description:
      'Registro completo de nube de puntos interior y exterior convertido en modelo arquitectónico Revit sin interferencias para ampliación clínica.',
    image: STITCH_IMAGES.architectureStudio,
    imageAlt: 'Estudio de diseño arquitectónico con planos técnicos y tableta BIM',
    featuredSpan: 'full',
  },
];

export const MERIDIAN_CASE_STUDY = {
  categoryBadge: 'Caso de Estudio · Proyecto Comercial',
  title: 'Centro Logístico y Corporativo Meridian',
  subtitle:
    'Levantamiento LiDAR aéreo, red geodésica RTK y coordinación arquitectónica BIM para un campus logístico de 42 hectáreas.',
  specs: [
    { label: 'SUPERFICIE', value: '42 Hectáreas', accent: true },
    { label: 'PRECISIÓN', value: '±2.0 mm' },
    { label: 'PLAZO', value: '14 Semanas' },
    { label: 'DATUM', value: 'WGS84 / UTM-14N' },
  ],
  image: STITCH_IMAGES.meridianCampus,
  imageAlt: 'Complejo corporativo y logístico Meridian',
  coordinates: '19.642° N · 99.210° O · UTM-14N',
  challenge: {
    eyebrow: 'El Reto Técnico',
    title: 'Control de terracerías en terreno mixto a gran escala',
    text: 'El predio presentaba desniveles de hasta 11 metros y requería unificar la referencia geodésica entre brigadas de terracerías, ingeniería estructural y tramitología municipal sin detener el arranque de obra.',
  },
  solution: {
    eyebrow: 'Metodología Aplicada',
    title: 'Red RTK primaria + nube LiDAR + modelo BIM LOD 350',
    text: 'Establecimos 14 mojoneras geodésicas de control primario, ejecutamos vuelos UAV LiDAR con densidad de 300 pts/m² y vinculamos el modelo digital de elevación directamente al proyecto arquitectónico en Revit para liberar permisos 3 semanas antes de lo programado.',
  },
  deliverables: [
    { label: 'Red geodésica certificada', meta: '14 vértices' },
    { label: 'Nube de puntos clasificada', meta: 'LAS / RCP' },
    { label: 'Curvas de nivel cada 0.50 m', meta: 'DWG / PDF' },
    { label: 'Modelo federado BIM', meta: 'LOD 350' },
  ],
};
