import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { sanityClient, urlFor } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import { MapaCobertura } from '../components/MapaCobertura';

const STATES_COVERAGE = [
  { name: 'Estado de México', central: true },
  { name: 'Ciudad de México', central: true },
  { name: 'Nuevo León', central: false },
  { name: 'Morelos', central: false },
  { name: 'Oaxaca', central: false },
  { name: 'Guerrero', central: false },
  { name: 'Veracruz', central: false },
  { name: 'Puebla', central: false },
  { name: 'Nayarit', central: false },
  { name: 'Tamaulipas', central: false },
  { name: 'Hidalgo', central: false },
  { name: 'Tlaxcala', central: false },
  { name: 'San Luis Potosí', central: false },
  { name: 'Chiapas', central: false },
];

interface NosotrosCMS {
  heroTag?: string;
  heroTitulo?: string;
  heroDescripcion?: string;
  heroImagen?: any;
  heroBadge?: string;
  quienesTag?: string;
  quienesTitulo?: string;
  quienesParrafo1?: string;
  quienesParrafo2?: string;
  quienesParrafo3?: string;
  quienesImagen?: any;
  perfiles?: { titulo: string; texto?: string }[];
  expTag?: string;
  expTitulo?: string;
  expDescripcion?: string;
  metricas?: { valor: string; titulo: string; descripcion: string }[];
  espTag?: string;
  espTitulo?: string;
  especialidades?: {
    tag?: string;
    titulo?: string;
    descripcion?: string;
    ctaLabel?: string;
    imagen?: any;
  }[];
  metTag?: string;
  metTitulo?: string;
  metDescripcion?: string;
  etapas?: { stage: string; title: string; text: string }[];
  coberturaTag?: string;
  coberturaTitulo?: string;
  coberturaDescripcion?: string;
  proyectosTag?: string;
  proyectosTitulo?: string;
  seo?: SanitySeoData;
}

interface ProyectoResumenCMS {
  _id: string;
  title: string;
  slug?: { current: string };
  categoryLabel?: string;
  ubicacion?: string;
  image?: any;
  imageAlt?: string;
}

const NOSOTROS_QUERY = `*[_type == "nosotros"][0]`;
const PROYECTOS_DESTACADOS_QUERY = `*[_type == "proyecto"] | order(orden asc, number asc)[0..1]{
  _id, title, slug, categoryLabel, ubicacion, image, imageAlt
}`;

const eyebrowClass = 'font-mono text-xs text-light-secondary uppercase';
const h2Class = 'font-display text-display-md-mobile md:text-display-md text-balance';
const sectionClass = 'border-b border-light-surface-variant py-section';
const containerClass = 'max-w-7xl mx-auto px-gutter-lg md:px-page-margin';

export function NosotrosPage() {
  const [cms, setCms] = useState<NosotrosCMS | null>(null);
  const [featuredProjects, setFeaturedProjects] = useState<ProyectoResumenCMS[]>([]);
  const [estadoActivo, setEstadoActivo] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFetchError(false);
    Promise.all([
      sanityClient.fetch<NosotrosCMS | null>(NOSOTROS_QUERY),
      sanityClient.fetch<ProyectoResumenCMS[]>(PROYECTOS_DESTACADOS_QUERY),
    ])
      .then(([nosotrosData, projectsData]) => {
        if (!cancelled) {
          setCms(nosotrosData ?? null);
          setFeaturedProjects(projectsData ?? []);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Error cargando Nosotros desde Sanity:', err);
        if (!cancelled) {
          setFetchError(true);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [retryCount]);

  const heroImg = cms?.heroImagen ? urlFor.image(cms.heroImagen).width(1400).url() : null;
  const quienesImg = cms?.quienesImagen ? urlFor.image(cms.quienesImagen).width(1200).url() : null;
  const perfiles = cms?.perfiles ?? [];
  const metricas = cms?.metricas ?? [];
  const especialidades = cms?.especialidades ?? [];
  const etapas = cms?.etapas ?? [];

  return (
    <Layout
      seo={cms?.seo}
      seoTitle="Nosotros — Topografía & Arquitectura QC"
      seoDescription={cms?.heroDescripcion}
    >
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-surface-variant py-section">
        <div className={`${containerClass} grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center`}>
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <span className={eyebrowClass}>{cms?.heroTag ?? 'Topografía y arquitectura QC'}</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              {cms?.heroTitulo ?? 'Precisión técnica para construir con confianza'}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {cms?.heroDescripcion ??
                'Integramos topografía, arquitectura y control de obra para acompañar cada proyecto desde su planeación hasta su ejecución.'}
            </p>
            {loading && (
              <span role="status" className="font-body text-body-sm text-light-on-surface-variant">
                Cargando información adicional…
              </span>
            )}
            {fetchError && (
              <div className="flex flex-col items-start gap-gutter-sm" role="status">
                <p className="font-body text-body-sm text-light-error">
                  Parte del contenido no está disponible. Inténtalo de nuevo más tarde.
                </p>
                <button
                  type="button"
                  onClick={() => setRetryCount((count) => count + 1)}
                  className="inline-flex min-h-11 items-center border border-light-primary px-gutter-md py-gutter-sm font-label text-label-md text-light-primary hover:bg-light-primary hover:text-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  Intentar de nuevo
                </button>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-gutter-md">
              <Link
                to={ROUTES.quote}
                className="inline-flex items-center gap-gutter-sm bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Solicitar cotización
              </Link>
              {cms?.quienesTitulo && (
                <a
                  href="#quienes-somos"
                  className="inline-flex items-center border border-light-surface-variant bg-light-surface text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:border-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  Conocer la firma
                </a>
              )}
            </div>
          </div>

          {heroImg && (
            <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden border border-light-surface-variant">
              <img
                src={heroImg}
                alt={cms?.heroTitulo ?? ''}
                width={1400}
                height={875}
                className="w-full h-full object-cover"
              />
              {cms?.heroBadge && (
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark px-gutter-md py-gutter-xs font-mono text-xs text-light-on-primary uppercase">
                  {cms.heroBadge}
                </span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 2. QUIÉNES SOMOS */}
      {cms?.quienesTitulo && (
        <section id="quienes-somos" className={`bg-light-surface-variant scroll-mt-20 ${sectionClass}`}>
          <div className={`${containerClass} grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center`}>
            {quienesImg && (
              <div className="lg:col-span-6 order-2 lg:order-1 aspect-[4/3] w-full overflow-hidden border border-light-surface-variant">
                <img
                  src={quienesImg}
                  alt={cms.quienesTitulo}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-lg">
              <span className={eyebrowClass}>{cms.quienesTag}</span>
              <h2 className={`${h2Class} text-light-on-surface`}>{cms.quienesTitulo}</h2>
              <div className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-lg leading-relaxed text-light-on-surface text-pretty max-w-prose">
                  {cms.quienesParrafo1}
                </p>
                <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty max-w-prose">
                  {cms.quienesParrafo2}
                </p>
                <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty max-w-prose">
                  {cms.quienesParrafo3}
                </p>
              </div>
              {perfiles.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg pt-gutter-lg border-t border-light-surface-variant">
                  {perfiles.map((p) => (
                    <div key={p.titulo} className="flex flex-col gap-gutter-sm">
                      <span className="font-mono text-xs text-light-primary uppercase">{p.titulo}</span>
                      <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">{p.texto}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3. EXPERIENCIA */}
      {metricas.length > 0 && (
        <section className="bg-light-primary text-light-on-primary border-b border-light-on-primary/20 py-section">
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-on-primary/20">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-mono text-xs text-light-on-primary/70 uppercase">
                  {cms?.expTag}
                </span>
                <h2 className={`${h2Class} text-light-on-primary`}>{cms?.expTitulo}</h2>
              </div>
              <p className="font-body text-body-md leading-relaxed text-light-on-primary/80 max-w-md">{cms?.expDescripcion}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
              {metricas.map((m) => (
                <div key={m.titulo} className="flex flex-col gap-gutter-md">
                  <span className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary tabular-nums leading-none">
                    {m.valor}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-primary">{m.titulo}</h3>
                  <p className="font-body text-body-md leading-relaxed text-light-on-primary/75">{m.descripcion}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. ESPECIALIDADES */}
      {especialidades.length > 0 && (
        <section className={`bg-light-surface ${sectionClass}`}>
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col gap-gutter-md pb-gutter-xl border-b border-light-surface-variant">
              <span className={eyebrowClass}>{cms?.espTag}</span>
              <h2 className={`${h2Class} text-light-on-surface`}>{cms?.espTitulo}</h2>
            </div>
            {especialidades.map((e, idx) => (
              <article key={e.titulo ?? idx} className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
                {e.imagen && (
                  <div
                    className={`lg:col-span-7 aspect-[16/10] w-full overflow-hidden border border-light-surface-variant ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={urlFor.image(e.imagen).width(1200).url()}
                      alt={e.titulo ?? ''}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="w-full h-full object-cover editorial-img"
                    />
                  </div>
                )}
                <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                  <span className={eyebrowClass}>{e.tag}</span>
                  <h3 className="font-headline text-headline-lg text-light-on-surface text-balance">{e.titulo}</h3>
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant text-pretty">
                    {e.descripcion}
                  </p>
                  <Link
                    to={ROUTES.services}
                    className="font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
                  >
                    {e.ctaLabel ?? 'Ver servicios'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. METODOLOGÍA */}
      {etapas.length > 0 && (
        <section className={`bg-light-surface-variant ${sectionClass}`}>
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col gap-gutter-md pb-gutter-xl border-b border-light-surface-variant">
              <span className={eyebrowClass}>{cms?.metTag}</span>
              <h2 className={`${h2Class} text-light-on-surface`}>{cms?.metTitulo}</h2>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant max-w-prose">
                {cms?.metDescripcion}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-xl">
              {etapas.map((item) => (
                <div key={item.stage} className="flex flex-col gap-gutter-md pt-gutter-lg border-t border-light-surface-variant">
                  <span className="font-mono text-xs text-light-primary">{item.stage}</span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. COBERTURA */}
      <section className={`bg-light-surface ${sectionClass}`}>
        <div className={`${containerClass} grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center`}>
          <div className="lg:col-span-7 border border-light-surface-variant bg-light-surface-variant p-gutter-md md:p-gutter-lg">
            <MapaCobertura states={STATES_COVERAGE} active={estadoActivo} onActive={setEstadoActivo} />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <span className={eyebrowClass}>{cms?.coberturaTag ?? 'Cobertura'}</span>
              <h2 className={`${h2Class} text-light-on-surface`}>
                {cms?.coberturaTitulo ?? 'Trabajamos en distintos puntos de México'}
              </h2>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                {cms?.coberturaDescripcion ??
                  'Consulta los estados donde actualmente brindamos cobertura.'}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-lg gap-y-gutter-sm pt-gutter-lg border-t border-light-surface-variant font-body text-sm leading-relaxed text-light-on-surface">
              {STATES_COVERAGE.map((st) => (
                <button
                  key={st.name}
                  type="button"
                  aria-pressed={estadoActivo === st.name}
                  onPointerEnter={() => setEstadoActivo(st.name)}
                  onPointerLeave={() => setEstadoActivo(null)}
                  onClick={() => setEstadoActivo(st.name)}
                  className={`w-full flex items-center gap-gutter-sm py-gutter-sm border-b text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary ${
                    estadoActivo === st.name
                      ? 'border-light-secondary text-light-secondary'
                      : 'border-light-surface-variant'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      st.central ? 'bg-light-secondary' : 'bg-light-primary'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{st.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROYECTOS */}
      {featuredProjects.length > 0 && (
        <section className={`bg-light-surface-variant ${sectionClass}`}>
          <div className={`${containerClass} flex flex-col gap-gutter-xl`}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-surface-variant">
              <div className="flex flex-col gap-gutter-md">
                <span className={eyebrowClass}>{cms?.proyectosTag}</span>
                <h2 className={`${h2Class} text-light-on-surface`}>{cms?.proyectosTitulo}</h2>
              </div>
              <Link
                to={ROUTES.projects}
                className="font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                Explorar todos los proyectos
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
              {featuredProjects.map((proj) => (
                <article key={proj._id} className="group flex flex-col gap-gutter-md">
                  {proj.image && (
                    <Link
                      to={proj.slug?.current ? ROUTES.projectDetail(proj.slug.current) : ROUTES.projects}
                      className="relative block aspect-[4/3] w-full overflow-hidden border border-light-surface-variant"
                    >
                      <img
                        src={urlFor.image(proj.image).width(1200).url()}
                        alt={proj.imageAlt ?? proj.title}
                        width={1200}
                        height={900}
                        loading="lazy"
                        className="w-full h-full object-cover editorial-img"
                      />
                      {proj.ubicacion && (
                        <span className="absolute bottom-gutter-md left-gutter-md glass-dark px-gutter-md py-gutter-xs font-mono text-xs text-light-on-primary uppercase">
                          {proj.ubicacion}
                        </span>
                      )}
                    </Link>
                  )}
                  <span className={eyebrowClass}>{proj.categoryLabel}</span>
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    <Link
                      className="transition-colors hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      to={proj.slug?.current ? ROUTES.projectDetail(proj.slug.current) : ROUTES.projects}
                    >
                      {proj.title}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}