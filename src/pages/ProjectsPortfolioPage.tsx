import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { PORTFOLIO_PROJECTS, ProjectCategory } from '../data/projects';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { id: FilterValue; label: string }[] = [
  { id: 'all', label: 'Todos los proyectos' },
  { id: 'commercial', label: 'Comercial' },
  { id: 'residential', label: 'Residencial' },
  { id: 'surveying', label: 'Solo Topografía' },
];

export function ProjectsPortfolioPage() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleProjects =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <Layout>
      {/* Page Header & Category Tabs */}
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

        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <span className="font-mono text-mono-sm text-light-secondary uppercase">
            Obra Seleccionada · Más de 200 Proyectos
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
            Portafolio de proyectos y casos de campo
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            Explore proyectos recientes de infraestructura comercial, logística industrial y
            arquitectura residencial desarrollados por nuestro equipo de topografía y diseño.
          </p>

          <div
            className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm"
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`whitespace-nowrap rounded-md border px-gutter-md py-gutter-xs font-label text-label-lg transition-colors duration-state-change ${
                    active
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Asymmetric Editorial Portfolio Composition */}
      <section
        data-reveal
        className="relative overflow-hidden bg-light-surface-container-low py-section-md bg-[radial-gradient(ellipse_at_top_right,rgba(14,77,72,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(184,86,26,0.08),transparent_55%)]"
      >
        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-section-md items-stretch">
          {visibleProjects.map((project) => {
            if (project.id === 'meridian') {
              return (
                <article
                  key={project.id}
                  id={project.slug}
                  className="project-card group md:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pb-section-sm border-b border-light-outline-variant"
                >
                  <div className="lg:col-span-7 relative aspect-[16/9] w-full bg-light-surface-container-lowest overflow-hidden rounded-sm">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover editorial-img"
                    />
                    <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase tabular-nums">
                      {project.badgeText}
                    </span>
                    {project.coordinatesBadge && (
                      <span className="hidden sm:inline-block absolute top-gutter-sm right-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase tabular-nums">
                        {project.coordinatesBadge}
                      </span>
                    )}
                  </div>
                  <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                    <div className="flex items-baseline justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-xs">
                      <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums" aria-hidden="true">
                        {project.number}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums uppercase">
                        {project.metricsLabel}
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary uppercase pt-gutter-xs">
                      {project.categoryLabel}
                    </span>
                    <h2 className="font-display text-headline-lg text-light-on-surface text-balance">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-secondary text-balance">
                      {project.subtitle}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {project.description}
                    </p>
                    <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-lg">
                      <Link
                        to={ROUTES.projectDetail('meridian')}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                      >
                        <span>Ver caso completo</span>
                        <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                      <Link
                        to={`${ROUTES.viewer3d}?project=meridian`}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors duration-state-change"
                      >
                        <span>Modelo 3D</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          view_in_ar
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            }

            if (project.id === 'alameda') {
              return (
                <article
                  key={project.id}
                  id={project.slug}
                  className="project-card group md:col-span-2 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-section-sm border-t border-light-outline-variant"
                >
                  <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-gutter-sm">
                    <div className="flex items-baseline justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-xs">
                      <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums" aria-hidden="true">
                        {project.number}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums uppercase">
                        {project.metricsLabel}
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-primary uppercase pt-gutter-xs">
                      {project.categoryLabel}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                      {project.title}
                    </h2>
                    <p className="font-body text-body-sm text-light-secondary text-balance">
                      {project.subtitle}
                    </p>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {project.description}
                    </p>
                    <div className="pt-gutter-sm">
                      <Link
                        to={ROUTES.quote}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                      >
                        <span>Solicitar alcance similar</span>
                        <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[16/9] w-full bg-light-surface-container-lowest overflow-hidden rounded-sm">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover editorial-img"
                    />
                    <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase tabular-nums">
                      {project.badgeText}
                    </span>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={project.id}
                id={project.slug}
                className={`project-card group h-full flex flex-col gap-gutter-md scroll-mt-24 ${
                  project.id === 'sierra-norte' && filter === 'all' ? 'md:pt-gutter-xl' : ''
                }`}
              >
                <div
                  className={`relative ${
                    project.id === 'vista-verde' ? 'aspect-[4/3]' : 'aspect-[16/10]'
                  } w-full bg-light-surface-container-lowest overflow-hidden rounded-sm`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover editorial-img"
                  />
                  <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase tabular-nums">
                    {project.badgeText}
                  </span>
                </div>
                <div className="flex-1 flex flex-col gap-gutter-xs pt-gutter-xs">
                  <div className="flex items-baseline justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                    <div className="flex items-center gap-gutter-sm">
                      <span className="font-display text-headline-md text-light-primary/70 leading-none select-none tabular-nums" aria-hidden="true">
                        {project.number}
                      </span>
                      <span
                        className={`font-mono text-mono-sm uppercase ${
                          project.category === 'residential'
                            ? 'text-light-secondary'
                            : 'text-light-primary'
                        }`}
                      >
                        {project.categoryLabel}
                      </span>
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {project.metricsLabel}
                    </span>
                  </div>
                  <h2 className="font-headline text-title-lg text-light-on-surface text-balance pt-gutter-xs">
                    {project.title}
                  </h2>
                  <p className="font-body text-body-sm text-light-secondary text-balance">
                    {project.subtitle}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {project.description}
                  </p>
                  <div className="mt-auto pt-gutter-sm">
                    {project.viewerProjectParam ? (
                      <Link
                        to={`${ROUTES.viewer3d}?project=${project.viewerProjectParam}`}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change"
                      >
                        <span>Inspeccionar modelo 3D</span>
                        <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                          view_in_ar
                        </span>
                      </Link>
                    ) : (
                      <Link
                        to={ROUTES.quote}
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                      >
                        <span>Solicitar alcance similar</span>
                        <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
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
