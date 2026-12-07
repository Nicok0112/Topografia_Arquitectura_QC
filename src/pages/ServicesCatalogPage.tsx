import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES, SERVICE_CATEGORIES } from '../data/navigation';

type ServiceTabId = 'surveying' | 'lidar' | 'architecture' | 'permitting' | 'construction';

interface TabPanelData {
  id: ServiceTabId;
  tabLabel: string;
  icon: string;
  eyebrow: string;
  title: string;
  description: string;
  images: { src: string; alt: string; badge: string }[];
  highlights: { title: string; text: string }[];
  specs: { label: string; value: string; accent?: boolean }[];
  primaryCta: { label: string; to: string; dark?: boolean; icon?: string };
  secondaryCta?: { label: string; to: string };
  faqTitle: string;
  faqs: { question: string; answer: string }[];
}

const TAB_PANELS: TabPanelData[] = [
  {
    id: 'surveying',
    tabLabel: 'Topografía',
    icon: 'my_location',
    eyebrow: '01 · Geomática de Campo y Deslinde',
    title: 'Levantamientos topográficos y deslindes',
    description:
      'Definimos linderos legales con respaldo técnico y modelos digitales de terreno de alta precisión enlazados a redes geodésicas nacionales (WGS84 / UTM-14N), mediante equipos GNSS RTK y estaciones totales robóticas.',
    images: [
      {
        src: STITCH_IMAGES.surveyingField,
        alt: 'Topógrafo operando equipo GNSS RTK en ladera',
        badge: 'Campo · Red de Control RTK-GNSS',
      },
      {
        src: STITCH_IMAGES.totalStationField,
        alt: 'Estación total robótica calibrada en obra comercial',
        badge: 'Control en Sitio · Estación Total',
      },
    ],
    highlights: [
      {
        title: 'Planos catastrales y deslindes',
        text: 'Delimitación de predios, subdivisiones, servidumbres de paso y expedientes para trámites notariales.',
      },
      {
        title: 'Curvas de nivel detalladas',
        text: 'Curvas cada 0.25 m a 0.50 m, construcciones existentes, registros de servicios, arbolado y escurrimientos.',
      },
    ],
    specs: [
      { label: 'Tolerancia H / V', value: '±2.0 mm', accent: true },
      { label: 'Formatos de entrega', value: 'DWG, DXF, PDF Firmado' },
      { label: 'Tiempo estimado', value: '3 – 5 días hábiles' },
      { label: 'Ideal para', value: 'Lotes privados y parques industriales' },
    ],
    primaryCta: { label: 'Solicitar cotización de topografía', to: ROUTES.quote },
    secondaryCta: {
      label: 'Ver página completa de Topografía',
      to: ROUTES.discipline('topografia'),
    },
    faqTitle: 'Preguntas Frecuentes — Topografía',
    faqs: [
      {
        question: '¿Qué documentos necesitan antes de visitar mi terreno?',
        answer:
          'Copia de escritura o clave catastral, ubicación aproximada en mapa y croquis previos si existen. Si la escrituración está en trámite, podemos levantar la ocupación física y cotejarla contra registro municipal.',
      },
      {
        question: '¿Sus planos de deslinde son válidos ante notario y municipio?',
        answer:
          'Sí. Cada plano catastral y topográfico se entrega firmado con coordenadas UTM oficiales y referencia geodésica aceptada por ayuntamientos y notarías.',
      },
      {
        question: '¿Colocan mojoneras físicas en los vértices del predio?',
        answer:
          'Sí. Instalamos mojoneras de concreto o varillas de acero señalizadas en cada vértice de colindancia para facilitar el cercado o inicio de obra.',
      },
    ],
  },
  {
    id: 'lidar',
    tabLabel: 'LiDAR UAV',
    icon: 'radar',
    eyebrow: '02 · LiDAR Aéreo y Fotogrametría',
    title: 'LiDAR UAV y cartografía de detalle',
    description:
      'Nuestros sensores LiDAR multi-retorno montados en dron penetran el dosel vegetal para capturar el terreno natural con más de 300 puntos por metro cuadrado, ideales para corredores comerciales, laderas y auditorías de movimiento de tierras.',
    images: [
      {
        src: STITCH_IMAGES.meridianCampus,
        alt: 'Complejo comercial de 42 hectáreas mapeado con LiDAR UAV',
        badge: 'Escaneo · Sitio Industrial 42 Hectáreas',
      },
      {
        src: STITCH_IMAGES.vistaVerde,
        alt: 'Ladera pronunciada levantada con curvas LiDAR cada 0.25 m',
        badge: 'MDT Terreno · Curvas cada 0.25 m',
      },
    ],
    highlights: [
      {
        title: 'MDT bajo vegetación',
        text: 'Nubes de puntos LAS/LAZ clasificadas separando vegetación, edificaciones y terreno natural para Civil 3D.',
      },
      {
        title: 'Auditoría de cortes y rellenos',
        text: 'Vuelos periódicos comparando niveles excavados contra proyecto para validar estimaciones de obra.',
      },
    ],
    specs: [
      { label: 'Densidad de nube', value: '300+ pts/m²', accent: true },
      { label: 'Formatos de entrega', value: 'LAS, LAZ, GeoTIFF, DWG' },
      { label: 'Tiempo estimado', value: '5 – 7 días hábiles' },
      { label: 'Control terrestre', value: 'Puntos de apoyo RTK-GNSS' },
    ],
    primaryCta: {
      label: 'Ver muestra en Visor 3D',
      to: ROUTES.viewer3d,
      dark: true,
      icon: 'view_in_ar',
    },
    faqTitle: 'Preguntas Frecuentes — LiDAR UAV',
    faqs: [
      {
        question: '¿Cuándo conviene LiDAR UAV frente a fotogrametría convencional?',
        answer:
          'La fotogrametría no atraviesa la vegetación. Cuando el predio tiene arbolado, maleza o barrancas, los pulsos láser LiDAR alcanzan el suelo real para obtener curvas y volúmenes confiables.',
      },
      {
        question: '¿Podemos importar sus nubes de puntos directo a Civil 3D o Revit?',
        answer:
          'Sí. Entregamos superficies TIN georreferenciadas, archivos LAS/LAZ y ortomosaicos listos para vincular en Autodesk Civil 3D, Revit o InfraWorks.',
      },
      {
        question: '¿Gestionan permisos de vuelo en zonas urbanas?',
        answer:
          'Sí. Nuestros operadores gestionan las autorizaciones aeronáuticas y perímetros de seguridad en sitio antes de cada vuelo.',
      },
    ],
  },
  {
    id: 'architecture',
    tabLabel: 'Arquitectura BIM',
    icon: 'architecture',
    eyebrow: '03 · Ingeniería Espacial y Arquitectura',
    title: 'Diseño arquitectónico y BIM',
    description:
      'Proyectamos complejos comerciales, naves industriales y residencias a la medida directamente sobre el levantamiento verificado del terreno, utilizando coordinación BIM LOD 350 para resolver estructura e instalaciones antes de construir.',
    images: [
      {
        src: STITCH_IMAGES.architectureStudio,
        alt: 'Planos arquitectónicos y revisión de modelo BIM 3D en estudio',
        badge: 'Estudio · BIM 3D Federado y Detalle',
      },
      {
        src: STITCH_IMAGES.vistaVerde,
        alt: 'Residencia moderna en ladera integrada a curvas de nivel',
        badge: 'Obra · Residencia Vista Verde',
      },
    ],
    highlights: [
      {
        title: 'Comercial y residencial',
        text: 'Planes maestros, naves logísticas, oficinas corporativas y casas habitación en ladera o entorno urbano.',
      },
      {
        title: 'BIM 3D sin interferencias',
        text: 'Modelos federados Revit/IFC con detección de cruces y cuantificación precisa de volúmenes de obra.',
      },
    ],
    specs: [
      { label: 'Nivel de detalle BIM', value: 'LOD 300 – 350', accent: true },
      { label: 'Formatos de entrega', value: 'RVT, IFC, DWG, PDF' },
      { label: 'Tiempo estimado', value: '3 – 6 semanas' },
      { label: 'Visualización', value: 'Modelo web 3D interactivo' },
    ],
    primaryCta: { label: 'Iniciar proyecto arquitectónico', to: ROUTES.quote },
    secondaryCta: {
      label: 'Ver página completa de Arquitectura',
      to: ROUTES.discipline('arquitectura'),
    },
    faqTitle: 'Preguntas Frecuentes — Arquitectura y BIM',
    faqs: [
      {
        question: '¿Qué ventaja tiene contratar topografía y arquitectura en un solo equipo?',
        answer:
          'Evita desfases de coordenadas o rediseños de cimentación. Nuestros arquitectos proyectan directamente sobre el modelo topográfico verificado desde el primer día.',
      },
      {
        question: '¿Puedo revisar mi proyecto en 3D antes de cerrar los planos ejecutivos?',
        answer:
          'Sí. Cada proyecto arquitectónico incluye revisiones en modelo 3D para validar integración al terreno, asoleamiento y proporciones espaciales.',
      },
      {
        question: '¿Coordinan planos estructurales y de instalaciones?',
        answer:
          'Sí. Federamos especialidades estructurales, eléctricas e hidráulicas dentro del entorno BIM para emitir un paquete constructivo unificado.',
      },
    ],
  },
  {
    id: 'permitting',
    tabLabel: 'Trazo y Gestoría',
    icon: 'fact_check',
    eyebrow: '04 · Ejecución en Campo y Gestoría',
    title: 'Trazo en obra y licencias municipales',
    description:
      'Conectamos el proyecto con la obra gestionando licencias de construcción, alineamientos y trazo en campo para zapatas, columnas, pernos de anclaje e infraestructura subterránea.',
    images: [
      {
        src: STITCH_IMAGES.totalStationField,
        alt: 'Trazo constructivo con estación total en obra comercial',
        badge: 'Obra Activa · Trazo de Ejes de Cimentación',
      },
      {
        src: STITCH_IMAGES.meridianCampus,
        alt: 'Complejo corporativo terminado tras gestión municipal',
        badge: 'Llave en Mano · Licencias y As-Built',
      },
    ],
    highlights: [
      {
        title: 'Trazo preciso en sitio',
        text: 'Límites de excavación, ejes estructurales, bancos de nivel y levantamientos finales as-built.',
      },
      {
        title: 'Gestoría integral',
        text: 'Expedientes arquitectónicos y estructurales firmados, uso de suelo y seguimiento ante municipio.',
      },
    ],
    specs: [
      { label: 'Movilización de brigada', value: 'Aviso 24 h', accent: true },
      { label: 'Control de ejes / plomo', value: '±1.5 mm' },
      { label: 'Respaldo', value: 'Planos sellados' },
      { label: 'Ideal para', value: 'Constructoras y desarrolladores' },
    ],
    primaryCta: { label: 'Programar brigada en campo', to: ROUTES.quote },
    faqTitle: 'Preguntas Frecuentes — Trazo y Gestoría',
    faqs: [
      {
        question: '¿En cuánto tiempo puede acudir una brigada de trazo a una obra activa?',
        answer:
          'En proyectos con iguala comercial y obras regionales, nuestras brigadas se movilizan en un plazo de 24 horas tras recibir coordenadas actualizadas.',
      },
      {
        question: '¿Realizan levantamientos as-built al concluir la construcción?',
        answer:
          'Sí. Entregamos planos as-built comparando losas, redes y restricciones ejecutadas contra el proyecto autorizado para cierre y terminación de obra.',
      },
      {
        question: '¿Pueden gestionar modificaciones de licencia si cambian condiciones en sitio?',
        answer:
          'Sí. Nuestra mesa de arquitectura y gestoría actualiza láminas y presenta las adecuaciones normativas ante la autoridad correspondiente.',
      },
    ],
  },
  {
    id: 'construction',
    tabLabel: 'Construcción',
    icon: 'engineering',
    eyebrow: '05 · Construcción y Supervisión Técnica',
    title: 'Construcción y supervisión de obra',
    description:
      'Supervisamos obra civil, ejecución estructural y avance de terracerías desde la excavación hasta la entrega final, combinando residencia de obra con verificación geométrica mediante estación total.',
    images: [
      {
        src: STITCH_IMAGES.constructionSupervision,
        alt: 'Ingeniero supervisando obra de concreto y acero',
        badge: 'Supervisión · Control Estructural y MEP',
      },
      {
        src: STITCH_IMAGES.totalStationField,
        alt: 'Estación total robótica verificando alineación de columnas',
        badge: 'Ejecución · Control de Ejes y Niveles',
      },
    ],
    highlights: [
      {
        title: 'Control estructural y civil',
        text: 'Revisión de armados, nivelación de losas y auditorías de tolerancia entre el modelo BIM y la obra.',
      },
      {
        title: 'Auditoría de terracerías y avance',
        text: 'Certificación semanal de volúmenes de corte y relleno, hitos de contratistas y cierre as-built.',
      },
    ],
    specs: [
      { label: 'Frecuencia de supervisión', value: 'Diaria / Semanal', accent: true },
      { label: 'Formatos de entrega', value: 'Bitácoras, DWG, PDF' },
      { label: 'Estándar', value: 'Control geodésico y documental' },
      { label: 'Ideal para', value: 'Obra comercial y llave en mano' },
    ],
    primaryCta: { label: 'Solicitar cotización de obra', to: ROUTES.quote },
    secondaryCta: {
      label: 'Ver página completa de Construcción',
      to: ROUTES.discipline('construccion'),
    },
    faqTitle: 'Preguntas Frecuentes — Construcción',
    faqs: [
      {
        question: '¿Ofrecen tanto construcción llave en mano como supervisión independiente?',
        answer:
          'Sí. Podemos ejecutar la obra completa en proyectos residenciales y comerciales o fungir como supervisión técnica independiente auditando a terceros.',
      },
      {
        question: '¿Cómo verifican que lo construido coincida con el modelo BIM?',
        answer:
          'Nuestros ingenieros realizan verificaciones con estación total y escaneo láser en hitos estructurales clave, superponiendo coordenadas as-built sobre el modelo Revit.',
      },
      {
        question: '¿Certifican volúmenes de terracerías antes de autorizar estimaciones?',
        answer:
          'Sí. Realizamos levantamientos periódicos con LiDAR UAV y GNSS para calcular metros cúbicos exactos de corte y relleno y emitir dictámenes firmados.',
      },
    ],
  },
];

export function ServicesCatalogPage() {
  const [activeTab, setActiveTab] = useState<ServiceTabId>('surveying');
  const activePanel = TAB_PANELS.find((p) => p.id === activeTab) || TAB_PANELS[0];

  let serviceCounter = 0;

  return (
    <Layout>
      {/* Page Header + Service Tabs Bar */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant pt-section-md pb-gutter-xl">
        <svg
          aria-hidden="true"
          viewBox="0 0 460 220"
          fill="none"
          className="pointer-events-none select-none absolute -top-4 -right-8 w-80 md:w-[460px] h-auto text-light-primary opacity-[0.06]"
        >
          <path d="M30 25C95 8 165 32 225 68C285 104 350 112 430 85" stroke="currentColor" strokeWidth="1.2" />
          <path d="M15 62C85 40 160 66 222 104C285 142 355 148 445 120" stroke="currentColor" strokeWidth="1" />
          <path d="M5 102C78 76 155 104 220 142C285 180 360 186 450 156" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Disciplinas Principales y Especificaciones Técnicas
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
              Capacidades en topografía y arquitectura
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Seleccione un servicio a continuación para consultar fotografía de campo, alcance
              técnico completo, tolerancias de entrega y preguntas frecuentes.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Disciplinas de servicio"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-sm pt-gutter-sm"
          >
            {TAB_PANELS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-between gap-gutter-sm rounded-md border px-gutter-md py-gutter-md text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 ${
                    isActive
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <span className="font-label text-label-lg whitespace-nowrap">{tab.tabLabel}</span>
                  <span
                    className={`material-symbols-outlined text-title-md shrink-0 ${
                      isActive ? '' : 'text-light-primary'
                    }`}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Tab Panel */}
      <section
        data-reveal
        className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant py-section-md bg-[radial-gradient(ellipse_at_top_right,rgba(14,77,72,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(184,86,26,0.08),transparent_55%)]"
      >
        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
          <div role="tabpanel" className="flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
              <div className="md:col-span-7 relative aspect-[16/10] rounded-md overflow-hidden bg-light-surface-container-lowest">
                <img
                  src={activePanel.images[0].src}
                  alt={activePanel.images[0].alt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  {activePanel.images[0].badge}
                </span>
              </div>
              <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto rounded-md overflow-hidden bg-light-surface-container-lowest">
                <img
                  src={activePanel.images[1].src}
                  alt={activePanel.images[1].alt}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  {activePanel.images[1].badge}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  {activePanel.eyebrow}
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  {activePanel.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {activePanel.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-light-outline-variant">
                  {activePanel.highlights.map((h) => (
                    <div key={h.title} className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-title-md text-light-on-surface">{h.title}</h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {h.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Especificaciones Técnicas
                </span>
                <dl className="flex flex-col divide-y divide-light-outline-variant">
                  {activePanel.specs.map((spec) => (
                    <div key={spec.label} className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                      <dt className="font-body text-body-sm text-light-on-surface-variant">
                        {spec.label}
                      </dt>
                      <dd
                        className={`font-mono text-mono-sm text-right tabular-nums ${
                          spec.accent ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link
                  to={activePanel.primaryCta.to}
                  className={`btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm rounded px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-state-change ${
                    activePanel.primaryCta.dark
                      ? 'bg-light-primary text-light-on-primary hover:opacity-90'
                      : 'bg-light-secondary text-light-on-secondary hover:bg-light-tertiary'
                  }`}
                >
                  {activePanel.primaryCta.icon && (
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {activePanel.primaryCta.icon}
                    </span>
                  )}
                  <span>{activePanel.primaryCta.label}</span>
                  {!activePanel.primaryCta.icon && (
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  )}
                </Link>
                {activePanel.secondaryCta && (
                  <Link
                    to={activePanel.secondaryCta.to}
                    className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-sm font-label text-label-md hover:border-light-primary transition-colors duration-state-change"
                  >
                    <span>{activePanel.secondaryCta.label}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      open_in_new
                    </span>
                  </Link>
                )}
              </div>
            </div>

            <div className="glass-light rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {activePanel.faqTitle}
                </h3>
                <span className="font-mono text-mono-sm text-light-secondary">
                  {activePanel.faqs.length} RESPUESTAS
                </span>
              </div>
              <div className="divide-y divide-light-outline-variant">
                {activePanel.faqs.map((faq, idx) => (
                  <details key={faq.question} open={idx === 0} className="py-gutter-md group">
                    <summary className="flex items-center justify-between gap-gutter-md cursor-pointer font-title text-title-md text-light-on-surface list-none">
                      <span>{faq.question}</span>
                      <span
                        className="material-symbols-outlined text-title-md text-light-secondary faq-chevron shrink-0"
                        aria-hidden="true"
                      >
                        expand_more
                      </span>
                    </summary>
                    <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-sm text-pretty">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Turnaround Matrix */}
      <section data-reveal className="bg-light-surface py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Entregables Estándar
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Formatos, tolerancias y tiempos de entrega
              </h2>
            </div>
            <Link
              to={ROUTES.viewer3d}
              className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:border-light-primary self-start"
            >
              <span>Abrir Visor 3D</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                view_in_ar
              </span>
            </Link>
          </div>

          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface">
                    Entregable
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface">
                    Formatos
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface">
                    Precisión
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface">
                    Tiempo estimado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                <tr>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                    Deslinde y levantamiento catastral
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant">
                    DWG, DXF, PDF Firmado
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary tabular-nums">
                    ±2.0 mm
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    3 – 5 días hábiles
                  </td>
                </tr>
                <tr>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                    Nube de puntos LiDAR UAV y MDT
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant">
                    LAS, LAZ, GeoTIFF, Civil 3D
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary tabular-nums">
                    ±15 mm
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    5 – 7 días hábiles
                  </td>
                </tr>
                <tr>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                    Modelo BIM 3D y planos de licencia
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant">
                    RVT, IFC, PDF Sellado
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-secondary tabular-nums">
                    LOD 350
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    3 – 6 semanas
                  </td>
                </tr>
                <tr>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                    Supervisión de obra y control As-Built
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant">
                    Bitácoras, DWG, PDF Sellado
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary tabular-nums">
                    ±1.5 mm
                  </td>
                  <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    Diaria / Semanal
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Official 12-Service Catalog (3 Categories) */}
      <section
        data-reveal
        id="catalogo-completo"
        className="bg-light-surface-container-low border-t border-light-outline-variant py-section-md"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Catálogo Oficial · 12 Servicios Especializados
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Soluciones por disciplina y alcance técnico
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Más de 10 años de experiencia y más de 200 proyectos entregados en 14 estados de
              México desde nuestra base en Naucalpan, Estado de México. Selecciona cualquier
              servicio para consultar su ficha técnica, metodología y entregables.
            </p>
          </div>

          {SERVICE_CATEGORIES.map((category) => (
            <div key={category.id} className="flex flex-col gap-gutter-lg">
              <div
                className={`flex items-center justify-between gap-gutter-md border-b-2 ${category.borderColorClass} pb-gutter-sm`}
              >
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {category.number} · {category.title}
                </h3>
                <span className="font-mono text-mono-sm text-light-secondary">
                  {category.countLabel}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg">
                {category.items.map((item) => {
                  serviceCounter += 1;
                  const numLabel = String(serviceCounter).padStart(2, '0');
                  return (
                    <article
                      key={item.slug}
                      className="border-b border-light-outline-variant pb-gutter-lg flex flex-col gap-gutter-sm"
                    >
                      <div className="flex items-baseline gap-gutter-sm">
                        <span
                          className="font-display text-headline-md text-light-primary/70 leading-none select-none tabular-nums"
                          aria-hidden="true"
                        >
                          {numLabel}
                        </span>
                        <h4 className="font-headline text-title-md text-light-on-surface">
                          {item.label}
                        </h4>
                      </div>
                      <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                        {item.summary}
                      </p>
                      <Link
                        to={ROUTES.serviceDetail(item.slug)}
                        className="mt-auto pt-gutter-xs inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                      >
                        <span>Ver servicio</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
