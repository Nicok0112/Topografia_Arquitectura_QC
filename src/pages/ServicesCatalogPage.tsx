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

// Los textos de cada pestaña se capturan en Sanity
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
  }, []);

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
  const deliverables = cms?.entregablesFilas ?? [];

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
              {cms?.headerTag}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
              {cms?.headerTitulo}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {cms?.headerDescripcion}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Categorías de servicio"
            className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm pt-gutter-sm"
          >
            {mergedPanels.map((tab) => {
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
            {activePanel.images.some((image) => image.src) && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
                <div className="md:col-span-7 relative aspect-[16/10] rounded-md overflow-hidden bg-light-surface-container-lowest">
                  {activePanel.images[0].src && (
                    <img
                      src={activePanel.images[0].src}
                      alt={activePanel.images[0].alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {activePanel.images[0].badge && (
                    <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                      {activePanel.images[0].badge}
                    </span>
                  )}
                </div>
                <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto rounded-md overflow-hidden bg-light-surface-container-lowest">
                  {activePanel.images[1].src && (
                    <img
                      src={activePanel.images[1].src}
                      alt={activePanel.images[1].alt}
                      className="w-full h-full object-cover"
                    />
                  )}
                  {activePanel.images[1].badge && (
                    <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                      {activePanel.images[1].badge}
                    </span>
                  )}
                </div>
              </div>
            )}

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

                {activePanel.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-md border-t border-light-outline-variant">
                    {activePanel.highlights.map((h, idx) => (
                      <div key={`${h.title}-${idx}`} className="flex flex-col gap-gutter-xs">
                        <h3 className="font-headline text-title-md text-light-on-surface">{h.title}</h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                          {h.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                {activePanel.specs.length > 0 && (
                  <>
                    <span className="font-mono text-mono-sm text-light-secondary uppercase">
                      Especificaciones Técnicas
                    </span>
                    <dl className="flex flex-col divide-y divide-light-outline-variant">
                      {activePanel.specs.map((spec, idx) => (
                        <div key={`${spec.label}-${idx}`} className="py-gutter-sm flex items-center justify-between gap-gutter-md">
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
                  </>
                )}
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
                {activePanel.secondaryCta &&
                  (activePanel.secondaryCta.to.startsWith('#') ? (
                    <a
                      href={activePanel.secondaryCta.to}
                      className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-sm font-label text-label-md hover:border-light-primary transition-colors duration-state-change"
                    >
                      <span>{activePanel.secondaryCta.label}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_downward
                      </span>
                    </a>
                  ) : (
                    <Link
                      to={activePanel.secondaryCta.to}
                      className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-sm font-label text-label-md hover:border-light-primary transition-colors duration-state-change"
                    >
                      <span>{activePanel.secondaryCta.label}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                  ))}
              </div>
            </div>

            {activePanel.faqs.length > 0 && (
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
                    <details key={`${faq.question}-${idx}`} open={idx === 0} className="py-gutter-md group">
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
            )}
          </div>
        </div>
      </section>

      {/* Catálogo completo de servicios desde Sanity */}
      <section
        id="catalogo-servicios"
        data-reveal
        className="bg-light-surface border-b border-light-outline-variant py-section-md scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Catálogo de servicios
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Explora cada servicio a detalle
              </h2>
            </div>

            {categoryFilters.length > 1 && (
              <div className="flex flex-wrap gap-gutter-xs" role="group" aria-label="Filtrar servicios">
                <button
                  type="button"
                  aria-pressed={selectedCategory === 'all'}
                  onClick={() => setSelectedCategory('all')}
                  className={`rounded-full border px-gutter-md py-gutter-xs font-label text-label-md transition-colors ${
                    selectedCategory === 'all'
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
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
                    className={`rounded-full border px-gutter-md py-gutter-xs font-label text-label-md transition-colors ${
                      selectedCategory === cat
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {getCategoryLabel(cat)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loadingServices ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg animate-pulse">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-lg border border-light-outline-variant bg-light-surface-container-low overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-light-surface-container-lowest" />
                  <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="h-3 w-24 rounded bg-light-surface-container-lowest" />
                    <div className="h-6 w-3/4 rounded bg-light-surface-container-lowest" />
                    <div className="h-4 w-full rounded bg-light-surface-container-lowest" />
                  </div>
                </div>
              ))}
            </div>
          ) : servicesError ? (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-display-md text-light-secondary" aria-hidden="true">
                cloud_off
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                No pudimos cargar los servicios
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                Revisa la consola del navegador (F12) para ver el detalle de la consulta a Sanity.
              </p>
            </div>
          ) : filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {filteredServices.map((srv) => (
                <Link
                  key={srv._id || srv.slug}
                  to={ROUTES.serviceDetail(srv.slug)}
                  className="group glass-light rounded-lg overflow-hidden border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col shadow-sm"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-center">
                    {srv.imagenUrl ? (
                      <img
                        src={srv.imagenUrl}
                        alt={srv.imagenAlt ?? srv.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span
                        className="material-symbols-outlined text-5xl text-light-primary/40"
                        aria-hidden="true"
                      >
                        {(srv.categoria && CATEGORY_ICONS[srv.categoria]) || 'design_services'}
                      </span>
                    )}
                  </div>
                  <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-light-secondary uppercase">
                        {srv.badge ?? getCategoryLabel(srv.categoria)}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors text-balance">
                        {srv.title}
                      </h3>
                      {srv.summary && (
                        <p className="font-body text-body-sm text-light-on-surface-variant text-pretty line-clamp-3">
                          {srv.summary}
                        </p>
                      )}
                    </div>
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary">
                      <span>Ver servicio</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-display-md text-light-primary/60" aria-hidden="true">
                inventory_2
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Aún no hay servicios publicados en Sanity
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
                Verifica que existan documentos de tipo <code>servicio</code> con <code>slug</code> y que estén publicados (no en borrador).
              </p>
              <Link
                to={ROUTES.quote}
                className="mt-gutter-xs inline-flex items-center gap-gutter-xs rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-md hover:bg-light-tertiary transition-colors"
              >
                <span>Solicitar cotización</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Deliverables & Turnaround Matrix */}
      {deliverables.length > 0 && (
        <section data-reveal className="bg-light-surface-container-low py-section-md">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  {cms?.entregablesTag}
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  {cms?.entregablesTitulo}
                </h2>
              </div>
              <Link
                to={ROUTES.viewer3d}
                className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:border-light-primary self-start"
              >
                <span>{cms?.entregablesBtnVisor ?? 'Abrir Visor 3D'}</span>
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
                  {deliverables.map((row, idx) => (
                    <tr key={`${row.entregable}-${idx}`}>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                        {row.entregable}
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant">
                        {row.formatos}
                      </td>
                      <td
                        className={`px-gutter-lg py-gutter-md font-mono text-mono-sm tabular-nums ${
                          row.secondaryAccent ? 'text-light-secondary' : 'text-light-primary'
                        }`}
                      >
                        {row.precision}
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums">
                        {row.tiempo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}