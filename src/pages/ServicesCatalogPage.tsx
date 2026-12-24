import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';

type ServiceTabId = 'surveying' | 'architecture' | 'construction';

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

interface DeliverableRow {
  entregable: string;
  formatos: string;
  precision: string;
  tiempo: string;
  secondaryAccent?: boolean;
}

interface ServicioCardCMS {
  _id: string;
  title: string;
  slug: string;
  categoria?: string;
  badge?: string;
  summary?: string;
  imagenUrl?: string;
  imagenAlt?: string;
}

export interface ServiciosCMS {
  headerTag?: string;
  headerTitulo?: string;
  headerDescripcion?: string;
  tabs?: Array<{
    id: string;
    tabLabel?: string;
    eyebrow?: string;
    title?: string;
    description?: string;
    imagen1?: any;
    imagen2?: any;
    badge1?: string;
    badge2?: string;
    highlights?: { title: string; text: string }[];
    specs?: { label: string; value: string; accent?: boolean }[];
    primaryCtaLabel?: string;
    secondaryCtaLabel?: string;
    faqTitle?: string;
    faqs?: { question: string; answer: string }[];
  }>;
  entregablesTag?: string;
  entregablesTitulo?: string;
  entregablesBtnVisor?: string;
  entregablesFilas?: DeliverableRow[];
  seo?: SanitySeoData;
}

interface ServiciosPageQueryResult {
  pagina: ServiciosCMS | null;
  servicios: ServicioCardCMS[];
}

const CATEGORY_LABELS: Record<string, string> = {
  topografia: 'Topografía',
  infraestructura: 'Infraestructura',
  arquitectura: 'Arquitectura',
};

const CATEGORY_ICONS: Record<string, string> = {
  topografia: 'terrain',
  infraestructura: 'engineering',
  arquitectura: 'architecture',
};

function getCategoryLabel(category?: string): string {
  if (!category) return 'Servicio';
  return CATEGORY_LABELS[category] ?? category;
}

const vacio = {
  eyebrow: '',
  title: '',
  description: '',
  faqTitle: '',
  highlights: [],
  specs: [],
  faqs: [],
  images: [
    { src: '', alt: '', badge: '' },
    { src: '', alt: '', badge: '' },
  ],
};

const TAB_PANELS: TabPanelData[] = [
  {
    ...vacio,
    id: 'surveying',
    tabLabel: 'Topografía',
    icon: 'my_location',
    primaryCta: { label: 'Solicitar cotización de topografía', to: ROUTES.quote },
    secondaryCta: {
      label: 'Ver servicios disponibles',
      to: '#catalogo-servicios',
    },
  },
  {
    ...vacio,
    id: 'architecture',
    tabLabel: 'Diseño Arquitectónico BIM',
    icon: 'architecture',
    primaryCta: { label: 'Iniciar proyecto arquitectónico', to: ROUTES.quote },
    secondaryCta: {
      label: 'Ver servicios disponibles',
      to: '#catalogo-servicios',
    },
  },
  {
    ...vacio,
    id: 'construction',
    tabLabel: 'Construcción',
    icon: 'engineering',
    primaryCta: { label: 'Solicitar cotización de obra', to: ROUTES.quote },
    secondaryCta: {
      label: 'Ver servicios disponibles',
      to: '#catalogo-servicios',
    },
  },
];

const SERVICIOS_PAGE_QUERY = `{
  "pagina": *[_type == "servicios"][0],
  "servicios": *[_type == "servicio" && defined(slug.current)] | order(title asc){
    _id,
    title,
    "slug": slug.current,
    categoria,
    badge,
    summary,
    "imagenUrl": imagenPrincipal.asset->url,
    "imagenAlt": imagenPrincipal.alt
  }
}`;

export function ServicesCatalogPage() {
  const [cms, setCms] = useState<ServiciosCMS | null>(null);
  const [services, setServices] = useState<ServicioCardCMS[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [servicesError, setServicesError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<ServiceTabId>('surveying');

  useEffect(() => {
    let cancelled = false;
    setLoadingServices(true);
    setServicesError(false);

    sanityClient
      .fetch<ServiciosPageQueryResult>(SERVICIOS_PAGE_QUERY)
      .then((data) => {
        if (cancelled) return;
        setCms(data?.pagina ?? null);
        setServices(Array.isArray(data?.servicios) ? data.servicios : []);
        setLoadingServices(false);
      })
      .catch((err) => {
        console.error('Error cargando servicios desde Sanity:', err);
        if (!cancelled) {
          setServicesError(true);
          setLoadingServices(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const mergedPanels: TabPanelData[] = TAB_PANELS.map((basePanel) => {
    const override = cms?.tabs?.find((t) => t.id === basePanel.id);
    if (!override) return basePanel;

    return {
      ...basePanel,
      tabLabel: override.tabLabel ?? basePanel.tabLabel,
      eyebrow: override.eyebrow ?? basePanel.eyebrow,
      title: override.title ?? basePanel.title,
      description: override.description ?? basePanel.description,
      images: [
        {
          src: override.imagen1 ? urlFor.image(override.imagen1).width(1200).url() : '',
          alt: override.title ?? basePanel.tabLabel,
          badge: override.badge1 ?? '',
        },
        {
          src: override.imagen2 ? urlFor.image(override.imagen2).width(1200).url() : '',
          alt: override.title ?? basePanel.tabLabel,
          badge: override.badge2 ?? '',
        },
      ],
      highlights: override.highlights?.length ? override.highlights : basePanel.highlights,
      specs: override.specs?.length ? override.specs : basePanel.specs,
      primaryCta: {
        ...basePanel.primaryCta,
        label: override.primaryCtaLabel ?? basePanel.primaryCta.label,
      },
      secondaryCta: basePanel.secondaryCta,
      faqTitle: override.faqTitle ?? basePanel.faqTitle,
      faqs: override.faqs?.length ? override.faqs : basePanel.faqs,
    };
  });


  const activePanel = mergedPanels.find((p) => p.id === activeTab) || mergedPanels[0];
  const activeTabNumber = String(mergedPanels.findIndex((panel) => panel.id === activeTab) + 1).padStart(2, '0');

  const categoryFilters = Array.from(
    new Set(
      services
        .map((s) => s.categoria)
        .filter((c): c is string => Boolean(c))
    )
  );

  const filteredServices =
    selectedCategory === 'all'
      ? services
      : services.filter((s) => s.categoria === selectedCategory);

  return (
    <Layout
      seo={cms?.seo}
      seoTitle="Servicios — Topografía & Arquitectura QC"
      seoDescription={cms?.headerDescripcion}
    >
      {/* 01 / CABECERA + PESTAÑAS DE DISCIPLINA */}
      <section
  id="servicios-tabs"
  className="relative hero-atmo-bg overflow-hidden border-b border-light-tertiary/20"
>
  <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 pt-10 pb-10 lg:pt-14 lg:pb-12 flex flex-col gap-gutter-xl">

    <div className="flex flex-col gap-gutter-md max-w-3xl">
      <div className="inline-flex items-center gap-2.5">
        <span
          className="w-4 h-1 bg-light-secondary inline-block"
          aria-hidden="true"
        />

        <span className="font-label text-[11px] font-medium tracking-widest text-light-secondary uppercase">
          01 / {cms?.headerTag ?? 'SERVICIOS TÉCNICOS'}
        </span>
      </div>

      <h1 className="hero-display-h1 font-display font-semibold text-[clamp(1.45rem,2.6vw,2.15rem)] text-light-primary text-balance">
        {cms?.headerTitulo ?? 'Servicios de topografía y arquitectura'}
      </h1>

      <p className="font-body text-[15px] leading-relaxed text-light-primary/85 max-w-[650px] text-pretty">
        {cms?.headerDescripcion ??
          'Soluciones técnicas para proyectos de topografía, arquitectura y control de obra.'}
      </p>
    </div>

    {/* Tablist 0px dividido por 1px hairline */}
    <div
      role="tablist"
      aria-label="Categorías de servicio"
      className="grid grid-cols-1 sm:grid-cols-3 border border-light-tertiary/25 divide-y sm:divide-y-0 sm:divide-x divide-light-tertiary/25 bg-light-surface/70"
    >
      {mergedPanels.map((tab, index) => {
        const isActive = tab.id === activeTab;
        const num = String(index + 1).padStart(2, '0');

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-btn-${num}`}
            aria-selected={isActive}
            aria-controls={`panel-${num}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => {
              const nextIndex =
                event.key === 'ArrowRight'
                  ? (index + 1) % mergedPanels.length
                  : event.key === 'ArrowLeft'
                    ? (index - 1 + mergedPanels.length) % mergedPanels.length
                    : event.key === 'Home'
                      ? 0
                      : event.key === 'End'
                        ? mergedPanels.length - 1
                        : -1;
              if (nextIndex < 0) return;

              event.preventDefault();
              setActiveTab(mergedPanels[nextIndex].id);
              const tabs = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                '[role="tab"]'
              );
              tabs?.[nextIndex]?.focus();
            }}
            className={`qc-tab-btn flex items-center justify-between gap-gutter-md px-5 py-gutter-md text-left transition-colors cursor-pointer ${
              isActive
                ? 'bg-light-primary text-light-surface border-b-2 border-light-secondary'
                : 'bg-transparent text-light-primary hover:bg-light-surface-variant/60 border-b-2 border-transparent'
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-secondary`}
          >
            <div className="flex flex-col gap-0.5">
              <span
                className={`font-label text-[10px] tracking-widest uppercase ${
                  isActive
                    ? 'text-qc-crimson-light'
                    : 'text-light-tertiary'
                }`}
              >
                DISCIPLINA {num}
              </span>

              <span className="font-body text-[14px] font-semibold">
                {tab.tabLabel}
              </span>
            </div>

            <span
              className={`material-symbols-outlined text-[20px] shrink-0 ${
                isActive
                  ? 'text-qc-crimson-light'
                  : 'text-light-tertiary'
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

      {/* 02 / PANEL ACTIVO DE PESTAÑA */}
      <section
        data-reveal
        className="relative bg-light-surface-variant border-b border-light-tertiary/20 py-12 lg:py-section"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10">
          <div
            role="tabpanel"
            id={`panel-${activeTabNumber}`}
            aria-labelledby={`tab-btn-${activeTabNumber}`}
            tabIndex={0}
            className="flex flex-col gap-10"
          >
            {/* Imágenes con retículas de esquina */}
            {activePanel.images.some((image) => image.src) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
                <div className="md:col-span-7 group relative aspect-[16/10] overflow-hidden bg-light-primary border border-light-tertiary/30 flex items-center justify-center">
                  {activePanel.images[0].src && (
                    <img
                      src={activePanel.images[0].src}
                      alt={activePanel.images[0].alt}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-light-surface/80" aria-hidden="true" />
                  <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-light-surface/80" aria-hidden="true" />
                  {activePanel.images[0].badge && (
                    <span className="absolute bottom-3 left-3 bg-light-primary/90 border-l-2 border-light-secondary px-3 py-1.5 font-label text-[10px] tracking-widest text-light-surface uppercase">
                      {activePanel.images[0].badge}
                    </span>
                  )}
                </div>

                <div className="md:col-span-5 group relative aspect-[16/10] md:aspect-auto overflow-hidden bg-light-primary border border-light-tertiary/30 flex items-center justify-center">
                  {activePanel.images[1].src && (
                    <img
                      src={activePanel.images[1].src}
                      alt={activePanel.images[1].alt}
                      width={1280}
                      height={800}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t border-l border-light-surface/80" aria-hidden="true" />
                  <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b border-r border-light-surface/80" aria-hidden="true" />
                  {activePanel.images[1].badge && (
                    <span className="absolute bottom-3 left-3 bg-light-primary/90 border-l-2 border-light-secondary px-3 py-1.5 font-label text-[10px] tracking-widest text-light-surface uppercase">
                      {activePanel.images[1].badge}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Información + Especificaciones */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7 flex flex-col gap-5">
                {activePanel.eyebrow && (
                  <span className="font-label text-[11px] font-medium tracking-widest text-light-secondary uppercase">
                    {activePanel.eyebrow}
                  </span>
                )}
                <h2 className="qc-title-bar-3px font-display font-semibold text-[clamp(1.25rem,2vw,1.7rem)] text-light-primary text-balance">
                  {activePanel.title}
                </h2>
                <p className="font-body text-[15px] leading-relaxed text-light-primary/85 text-pretty">
                  {activePanel.description}
                </p>

                {activePanel.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-5 border-t border-light-tertiary/25">
                    {activePanel.highlights.map((h, idx) => (
                      <div
                        key={`${h.title}-${idx}`}
                        className={`flex flex-col gap-1.5 ${
                          idx % 2 === 1 ? 'sm:border-l sm:border-light-tertiary/20 sm:pl-gutter-lg' : ''
                        }`}
                      >
                        <h3 className="font-body font-semibold text-[15px] text-light-primary">
                          {h.title}
                        </h3>
                        <p className="font-body text-[13px] leading-relaxed text-light-on-surface-variant text-pretty">
                          {h.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-light-tertiary/25 lg:pl-gutter-xl flex flex-col gap-5">
                {activePanel.specs.length > 0 && (
                  <>
                    <div className="flex items-center justify-between border-b border-light-primary pb-gutter-sm">
                      <span className="font-label text-[11px] font-medium tracking-widest text-light-secondary uppercase">
                        ESPECIFICACIONES TÉCNICAS
                      </span>
                      <span className="font-label text-[10px] text-light-tertiary uppercase">
                        DATOS
                      </span>
                    </div>
                    <dl className="flex flex-col divide-y divide-light-tertiary/20">
                      {activePanel.specs.map((spec, idx) => (
                        <div key={`${spec.label}-${idx}`} className="py-3 flex items-center justify-between gap-gutter-md">
                          <dt className="font-body text-[13px] text-light-on-surface-variant">
                            {spec.label}
                          </dt>
                          <dd
                            className={`font-label text-[13px] text-right tabular-nums ${
                              spec.accent ? 'font-medium text-light-secondary' : 'text-light-primary'
                            }`}
                          >
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}

                <div className="flex flex-col gap-2.5 pt-gutter-sm">
                  <Link
                    to={activePanel.primaryCta.to}
                    className={`inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-light-surface font-body text-[14px] font-semibold tracking-tight transition-colors ${
                      activePanel.primaryCta.dark
                        ? 'bg-light-primary hover:bg-qc-navy-mid'
                        : 'btn-qc-crimson'
                    }`}
                  >
                    {activePanel.primaryCta.icon && (
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {activePanel.primaryCta.icon}
                      </span>
                    )}
                    <span>{activePanel.primaryCta.label}</span>
                    {!activePanel.primaryCta.icon && (
                      <span className="font-label text-[14px]" aria-hidden="true">→</span>
                    )}
                  </Link>

                  {activePanel.secondaryCta &&
                    (activePanel.secondaryCta.to.startsWith('#') ? (
                      <a
                        href={activePanel.secondaryCta.to}
                        className="inline-flex items-center justify-center gap-gutter-sm border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-surface px-5 py-3 font-body text-[13px] font-semibold transition-colors"
                      >
                        <span>{activePanel.secondaryCta.label}</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_downward
                        </span>
                      </a>
                    ) : (
                      <Link
                        to={activePanel.secondaryCta.to}
                        className="inline-flex items-center justify-center gap-gutter-sm border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-surface px-5 py-3 font-body text-[13px] font-semibold transition-colors"
                      >
                        <span>{activePanel.secondaryCta.label}</span>
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            </div>

            {/* Acordeón de preguntas */}
            {activePanel.faqs.length > 0 && (
              <div className="border-t border-light-tertiary/25 pt-gutter-xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between border-b border-light-tertiary/25 pb-3">
                  <h3 className="font-display font-semibold text-[16px] text-light-primary">
                    {activePanel.faqTitle}
                  </h3>
                  <span className="font-label text-[11px] text-light-secondary uppercase">
                    {activePanel.faqs.length} ELEMENTOS
                  </span>
                </div>
                <div className="divide-y divide-light-tertiary/20">
                  {activePanel.faqs.map((faq, idx) => (
                    <details key={`${faq.question}-${idx}`} open={idx === 0} className="py-gutter-md group">
                      <summary className="flex items-center justify-between gap-gutter-md cursor-pointer font-body font-semibold text-[15px] text-light-primary list-none">
                        <span>{faq.question}</span>
                        <span
                          className="material-symbols-outlined text-[20px] text-light-secondary faq-chevron shrink-0 transition-transform duration-200 group-open:rotate-180"
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </summary>
                      <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant pt-2.5 max-w-3xl text-pretty">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 mt-12">
          <div className="h-2.5 w-full qc-escalimetro border-t border-light-tertiary/25" aria-hidden="true" />
        </div>
      </section>

      {/* 03 / CATÁLOGO DE SERVICIOS DESDE SANITY */}
      <section
        id="catalogo-servicios"
        data-reveal
        style={{ background: 'linear-gradient(180deg, #13293F 0%, #1F3F5E 100%)' }}
        className="relative text-light-surface border-b border-light-surface/15 py-14 lg:py-20 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-4 h-1 bg-qc-crimson-light inline-block" aria-hidden="true" />
                <span className="font-label text-[11px] font-medium tracking-widest text-qc-crimson-light uppercase">
                  02 / CATÁLOGO PRINCIPAL
                </span>
              </div>
              <h2 className="font-display font-semibold text-[clamp(1.35rem,2.2vw,1.9rem)] text-light-surface text-balance">
                Explora cada servicio a detalle
              </h2>
            </div>

            {categoryFilters.length > 1 && (
              <div className="flex flex-wrap gap-gutter-sm" role="group" aria-label="Filtrar servicios">
                <button
                  type="button"
                  aria-pressed={selectedCategory === 'all'}
                  onClick={() => setSelectedCategory('all')}
                  className={`px-gutter-md py-gutter-sm border font-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    selectedCategory === 'all'
                      ? 'border-light-secondary bg-light-secondary text-light-surface'
                      : 'border-light-surface/25 bg-transparent text-qc-mist hover:border-light-surface'
                  }`}
                >
                  Todos
                </button>
                {categoryFilters.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-gutter-md py-gutter-sm border font-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      selectedCategory === cat
                        ? 'border-light-secondary bg-light-secondary text-light-surface'
                        : 'border-light-surface/25 bg-transparent text-qc-mist hover:border-light-surface'
                    }`}
                  >
                    {getCategoryLabel(cat)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loadingServices ? (
            <div role="status" aria-label="Cargando servicios" className="grid grid-cols-1 md:grid-cols-2 border-t border-light-surface/20 animate-pulse">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`border-b border-light-surface/20 py-gutter-xl flex flex-col gap-gutter-md ${
                    i % 2 === 0 ? 'md:border-r md:pr-gutter-xl' : 'md:pl-gutter-xl'
                  }`}
                >
                  <div className="aspect-[16/10] bg-light-primary/60 border border-light-surface/10" />
                  <div className="h-3 w-24 bg-light-surface/15" />
                  <div className="h-5 w-3/4 bg-light-surface/15" />
                  <div className="h-4 w-full bg-light-surface/10" />
                </div>
              ))}
            </div>
          ) : servicesError ? (
            <div className="border border-light-surface/20 bg-light-primary/60 p-10 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-[40px] text-qc-crimson-light" aria-hidden="true">
                cloud_off
              </span>
              <h3 className="font-display font-semibold text-[18px] text-light-surface">
                No pudimos cargar los servicios
              </h3>
              <p className="font-body text-[14px] text-qc-mist/80 max-w-md">
                Los servicios no están disponibles en este momento. Inténtalo de nuevo en unos instantes.
              </p>
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="inline-flex min-h-11 items-center justify-center border border-light-surface/50 px-gutter-lg py-gutter-sm font-label text-label-lg text-light-surface hover:bg-light-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                Intentar de nuevo
              </button>
            </div>
          ) : filteredServices.length > 0 ? (
            <div
              id="catalog-grid"
              className="grid grid-cols-1 md:grid-cols-2 border-t border-light-surface/20"
            >
              {filteredServices.map((srv, idx) => (
                <article
                  key={srv._id || srv.slug}
                  data-category={srv.categoria}
                  className={`group border-b border-light-surface/20 py-gutter-xl flex flex-col justify-between gap-5 ${
                    idx % 2 === 0 ? 'md:border-r md:pr-gutter-xl' : 'md:pl-gutter-xl'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="relative aspect-[16/10] bg-light-primary border border-light-surface/20 overflow-hidden flex items-center justify-center">
                      {srv.imagenUrl ? (
                        <img
                          src={srv.imagenUrl}
                          alt={srv.imagenAlt ?? srv.title}
                          width={1280}
                          height={800}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span
                          className="material-symbols-outlined text-[48px] text-light-surface/30"
                          aria-hidden="true"
                        >
                          {(srv.categoria && CATEGORY_ICONS[srv.categoria]) || 'design_services'}
                        </span>
                      )}
                      <div className="pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-light-surface/80" aria-hidden="true" />
                      <div className="pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b border-r border-light-surface/80" aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-label text-[10px] tracking-widest text-qc-crimson-light uppercase">
                        {srv.badge ?? getCategoryLabel(srv.categoria)}
                      </span>
                      <h3 className="font-display font-semibold text-[17px] leading-snug text-light-surface group-hover:text-qc-crimson-light transition-colors text-balance">
                        {srv.title}
                      </h3>
                      {srv.summary && (
                        <p className="font-body text-[14px] leading-relaxed text-qc-mist/80 text-pretty line-clamp-3">
                          {srv.summary}
                        </p>
                      )}
                    </div>
                  </div>
                  <Link
                    to={ROUTES.serviceDetail(srv.slug)}
                    className="qc-link-anim qc-link-anim-light font-label text-[11px] uppercase tracking-wider text-light-surface w-fit"
                  >
                    <span>Ver detalle</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-light-surface/20 bg-light-primary/60 p-10 text-center flex flex-col items-center gap-3">
              <span className="material-symbols-outlined text-[40px] text-qc-mist/60" aria-hidden="true">
                inventory_2
              </span>
              <h3 className="font-display font-semibold text-[18px] text-light-surface">
                Aún no hay servicios publicados en Sanity
              </h3>
              <p className="font-body text-[14px] text-qc-mist/80 max-w-md">
                Verifica que existan documentos de tipo <code>servicio</code> con <code>slug</code> y que estén publicados (no en borrador).
              </p>
            </div>
          )}
        </div>
      </section>


      {/* 04 / BANDA ROJA CARMESÍ DE LLAMADA A LA ACCIÓN */}
      <section
        id="cotizar-servicios"
        style={{ background: 'linear-gradient(135deg, #A8172E 0%, #731021 100%)' }}
        className="relative overflow-hidden text-light-surface py-12 lg:py-section scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-xl">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-[11px] font-medium tracking-widest text-light-surface/90 uppercase">
              COTIZACIÓN TÉCNICA
            </span>
            <h2 className="font-display font-semibold text-[clamp(1.3rem,2.1vw,1.8rem)] text-light-surface text-balance">
              ¿Necesitas una propuesta para tu proyecto?
            </h2>
            <p className="font-body text-[15px] leading-relaxed text-light-surface/90 text-pretty">
              Compártenos la ubicación, el alcance y las fechas estimadas para preparar un presupuesto detallado.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link
              to={ROUTES.quote}
              className="inline-flex items-center gap-3 px-gutter-lg py-gutter-md border border-light-surface text-light-surface hover:bg-light-surface hover:text-qc-burgundy-deep font-body text-[14px] font-semibold tracking-wide transition-colors"
            >
              <span>Solicitar cotización</span>
              <span className="font-label text-[15px]" aria-hidden="true">→</span>
            </Link>
            <Link
              to={ROUTES.viewer3d}
              className="inline-flex items-center gap-gutter-sm px-5 py-gutter-md border border-light-surface/35 text-light-surface hover:border-light-surface font-label text-[13px] transition-colors"
            >
              <span>Ver Visor 3D</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}