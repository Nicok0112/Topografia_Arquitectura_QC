import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { getServiceBySlug, SERVICES_DATA } from '../data/services';

function mapProjectHref(rawHref: string): string {
  if (rawHref.toLowerCase().includes('projectdetail')) {
    return ROUTES.projectDetail('meridian');
  }
  return ROUTES.projects;
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = (slug && getServiceBySlug(slug)) || SERVICES_DATA[0];

  return (
    <Layout>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant pt-section-md pb-section-md">
        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <nav
            aria-label="Ruta de navegación"
            className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link to={ROUTES.home} className="hover:text-light-primary transition-colors">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <Link to={ROUTES.services} className="hover:text-light-primary transition-colors">
              Servicios
            </Link>
            <span aria-hidden="true">/</span>
            <span>{service.breadcrumbCategory}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {service.badge}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                {service.title}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {service.summary}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  to={ROUTES.quote}
                  className="btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-light-tertiary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  <span>Solicitar cotización</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  to={ROUTES.projects}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span>Ver proyectos relacionados</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    folder_open
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-gutter-sm left-gutter-sm right-gutter-sm bg-light-primary/90 rounded-sm px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-on-primary uppercase">
                    {service.imageCaption}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE OVERVIEW */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-primary uppercase">
              {service.overviewEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {service.overviewHeading}
            </h2>
            {service.overviewParagraphs.map((para) => (
              <p key={para} className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {para}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Respaldo Operativo QC
            </span>
            <dl className="flex flex-col divide-y divide-light-outline-variant">
              {service.specs.map((spec) => (
                <div key={spec.label} className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">{spec.label}</dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 3. APPLICATIONS & 4. SCOPE OF WORK */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Aplicaciones
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                ¿Cuándo se requiere este servicio?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              {service.applications.map((app, idx) => (
                <article
                  key={app.title}
                  className="border-t-2 border-light-primary pt-gutter-md flex flex-col gap-gutter-sm"
                >
                  <span
                    className="font-display text-headline-md text-light-primary/70 leading-none select-none tabular-nums"
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{app.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {app.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="pt-gutter-xl border-t border-light-outline-variant grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                Alcance del Trabajo
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Actividades incluidas
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                {service.scopeIntro}
              </p>
            </div>
            <div className="lg:col-span-7">
              <ul className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {service.scopeItems.map((item) => (
                  <li key={item} className="py-gutter-md flex items-start gap-gutter-md">
                    <span
                      className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-light-on-surface text-pretty">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. METHODOLOGY */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Metodología Técnica
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Secuencia de ejecución en cuatro etapas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg border-t border-light-outline-variant pt-gutter-lg">
            {service.methodology.map((step, idx) => (
              <div
                key={step.title}
                className="border-l-2 border-light-outline-variant pl-gutter-md flex flex-col gap-gutter-xs"
              >
                <div className="flex items-baseline justify-between gap-gutter-sm pb-gutter-xs">
                  <span
                    className="font-display text-display-md text-light-primary/70 leading-none select-none tabular-nums"
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary">
                    ETAPA {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-headline text-title-md text-light-on-surface">{step.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DELIVERABLES & 7. EQUIPMENT */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-section-sm">
          <div className="flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Entregables Técnicos
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Documentos, planos y archivos entregados
              </h2>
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
                      Contenido técnico
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {service.deliverables.map((del) => (
                    <tr key={del.name}>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                        {del.name}
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary">
                        {del.formats}
                      </td>
                      <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant">
                        {del.content}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-sm bg-light-primary text-light-on-primary p-gutter-lg md:p-gutter-xl flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs lg:max-w-sm">
              <span className="font-mono text-mono-sm uppercase opacity-80">
                Equipo y Tecnología
              </span>
              <h2 className="font-headline text-title-lg">{service.equipmentHeading}</h2>
            </div>
            <p className="font-body text-body-md opacity-90 text-pretty lg:max-w-2xl">
              {service.equipmentText}
            </p>
          </div>
        </div>
      </section>

      {/* 8. RELATED PROJECTS */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Portafolio Relacionado
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Proyectos de referencia
              </h2>
            </div>
            <Link
              to={ROUTES.projects}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors shrink-0"
            >
              <span>Ver portafolio completo</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {service.relatedProjects.map((proj, idx) => (
              <article key={proj.title} className="group flex flex-col gap-gutter-md">
                <div className="aspect-[16/10] rounded-sm bg-light-surface-container-lowest overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.alt}
                    className="w-full h-full object-cover editorial-img"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs flex-1 border-t border-light-outline-variant pt-gutter-sm">
                  <span
                    className="font-display text-headline-md text-light-primary/70 leading-none select-none tabular-nums"
                    aria-hidden="true"
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{proj.title}</h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {proj.description}
                  </p>
                  <div className="pt-gutter-sm mt-auto">
                    <Link
                      to={mapProjectHref(proj.href)}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                    >
                      <span>Ver proyecto</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQS */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
          <div className="glass-light rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Preguntas frecuentes
              </h2>
              <span className="font-mono text-mono-sm text-light-secondary">
                {service.faqs.length} RESPUESTAS
              </span>
            </div>
            <div className="divide-y divide-light-outline-variant">
              {service.faqs.map((faq, idx) => (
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
      </section>

      {/* 10. FINAL CTA */}
      <section data-reveal className="bg-light-primary text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm uppercase opacity-80">
              {service.ctaEyebrow}
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-balance">
              {service.ctaHeading}
            </h2>
            <p className="font-body text-body-md opacity-90 text-pretty">{service.ctaText}</p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link
              to={ROUTES.quote}
              className="btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-light-tertiary transition-colors"
            >
              <span>Solicitar cotización</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
            <Link
              to={ROUTES.services}
              className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-on-primary/30 px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-primary hover:bg-light-on-primary/10 transition-colors"
            >
              <span>Todos los servicios</span>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
