import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { TopographicBackdrop } from '../components/TopographicBackdrop';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';

export type ProjectCategory = 'commercial' | 'residential' | 'surveying';

type FilterValue = 'all' | ProjectCategory;

interface ProyectosPageCMS {
  headerTag?: string;
  headerTitulo?: string;
  headerDescripcion?: string;
  seo?: SanitySeoData;
}

interface ProyectoCMS {
  _id: string;
  title: string;
  slug: { current: string };
  number?: string;
  orden?: number;
  category: ProjectCategory;
  layoutStyle?: 'card' | 'hero-top' | 'hero-bottom';
  categoryLabel?: string;
  metricsLabel?: string;
  badgeText?: string;
  coordinatesBadge?: string;
  subtitle?: string;
  description: string;
  image?: any;
  imageAlt?: string;
  tieneFichaCompleta?: boolean;
  viewerProjectParam?: string;
}

const FILTERS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'Todos los proyectos' },
  { id: 'commercial', label: 'Comercial' },
  { id: 'residential', label: 'Residencial' },
  { id: 'surveying', label: 'Solo Topografía' },
];

const PROYECTOS_QUERY = `*[_type == "proyecto"] | order(orden asc, number asc)`;
const PROYECTOS_PAGE_QUERY = `*[_type == "proyectosPage"][0]`;

export function ProjectsPortfolioPage() {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [cmsProjects, setCmsProjects] = useState<ProyectoCMS[]>([]);
  const [pageCms, setPageCms] = useState<ProyectosPageCMS | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFetchError(false);
    Promise.all([
      sanityClient.fetch<ProyectoCMS[]>(PROYECTOS_QUERY),
      sanityClient.fetch<ProyectosPageCMS | null>(PROYECTOS_PAGE_QUERY),
    ])
      .then(([projectsData, pageData]) => {
        if (!cancelled) {
          setCmsProjects(projectsData ?? []);
          setPageCms(pageData ?? null);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Error cargando proyectos desde Sanity:', err);
        if (!cancelled) {
          setFetchError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const normalizedCms = cmsProjects.map((p) => ({
    id: p.slug?.current || p._id,
    slug: p.slug?.current || p._id,
    number: p.number ?? '00',
    category: p.category,
    layoutStyle: p.layoutStyle ?? 'card',
    categoryLabel: p.categoryLabel ?? '',
    metricsLabel: p.metricsLabel ?? '',
    badgeText: p.badgeText ?? p.title,
    coordinatesBadge: p.coordinatesBadge,
    title: p.title,
    subtitle: p.subtitle ?? '',
    description: p.description,
    image: p.image
      ? urlFor.image(p.image).width(1400).url()
      : p.category === 'residential'
        ? STITCH_IMAGES.vistaVerde
        : p.category === 'surveying'
          ? STITCH_IMAGES.surveyingField
          : STITCH_IMAGES.meridianCampus,
    imageAlt: p.imageAlt ?? p.title,
    tieneFichaCompleta: p.tieneFichaCompleta ?? true,
    viewerProjectParam: p.viewerProjectParam,
  }));

  const allProjects = normalizedCms;

  const visibleProjects =
    filter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.category === filter);

  return (
    <Layout
      seo={pageCms?.seo}
      seoTitle="Proyectos — Topografía & Arquitectura QC"
      seoDescription={pageCms?.headerDescripcion}
    >
      <section className="relative overflow-hidden bg-light-primary text-light-on-primary">
        <TopographicBackdrop tone="dark" />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 max-w-4xl flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="w-4 h-1 bg-light-secondary" aria-hidden="true" />
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  {pageCms?.headerTag ?? 'Obra Seleccionada · Más de 200 Proyectos'}
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance max-w-4xl">
                {pageCms?.headerTitulo ?? 'Portafolio de proyectos y casos de campo'}
              </h1>
              <p className="font-body text-body-lg leading-relaxed text-light-on-primary/80 max-w-3xl text-pretty">
                {pageCms?.headerDescripcion ??
                  'Explore proyectos recientes de infraestructura comercial, logística industrial y arquitectura residencial desarrollados por nuestro equipo de topografía y diseño.'}
              </p>
            </div>

            <figure className="lg:col-span-6 relative aspect-[4/3] w-full overflow-hidden border border-light-on-primary/20 bg-light-primary">
              <img
                src={STITCH_IMAGES.surveyingField}
                alt="Equipo de topografía realizando mediciones con estación total en una obra."
                width={1600}
                height={1200}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-primary/45 via-transparent to-transparent"
                aria-hidden="true"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 640 480"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <path
                  d="M-20 344C70 308 126 355 218 326C309 298 384 282 473 316C550 346 605 344 670 303"
                  pathLength="101"
                  stroke="#F78596"
                  strokeWidth="1.6"
                  className="svg-contour-1"
                />
                <path
                  d="M-20 386C76 349 135 396 228 368C320 340 392 324 482 358C556 386 610 386 670 345"
                  pathLength="101"
                  stroke="white"
                  strokeOpacity="0.8"
                  strokeWidth="1.2"
                  className="svg-contour-2"
                />
                <path
                  d="M-20 428C82 390 144 438 239 410C331 383 403 366 491 400C566 428 616 428 670 387"
                  pathLength="101"
                  stroke="white"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                  className="svg-contour-2"
                />
              </svg>
            </figure>
          </div>

          <div className="mt-gutter-xl border-t border-light-on-primary/20 pt-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-primary/70 uppercase">
              Explora por categoría
            </span>
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filtrar proyectos por categoría"
            >
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`min-h-11 whitespace-nowrap border px-gutter-md py-gutter-sm font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary ${
                      active
                        ? 'border-light-secondary bg-light-secondary text-light-on-primary'
                        : 'border-light-on-primary/30 bg-transparent text-light-on-primary hover:bg-light-on-primary/10'
                    }`}
                  >
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        data-reveal
        className="relative overflow-hidden bg-light-surface py-section"
      >
        <TopographicBackdrop />
        <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-gutter-xl gap-y-section items-stretch">
          {loading && (
            <div role="status" aria-label="Cargando proyectos" className="md:col-span-2 xl:col-span-3 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-gutter-xl gap-y-section-sm animate-pulse">
              {[0, 1, 2].map((item) => (
                <div key={item} className="flex flex-col gap-gutter-md">
                  <div className="aspect-[4/3] w-full bg-light-surface-variant" />
                  <div className="h-7 w-3/4 bg-light-surface-variant" />
                  <div className="h-4 w-full bg-light-surface-variant" />
                  <div className="h-4 w-5/6 bg-light-surface-variant" />
                </div>
              ))}
            </div>
          )}

          {!loading && fetchError && (
            <div className="md:col-span-2 xl:col-span-3 border border-light-surface-variant bg-light-surface-variant/50 px-gutter-lg py-section text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[40px] text-light-secondary" aria-hidden="true">
                cloud_off
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                No pudimos cargar los proyectos
              </h2>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant max-w-xl text-pretty">
                Los proyectos no están disponibles en este momento. Inténtalo de nuevo en unos instantes.
              </p>
              <button
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
                className="inline-flex min-h-11 items-center justify-center border border-light-primary bg-light-primary px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-primary hover:bg-light-secondary hover:border-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Intentar de nuevo
              </button>
            </div>
          )}

          {!loading && !fetchError && visibleProjects.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3 border border-light-surface-variant bg-light-surface-variant/50 px-gutter-lg py-section text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[40px] text-light-secondary" aria-hidden="true">
                architecture
              </span>
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Portafolio en actualización
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Aún no hay proyectos publicados en esta categoría
              </h2>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant max-w-xl text-pretty">
                Los casos reales de obra y levantamientos se publican desde Sanity Studio.
                Mientras tanto, contáctanos para conocer referencias acordes a tu proyecto.
              </p>
              <Link
                to={ROUTES.quote}
                className="mt-gutter-sm inline-flex items-center gap-gutter-sm border border-light-primary bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-secondary hover:border-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Solicitar cotización</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          )}

          {!loading && !fetchError && visibleProjects.map((project) => {
            if (project.layoutStyle === 'hero-top') {
              return (
                <article
                  key={project.id}
                  id={project.slug}
                  className="project-card group md:col-span-2 xl:col-span-3 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pb-section border-b border-light-surface-variant"
                >
                  <div className="lg:col-span-7 group relative aspect-[16/9] w-full bg-light-primary overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1400}
                      height={788}
                      loading="lazy"
                      className="w-full h-full object-cover editorial-img transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:px-gutter-lg">
                    <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty line-clamp-3">
                      {project.description}
                    </p>
                    <div className="pt-gutter-md border-t border-light-surface-variant flex flex-wrap items-center gap-gutter-md">
                      {project.tieneFichaCompleta && (
                        <Link
                          to={ROUTES.projectDetail(project.slug)}
                          className="inline-flex items-center gap-gutter-xs border border-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                        >
                          <span>Ver caso completo</span>
                          <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Link>
                      )}
                      {project.viewerProjectParam && (
                        <Link
                          to={`${ROUTES.viewer3d}?project=${project.viewerProjectParam}`}
                          className="inline-flex items-center gap-gutter-xs border border-light-primary px-gutter-md py-gutter-sm font-label text-label-md text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                        >
                          <span>Modelo 3D</span>
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            view_in_ar
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            }

            if (project.layoutStyle === 'hero-bottom') {
              return (
                <article
                  key={project.id}
                  id={project.slug}
                  className="project-card group md:col-span-2 xl:col-span-3 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-section border-t border-light-surface-variant"
                >
                  <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-gutter-lg lg:pr-gutter-lg">
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty line-clamp-3">
                      {project.description}
                    </p>
                    <div className="pt-gutter-md border-t border-light-surface-variant flex flex-wrap items-center gap-gutter-md">
                      {project.tieneFichaCompleta ? (
                        <Link
                          to={ROUTES.projectDetail(project.slug)}
                          className="inline-flex items-center gap-gutter-xs border border-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                        >
                          <span>Ver caso completo</span>
                          <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Link>
                      ) : (
                        <Link
                          to={ROUTES.quote}
                          className="inline-flex items-center gap-gutter-xs border border-light-primary px-gutter-md py-gutter-sm font-label text-label-lg text-light-primary hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                        >
                          <span>Solicitar alcance similar</span>
                          <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2 group relative aspect-[16/9] w-full bg-light-primary overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1400}
                      height={788}
                      loading="lazy"
                      className="w-full h-full object-cover editorial-img transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                    />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                id={project.slug}
                className="project-card group h-full flex flex-col border border-light-surface-variant bg-white transition-shadow duration-state-change hover:shadow-lg scroll-mt-24"
              >
                <div className="group relative aspect-[4/3] w-full bg-light-primary overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1400}
                    height={1050}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-img transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-gutter-md px-gutter-lg py-gutter-lg">
                  <h2 className="font-headline text-title-lg text-light-on-surface text-balance">
                    {project.title}
                  </h2>
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty line-clamp-3">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-gutter-md border-t border-light-surface-variant flex flex-wrap items-center gap-gutter-md">
                    {project.tieneFichaCompleta && (
                      <Link
                        to={ROUTES.projectDetail(project.slug)}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                      >
                        <span>Ver caso completo</span>
                        <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    )}
                    {project.viewerProjectParam ? (
                      <Link
                        to={`${ROUTES.viewer3d}?project=${project.viewerProjectParam}`}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                      >
                        <span>Inspeccionar modelo 3D</span>
                        <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                          view_in_ar
                        </span>
                      </Link>
                    ) : (
                      !project.tieneFichaCompleta && (
                        <Link
                          to={ROUTES.quote}
                          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                        >
                          <span>Solicitar alcance similar</span>
                          <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Link>
                      )
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Layout>
  );
}