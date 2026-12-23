import { FormEvent, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroArchitecturalBackground, HeroForegroundContours } from '../components/HeroArchitecturalSvg';
import { Layout } from '../components/Layout';
import { ROUTES } from '../data/navigation';
import { sanityClient } from '../lib/sanity';
import type { SanitySeoData } from '../hooks/useSeo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { getClientes } from '../data/clients';
import { ClientsCarousel } from '../components/clients';
import { getServicios, getMetricas } from '../data/services';
import { ServicesMetrics } from '../components/services';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { getProyectosDestacados } from '../data/proyectosDestacados';
import type { ServiceOption, N } from '../data/services';
import { ContactInfo } from '../components/ContactInfo';

type ClientType = 'commercial' | 'residential';
type ClienteN = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

const WHATSAPP_NUMBER = '525549424337';

const SERVICE_LABELS: Record<ServiceOption, string> = {
  surveying: 'Topografía y Deslindes',
  architecture: 'Diseño Arquitectónico y BIM',
  construction: 'Supervisión Topográfica y Control en Obra',
  combined: 'Proyecto Integral (Topografía + Arquitectura)',
};

const CATEGORIA_LABELS: Record<string, string> = {
  topografia: 'Topografía',
  infraestructura: 'Control en Obra',
  arquitectura: 'Arquitectura',
};

type Campos<P extends string, K extends string, I extends number, V> = {
  [key in `${P}${I}${K}`]?: V;
};

export type ServicioRef = {
  _id?: string;
  title?: string;
  slug?: string;
  categoria?: string;
  orden?: number;
  badge?: string;
  summary?: string;
  imagenPrincipal?: any;
  scopeItems?: string[];
  specs?: { label?: string; value?: string }[];
};

export type InicioCMS = {
  heroTitulo?: string;
  heroSubtitulo?: string;
  heroBtnPrimario?: string;
  heroBtnSecundario?: string;
  heroScrollTexto?: string;
  audienciasTag?: string;
  audienciasTitulo?: string;
  audienciasDescripcion?: string;
  serviciosTag?: string;
  serviciosTitulo?: string;
  serviciosDescripcion?: string;
  serviciosBtnVisor?: string;
  serviciosDestacados?: (ServicioRef | null)[];
  serviciosCatalogo?: ServicioRef[];
  proyectosTag?: string;
  proyectosTitulo?: string;
  proyectosBtnPortafolio?: string;
  proyectosDestacados?: any[];
  cotizacionTag?: string;
  cotizacionTitulo?: string;
  cotizacionDescripcion?: string;
  clientesTag?: string;
  clientesTitulo?: string;
  seo?: SanitySeoData;
} & Campos<'track', 'Tag' | 'Titulo' | 'Subtitulo' | 'Descripcion' | 'Cta', 1 | 2, string> &
  Campos<'servicio', 'Tag' | 'Titulo' | 'Descripcion', N, string> &
  Campos<'servicio', 'Tags', N, string[]> &
  Campos<'servicio', 'Imagen', N, any> &
  Campos<'metrica', 'Valor', N | 4, number> &
  Campos<'metrica', 'Prefijo' | 'Sufijo' | 'Texto', N | 4, string> &
  Campos<'metrica', 'Imagen', N | 4, any> &
  Campos<'cliente', 'Nombre' | 'Logo', ClienteN, any>;

interface HomePageProps {
  cms?: InicioCMS;
}

const SERVICIO_FIELDS = `{
  _id,
  title,
  "slug": slug.current,
  categoria,
  orden,
  badge,
  summary,
  imagenPrincipal,
  scopeItems,
  specs
}`;

// Prefiere el documento con ID "inicio"; si no existe, usa el más reciente.
// Trae los servicios referenciados y, aparte, hasta 4 del catálogo como respaldo.
const INICIO_QUERY = `*[_type == "inicio"] | order((_id == "inicio") desc, _updatedAt desc)[0]{
  ...,
  "serviciosDestacados": serviciosDestacados[]->${SERVICIO_FIELDS},
  "serviciosCatalogo": *[_type == "servicio"] | order(orden asc)[0...4]${SERVICIO_FIELDS},
  "proyectosDestacados": coalesce(
    proyectosDestacados[]->,
    *[_type == "proyecto"] | order(orden asc)[0...2]
  )
}`;

// Adapta los documentos referenciados de "servicio" al formato plano servicio1..4
// que espera getServicios(cms) en ../data/services.
function normalizarServicios(data?: InicioCMS): InicioCMS | undefined {
  if (!data) return undefined;

  const seleccionados = (data.serviciosDestacados ?? []).filter(
    (item): item is ServicioRef => Boolean(item && item.title)
  );
  const respaldo = (data.serviciosCatalogo ?? []).filter(
    (item): item is ServicioRef => Boolean(item && item.title)
  );
  const lista = seleccionados.length > 0 ? seleccionados : respaldo;

  if (lista.length === 0) return data;

  const mapped: Record<string, any> = {};

  // Limpia campos antiguos para evitar que queden servicios fantasma si eliges menos de 4.
  for (let n = 1; n <= 4; n++) {
    mapped[`servicio${n}Tag`] = undefined;
    mapped[`servicio${n}Titulo`] = undefined;
    mapped[`servicio${n}Descripcion`] = undefined;
    mapped[`servicio${n}Tags`] = undefined;
    mapped[`servicio${n}Imagen`] = undefined;
  }

  lista.slice(0, 4).forEach((servicio, index) => {
    const n = index + 1;
    const tags =
      Array.isArray(servicio.scopeItems) && servicio.scopeItems.length > 0
        ? servicio.scopeItems
        : (servicio.specs ?? [])
            .map((spec) => spec.value || spec.label)
            .filter((value): value is string => Boolean(value));

    mapped[`servicio${n}Tag`] =
      servicio.badge ||
      (servicio.categoria ? CATEGORIA_LABELS[servicio.categoria] : undefined);
    mapped[`servicio${n}Titulo`] = servicio.title;
    mapped[`servicio${n}Descripcion`] = servicio.summary;
    mapped[`servicio${n}Tags`] = tags;
    mapped[`servicio${n}Imagen`] = servicio.imagenPrincipal;
  });

  return { ...data, ...mapped } as InicioCMS;
}

const inputClass =
  'rounded border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary';

export function HomePage({ cms: initialCms }: HomePageProps) {
  const location = useLocation();

  const [cms, setCms] = useState<InicioCMS | undefined>(initialCms);
  const [clientType, setClientType] = useState<ClientType>('commercial');
  const [serviceOption, setServiceOption] = useState<ServiceOption>('surveying');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  const pulseTimerRef = useRef<number | null>(null);

  // Carga inicial y escucha de actualizaciones de Sanity.
  useEffect(() => {
    if (initialCms) {
      setCms(initialCms);
      return;
    }

    let cancelled = false;

    const loadContent = async () => {
      try {
        const data = await sanityClient.fetch<InicioCMS | null>(INICIO_QUERY);

        if (!cancelled && data) {
          setCms(data);
        }
      } catch (error) {
        console.error('Error cargando contenido de inicio desde Sanity:', error);
      }
    };

    // Primera carga.
    loadContent();

    // Escuchar cambios publicados en inicio, proyectos y servicios.
    const subscription = sanityClient
      .listen(`*[_type in ["inicio", "proyecto", "servicio"]]`)
      .subscribe({
        next: () => {
          loadContent();
        },
        error: (error) => {
          console.error('Error en la suscripción de Sanity:', error);
        },
      });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [initialCms]);

  // Animación del botón de cotización.
  const triggerQuotePulse = () => {
    setPulsing(false);

    if (pulseTimerRef.current) {
      window.clearTimeout(pulseTimerRef.current);
    }

    pulseTimerRef.current = window.setTimeout(() => {
      setPulsing(true);

      pulseTimerRef.current = window.setTimeout(() => setPulsing(false), 1500);
    }, 350);
  };

  useEffect(() => {
    if (location.hash === '#quote') {
      triggerQuotePulse();
    }

    return () => {
      if (pulseTimerRef.current) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, [location.hash]);

  const scrollToQuoteWith = (opts: {
    client?: ClientType;
    service?: ServiceOption;
  }) => {
    if (opts.client) setClientType(opts.client);
    if (opts.service) setServiceOption(opts.service);

    setSubmitted(false);

    document
      .getElementById('quote')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });

    triggerQuotePulse();
  };

  const buildWhatsAppUrl = () => {
    const clientLabel =
      clientType === 'commercial'
        ? 'Empresa / Comercial'
        : 'Particular / Residencial';

    const lines = [
      'Hola, solicito una cotización desde el sitio web de Topografía & Arquitectura QC:',
      `• Tipo de cliente: ${clientLabel}`,
      `• Disciplina: ${SERVICE_LABELS[serviceOption]}`,
      `• Nombre / Empresa: ${name.trim()}`,
      `• Correo: ${email.trim()}`,
      details.trim() ? `• Detalles del proyecto: ${details.trim()}` : null,
    ].filter(Boolean);

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError('Por favor ingresa tu nombre completo o razón social.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setFormError(null);

    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');

    setSubmitted(true);
  };

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hola, ¿me podría dar más información?'
  )}`;

  const tracks = ([1, 2] as const)
    .map((n) => ({
      n,
      client: (n === 1 ? 'commercial' : 'residential') as ClientType,
      icon: n === 1 ? 'domain' : 'home_work',
      tag: cms?.[`track${n}Tag`],
      titulo: cms?.[`track${n}Titulo`],
      subtitulo: cms?.[`track${n}Subtitulo`],
      descripcion: cms?.[`track${n}Descripcion`],
      cta: cms?.[`track${n}Cta`] ?? 'Solicitar cotización',
    }))
    .filter((t) => t.titulo);

  const cmsNormalizado = normalizarServicios(cms);
  const servicios = getServicios(cmsNormalizado);
  const metricas = getMetricas(cms);
  const proyectos = getProyectosDestacados(cms, ROUTES.projects);
  const clientes = getClientes(cms);

  return (
    <Layout seo={cms?.seo}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant lg:h-[calc(100vh-96px)] lg:min-h-[560px] lg:max-h-[820px] flex flex-col justify-center">
        <HeroArchitecturalBackground />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-6 pb-2 lg:py-10">
          <div className="w-full max-w-xl lg:max-w-2xl flex flex-col items-start text-left gap-gutter-lg">
            <h1 className="anim-hero-1 font-display text-[2.5rem] sm:text-[3.25rem] md:text-[3.75rem] lg:text-[4.25rem] xl:text-[4.75rem] leading-[1.02] tracking-tight text-light-on-surface text-balance">
              {cms?.heroTitulo}
            </h1>

            <p className="anim-hero-2 font-body text-body-lg text-light-on-surface-variant text-pretty max-w-lg">
              {cms?.heroSubtitulo}
            </p>

            <div className="anim-hero-3 flex flex-wrap items-center justify-start gap-gutter-md pt-gutter-sm">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta-sheen btn-depth inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
              >
                <WhatsAppIcon className="w-6 h-6 shrink-0" />
                <span>{cms?.heroBtnPrimario ?? 'Solicitar cotización'}</span>
              </a>

              {servicios.length > 0 && (
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest/90 backdrop-blur-sm text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container-low hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
                >
                  <span>{cms?.heroBtnSecundario ?? 'Explorar servicios'}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <HeroForegroundContours />

        {cms?.heroScrollTexto && (
          <div className="hidden lg:flex relative z-20 w-full max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-gutter-md justify-start">
            <a
              href={tracks.length > 0 ? '#audiences' : '#quote'}
              className="group inline-flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              <span
                className="relative w-px h-7 bg-light-outline-variant overflow-hidden"
                aria-hidden="true"
              >
                <span className="scroll-cue-line absolute inset-0 bg-light-secondary" />
              </span>

              <span className="font-mono text-mono-sm uppercase tracking-wider">
                {cms.heroScrollTexto}
              </span>
            </a>
          </div>
        )}
      </section>

      {/* Audiencias */}
      {tracks.length > 0 && (
        <section
          id="audiences"
          className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant py-section-lg"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-start">
            <div className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-24">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                {cms?.audienciasTag}
              </span>

              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                {cms?.audienciasTitulo}
              </h2>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {cms?.audienciasDescripcion}
              </p>
            </div>

            <div className="lg:col-span-8 glass-light rounded-lg p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
              {tracks.map((t) => (
                <article
                  key={t.n}
                  className="group flex flex-col justify-between gap-gutter-lg"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-mono-sm text-light-primary uppercase">
                        {t.tag}
                      </span>

                      <span
                        className="material-symbols-outlined text-title-lg text-light-primary"
                        aria-hidden="true"
                      >
                        {t.icon}
                      </span>
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                        {t.titulo}
                      </h3>

                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        {t.subtitulo}
                      </p>
                    </div>

                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {t.descripcion}
                    </p>
                  </div>

                  <div className="pt-gutter-md border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => scrollToQuoteWith({ client: t.client })}
                      className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                    >
                      <span>{t.cta}</span>

                      <span
                        className="material-symbols-outlined text-title-md arrow-shift"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Servicios y métricas */}
      <ServicesMetrics
        servicios={servicios}
        metricas={metricas}
        tag={cms?.serviciosTag}
        titulo={cms?.serviciosTitulo}
        descripcion={cms?.serviciosDescripcion}
        viewerRoute={ROUTES.viewer3d}
        viewerLabel={cms?.serviciosBtnVisor}
        onServiceSelect={(option) => scrollToQuoteWith({ service: option })}
      />

      {/* Proyectos destacados */}
      <FeaturedProjects
        proyectos={proyectos}
        tag={cms?.proyectosTag}
        titulo={cms?.proyectosTitulo}
        botonLabel={cms?.proyectosBtnPortafolio}
        rutaPortafolio={ROUTES.projects}
      />

      {/* Clientes */}
      <ClientsCarousel
        clientes={clientes}
        tag={cms?.clientesTag}
        titulo={cms?.clientesTitulo}
      />

      {/* Cotización */}
      <section
        id="quote"
        className={`relative overflow-hidden bg-light-surface-container-low py-section-lg transition-shadow duration-500 ${
          pulsing ? 'ring-2 ring-inset ring-light-secondary' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-start">
  <div className="order-last lg:order-none min-w-0">
    <ContactInfo />
  </div>
          {submitted ? (
            <div className="glass-light rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md border border-light-outline-variant">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Envía tu mensaje en WhatsApp
              </h2>

              <p className="font-body text-body-md text-light-on-surface-variant max-w-lg text-pretty">
                Preparamos tu solicitud. Para que la recibamos, envía el mensaje en WhatsApp.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-gutter-md">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta-sheen btn-depth inline-flex items-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-tertiary transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Abrir WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setDetails('');
                  }}
                  className="font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors"
                >
                  Enviar otra solicitud
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-light rounded-lg p-gutter-lg md:p-gutter-xl border border-light-outline-variant flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  {cms?.cotizacionTag}
                </span>

                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  {cms?.cotizacionTitulo}
                </h2>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {cms?.cotizacionDescripcion}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                  ¿Quién solicita?
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  {(
                    [
                      ['commercial', 'Empresa / Comercial'],
                      ['residential', 'Particular / Residencial'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={clientType === value}
                      onClick={() => setClientType(value)}
                      className={`py-gutter-sm px-gutter-md rounded border font-label text-label-lg transition-colors duration-state-change ${
                        clientType === value
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="serviceOption"
                  className="font-mono text-mono-sm text-light-on-surface-variant uppercase"
                >
                  ¿Qué servicio necesitas?
                </label>

                <select
                  id="serviceOption"
                  value={serviceOption}
                  onChange={(e) => setServiceOption(e.target.value as ServiceOption)}
                  className={inputClass}
                >
                  <option value="surveying">
                    Medición de terreno y límites (Topografía)
                  </option>
                  <option value="architecture">
                    Diseño de casa, local o edificio (Arquitectura)
                  </option>
                  <option value="construction">Control y supervisión en obra</option>
                  <option value="combined">
                    Proyecto completo (Topografía + Arquitectura)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="name" className="font-label text-label-md text-light-on-surface">
                    Tu nombre o empresa *
                  </label>

                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="email" className="font-label text-label-md text-light-on-surface">
                    Correo electrónico *
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="font-body text-body-sm text-light-secondary font-medium">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="btn-cta-sheen btn-depth self-end inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg transition-colors duration-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Enviar por WhatsApp
              </button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
}