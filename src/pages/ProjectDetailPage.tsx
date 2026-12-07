import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { MERIDIAN_CASE_STUDY } from '../data/projects';

export function ProjectDetailPage() {
  const project = MERIDIAN_CASE_STUDY;

  return (
    <Layout>
      {/* Breadcrumb & Hero */}
      <section className="bg-light-surface border-b border-light-outline-variant pt-section-md pb-gutter-xl">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-light-primary">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={ROUTES.projects} className="hover:text-light-primary">
              Proyectos
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-primary">{project.title}</span>
          </nav>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {project.categoryBadge}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-4xl">
              {project.title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
              {project.subtitle}
            </p>
          </div>

          {/* Key Project Specs Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-lg bg-light-primary text-light-on-primary rounded-sm p-gutter-lg mt-gutter-sm">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className={`border-l-2 pl-gutter-md ${
                  spec.accent ? 'border-light-secondary' : 'border-light-on-primary/30'
                }`}
              >
                <div className="font-mono text-mono-sm opacity-80">{spec.label}</div>
                <div className="font-headline text-headline-md tabular-nums mt-gutter-xs">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cover Photograph */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin relative">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="w-full aspect-[16/9] object-cover rounded-sm border border-light-outline-variant"
          />
          <span className="hidden sm:inline-block absolute top-gutter-md right-gutter-xl bg-light-primary/90 text-light-on-primary rounded-sm px-gutter-md py-gutter-xs font-mono text-mono-sm uppercase tabular-nums">
            {project.coordinates}
          </span>
        </div>
      </section>

      {/* Challenge, Solution & Deliverables */}
      <section data-reveal className="bg-light-surface py-section-lg border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <div className="border-t-2 border-light-primary pt-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums" aria-hidden="true">
                  01
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  {project.challenge.eyebrow}
                </span>
              </div>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                {project.challenge.title}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {project.challenge.text}
              </p>
            </div>

            <div className="border-t-2 border-light-secondary pt-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums" aria-hidden="true">
                  02
                </span>
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  {project.solution.eyebrow}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {project.solution.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                {project.solution.text}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg bg-light-surface-container-low border border-light-outline-variant border-t-2 border-t-light-primary rounded-sm p-gutter-xl self-start">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Entregables del Proyecto
            </span>
            <ul className="flex flex-col divide-y divide-light-outline-variant font-body text-body-md text-light-on-surface">
              {project.deliverables.map((d) => (
                <li key={d.label} className="py-gutter-sm flex justify-between gap-gutter-md">
                  <span>{d.label}</span>
                  <span className="font-mono text-mono-sm text-light-primary shrink-0">{d.meta}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <Link
                to={`${ROUTES.viewer3d}?project=meridian`}
                className="inline-flex items-center justify-center gap-gutter-sm rounded bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-secondary transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  view_in_ar
                </span>
                <span>Inspeccionar en Visor 3D</span>
              </Link>
              <Link
                to={ROUTES.quote}
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:border-light-primary transition-colors"
              >
                <span>Solicitar proyecto similar</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Previous / Next Navigation */}
      <section data-reveal className="bg-light-surface-container-low py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <Link
            to={ROUTES.projects}
            className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Volver al portafolio</span>
          </Link>
          <Link
            to={`${ROUTES.projects}#vista-verde`}
            className="group inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary"
          >
            <span>Siguiente: Residencia en Ladera Vista Verde</span>
            <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
