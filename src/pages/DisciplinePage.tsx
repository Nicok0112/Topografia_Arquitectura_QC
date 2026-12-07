import { Link, useParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { DISCIPLINES_DATA, DisciplineData } from '../data/disciplines';
import { ROUTES } from '../data/navigation';

export function DisciplinePage() {
  const { discipline } = useParams<{ discipline: string }>();
  const key = (
    discipline && discipline in DISCIPLINES_DATA ? discipline : 'topografia'
  ) as DisciplineData['slug'];
  const data = DISCIPLINES_DATA[key];

  const otherDisciplines = (Object.keys(DISCIPLINES_DATA) as DisciplineData['slug'][]).filter(
    (k) => k !== key
  );

  return (
    <Layout>
      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant pt-section-md pb-section-md">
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
            <span className="text-light-secondary">{data.breadcrumbLabel}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {data.eyebrow}
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                {data.title}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {data.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link
                  to={ROUTES.quote}
                  className="btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-light-tertiary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  <span>{data.ctaLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  to={ROUTES.viewer3d}
                  className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    view_in_ar
                  </span>
                  <span>Explorar en Visor 3D</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
                <img src={data.image} alt={data.imageAlt} className="w-full h-full object-cover" />
                <div className="absolute bottom-gutter-sm left-gutter-sm right-gutter-sm bg-light-primary/90 rounded-sm px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-on-primary uppercase">
                    {data.imageBadgeLeft}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-primary tabular-nums">
                    {data.imageBadgeRight}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-primary uppercase">
              Propósito y Valor Técnico
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {data.overviewTitle}
            </h2>
            {data.overviewParagraphs.map((p) => (
              <p key={p} className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {p}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {data.paramsTitle}
            </span>
            <dl className="flex flex-col divide-y divide-light-outline-variant">
              {data.params.map((param) => (
                <div key={param.label} className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">
                    {param.label}
                  </dt>
                  <dd
                    className={`font-mono text-mono-sm text-right tabular-nums ${
                      param.accent ? 'text-light-primary' : 'text-light-on-surface'
                    }`}
                  >
                    {param.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 3. Capabilities */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Capacidades y Actividades
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {data.capabilitiesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {data.capabilities.map((cap) => (
              <article
                key={cap.title}
                className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-display-md text-light-primary" aria-hidden="true">
                  {cap.icon}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">{cap.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {cap.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Working Methodology */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Metodología de Trabajo
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {data.methodologyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter-xl gap-y-gutter-lg border-t border-light-outline-variant pt-gutter-lg">
            {data.methodology.map((step, idx) => (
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

      {/* 5. Deliverables */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Entregables Técnicos
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {data.deliverablesTitle}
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
                    Precisión / Estándar
                  </th>
                  <th className="px-gutter-lg py-gutter-md font-label text-label-md text-light-on-surface">
                    Plazo típico
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {data.deliverables.map((d) => (
                  <tr key={d.name}>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-md text-light-on-surface">
                      {d.name}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-on-surface-variant">
                      {d.formats}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-sm text-light-primary tabular-nums">
                      {d.standard}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-body text-body-sm text-light-on-surface-variant tabular-nums">
                      {d.turnaround}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Highlighted Projects */}
      <section data-reveal className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Experiencia Aplicada
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Proyectos destacados QC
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
            <article className="group flex flex-col gap-gutter-md">
              <div className="aspect-[16/10] rounded-sm bg-light-surface-container-lowest overflow-hidden">
                <img
                  src={STITCH_IMAGES.meridianCampus}
                  alt="Centro Logístico y Corporativo Meridian"
                  className="w-full h-full object-cover editorial-img"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs flex-1 border-t border-light-outline-variant pt-gutter-sm">
                <span className="font-display text-headline-md text-light-primary/70 leading-none select-none tabular-nums">
                  01
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  LiDAR UAV + Control de Obra · 42 Hectáreas
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Centro Logístico y Corporativo Meridian
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Mapeo LiDAR completo del polígono industrial, nivelación de plataformas y control
                  semanal de ejes y pernos de anclaje.
                </p>
                <div className="pt-gutter-sm mt-auto">
                  <Link
                    to={ROUTES.projectDetail('meridian')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                  >
                    <span>Consultar ficha técnica</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </article>

            <article className="group flex flex-col gap-gutter-md">
              <div className="aspect-[16/10] rounded-sm bg-light-surface-container-lowest overflow-hidden">
                <img
                  src={STITCH_IMAGES.totalStationField}
                  alt="Trazo Carretero Sierra Norte"
                  className="w-full h-full object-cover editorial-img"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs flex-1 border-t border-light-outline-variant pt-gutter-sm">
                <span className="font-display text-headline-md text-light-primary/70 leading-none select-none tabular-nums">
                  02
                </span>
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Corredor Geodésico · 14.5 km
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  Trazo Carretero Sierra Norte
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Red de apoyo GNSS RTK de alta precisión, seccionamiento transversal cada 20 metros
                  y cálculo volumétrico de terracerías.
                </p>
                <div className="pt-gutter-sm mt-auto">
                  <Link
                    to={ROUTES.projects}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                  >
                    <span>Explorar proyectos similares</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section data-reveal className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
          <div className="glass-light rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Preguntas frecuentes sobre {data.breadcrumbLabel}
              </h2>
              <span className="font-mono text-mono-sm text-light-secondary">
                {data.faqs.length} RESPUESTAS
              </span>
            </div>
            <div className="divide-y divide-light-outline-variant">
              {data.faqs.map((faq, idx) => (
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

      {/* 8. Final CTA + Cross-Discipline Navigation */}
      <section data-reveal className="bg-light-primary text-light-on-primary py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm uppercase opacity-80">
                Siguiente Paso Técnico
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-balance">
                {data.finalHeading}
              </h2>
              <p className="font-body text-body-md opacity-90 text-pretty">{data.finalText}</p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <Link
                to={ROUTES.quote}
                className="inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg hover:bg-light-tertiary transition-colors"
              >
                <span>Solicitar cotización</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
              <a
                href="https://wa.me/525549424337"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-on-primary/30 px-gutter-lg py-gutter-md font-label text-label-lg text-light-on-primary hover:bg-light-on-primary/10 transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp directo</span>
              </a>
            </div>
          </div>

          <div className="pt-gutter-lg border-t border-light-on-primary/20 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <span className="font-mono text-mono-sm uppercase opacity-80">
              Otras disciplinas del estudio
            </span>
            <div className="flex flex-wrap items-center gap-gutter-md">
              {otherDisciplines.map((dKey) => (
                <Link
                  key={dKey}
                  to={ROUTES.discipline(dKey)}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-primary hover:underline underline-offset-4"
                >
                  <span>{DISCIPLINES_DATA[dKey].breadcrumbLabel}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              ))}
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <Link
                to={ROUTES.services}
                className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-primary/80 hover:text-light-on-primary"
              >
                <span>Ver todos los servicios</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
