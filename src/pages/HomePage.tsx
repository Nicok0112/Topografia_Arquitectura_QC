import { FormEvent, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroPrecision } from '../components/HeroPrecision';
import { Layout } from '../components/Layout';
import { buildQuoteWhatsAppUrl, buildWhatsAppUrl } from '../data/contact';
import { ROUTES } from '../data/navigation';
import { sanityClient } from '../lib/sanity';
import { getScrollBehavior } from '../lib/motion';
import type { SanitySeoData } from '../hooks/useSeo';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { getServicios, getMetricas } from '../data/services';
import { ServicesMetrics } from '../components/services';
import { FeaturedProjects } from '../components/FeaturedProjects';
import { getProyectosDestacados } from '../data/proyectosDestacados';
import type { ServiceOption, N } from '../data/services';
import { ContactInfo } from '../components/ContactInfo';
import { AlcanceSection } from '../components/AlcanceSection';
import { PrecisionMetrics } from '../components/PrecisionMetrics';
import { Testimonials, type TestimonioItem } from '../components/Testimonios';

type ClientType = 'commercial' | 'residential';
type ClienteN = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
const quoteInputClass =
  'w-full rounded-none bg-white border border-light-primary/15 px-gutter-md py-3 font-body text-[14px] text-light-primary placeholder:text-light-primary/40 outline-none transition-colors focus:border-light-secondary focus-visible:ring-2 focus-visible:ring-light-secondary/25';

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
  testimoniosTag?: string;
  testimoniosTitulo?: string;
  testimoniosNota?: string;
  testimonios?: TestimonioItem[];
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

export function HomePage({ cms: initialCms }: HomePageProps) {
  const location = useLocation();

  const [cms, setCms] = useState<InicioCMS | undefined>(initialCms);
  const [clientType, setClientType] = useState<ClientType>('commercial');
  const [serviceOption, setServiceOption] = useState<ServiceOption>('surveying');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formErrorField, setFormErrorField] = useState<'name' | 'email' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pulsing, setPulsing] = useState(false);

  const pulseTimerRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);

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
      ?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });

    triggerQuotePulse();
  };

  const quoteUrl = () =>
    buildQuoteWhatsAppUrl({ clientType, serviceOption, name, email, details });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setFormError('Por favor ingresa tu nombre completo o razón social.');
      setFormErrorField('name');
      nameInputRef.current?.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      setFormErrorField('email');
      emailInputRef.current?.focus();
      return;
    }

    setFormError(null);
    setFormErrorField(null);

    window.open(quoteUrl(), '_blank', 'noopener,noreferrer');

    setSubmitted(true);
  };

  const url = buildWhatsAppUrl('Hola, ¿me podría dar más información?');

  const cmsNormalizado = normalizarServicios(cms);
  const servicios = getServicios(cmsNormalizado);
  const metricas = getMetricas(cms);
  const proyectos = getProyectosDestacados(cms, ROUTES.projects);

  return (
    <Layout seo={cms?.seo}>
      <HeroPrecision
          titulo={cms?.heroTitulo}
          subtitulo={cms?.heroSubtitulo}
          btnPrimario={cms?.heroBtnPrimario}
          btnSecundario={cms?.heroBtnSecundario}
          whatsappUrl={url}
          mostrarServicios={servicios.length > 0}
        />
      <AlcanceSection
  cms={cms}
  onSelect={(client) => scrollToQuoteWith({ client })}
/>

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
      <PrecisionMetrics
  tag="05 / PRECISIÓN Y OBRA"
  titulo="Control milimétrico del terreno al plano ejecutivo"
  descripcion="Integramos levantamientos con estación total y RTK-GNSS directamente en modelos DWG y BIM para evitar desfases entre el predio real y la estructura proyectada."
  metricas={metricas}
/>
      <Testimonials
  tag="06 / TESTIMONIOS"
  titulo="Lo que dicen quienes ya construyeron con nosotros"
  nota="RESPALDO EN CAMPO Y PROYECTO EJECUTIVO"
  testimonios={[
    {
      _key: 'roberto-mendez',
      categoria: 'OBRA Y TERRAPLENES',
      cita: 'Su control topográfico en cortes, niveles de rasante y desplante estructural nos evitó retrabajos desde el primer día. Entregaron los planos As-Built en tiempo récord y con tolerancias exactas.',
      autor: 'Ing. Roberto Méndez',
      empresa: 'Estabilizaciones del Bajío',
      cargo: 'Director de Obra',
    },
    {
      _key: 'sofia-castellanos',
      categoria: 'ARQUITECTURA Y BIM',
      cita: 'Trabajar con un solo equipo para el levantamiento del predio y el desarrollo ejecutivo en DWG y Revit agilizó toda nuestra aprobación. La precisión de sus curvas de nivel se notó en la cimentación.',
      autor: 'Arq. Sofía Castellanos',
      empresa: 'D&R Diseños & Realización',
      cargo: 'Socia Directora',
    },
    {
      _key: 'carlos-navarro',
      categoria: 'NAVE INDUSTRIAL',
      cita: 'Atención directa con ingeniería y brigada puntual en sitio. Verificaron ejes de anclas y niveles de piso industrial con margen de ±2 mm, dándonos total certeza para el montaje metálico.',
      autor: 'Ing. Carlos Navarro',
      empresa: 'CONSYDE GR',
      cargo: 'Gerencia de Proyectos',
    },
  ]}
/>
      {/* 07 / Cotización y contacto: papel cálido, panel azul tinta y acentos carmesí */}
      <section
        id="quote"
        aria-label="Contacto, ubicación y cotización"
        className={`scroll-mt-24 relative overflow-hidden bg-light-surface-variant text-light-primary transition-shadow duration-500 ${
          pulsing ? 'ring-2 ring-inset ring-light-secondary' : ''
        }`}
        style={{
          background: 'linear-gradient(180deg, #EDE3D5 0%, #F4EFE6 100%)',
        }}
      >
        {/* Curvas de nivel topográficas tenues en el fondo */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.12]"
          viewBox="0 0 1200 620"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-40 240 C 220 150, 420 290, 680 180 C 890 90, 1060 210, 1260 120"
            fill="none"
            stroke="#28547C"
            strokeWidth="1"
          />
          <path
            d="M-40 380 C 240 290, 450 420, 720 315 C 930 230, 1080 345, 1260 260"
            fill="none"
            stroke="#28547C"
            strokeWidth="0.85"
          />
          <path
            d="M-40 520 C 200 430, 400 570, 650 465 C 870 375, 1040 495, 1260 405"
            fill="none"
            stroke="#28547C"
            strokeWidth="0.75"
          />
        </svg>

  <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 py-12 sm:py-section lg:py-24">
    {/* Cabecera unificada */}
    <div className="pb-gutter-xl lg:pb-12 border-b border-light-primary/15 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg">
      <div className="flex flex-col gap-gutter-md max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="w-1 h-4 bg-light-secondary shrink-0" aria-hidden="true" />
          <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-widest text-light-secondary uppercase">
            07 / HABLEMOS · ATENCIÓN DIRECTA CON INGENIERÍA
          </span>
        </div>

        <h2 className="font-title font-semibold text-display-md-mobile md:text-display-md leading-tight tracking-tight text-light-primary text-balance">
          ¿Listo para trazar tu proyecto con precisión milimétrica?
        </h2>

        <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-primary/70 max-w-2xl text-pretty">
          Envíanos la ubicación o los alcances de tu predio para programar levantamiento topográfico, deslinde o proyecto arquitectónico.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md shrink-0 w-full sm:w-auto">
        <a
          href="https://wa.me/525549424337?text=Hola%2C%20me%20gustar%C3%ADa%20cotizar%20un%20servicio."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 px-gutter-lg py-gutter-md bg-light-secondary text-light-on-secondary font-body text-[14px] font-semibold tracking-wide transition-colors hover:bg-qc-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface w-full sm:w-auto"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Cotizar por WhatsApp</span>
          <span className="font-mono text-[15px]" aria-hidden="true">
            →
          </span>
        </a>
      </div>
    </div>

    {/* Cuerpo dividido */}
    <div className="pt-gutter-xl lg:pt-12 relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-start">
      <span
        className="hidden lg:block pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 -translate-y-1/2 font-mono text-[14px] text-light-primary/35 select-none"
        aria-hidden="true"
      >
        +
      </span>

      {/* Contacto, horarios y mapa sobre panel azul tinta */}
      <div className="order-last lg:order-none lg:col-span-6 lg:pr-12 min-w-0">
        <div
          className="relative overflow-hidden border border-light-primary/10 p-gutter-lg sm:p-gutter-xl text-light-surface shadow-[0_24px_48px_-28px_rgba(18,32,51,0.55)]"
          style={{
            background: 'linear-gradient(155deg, #122033 0%, #1B3550 55%, #1F3F5E 100%)',
          }}
        >
          <span
            className="pointer-events-none absolute top-0 left-0 h-1 w-16 bg-light-secondary"
            aria-hidden="true"
          />
          <ContactInfo titleAs="h3" />
        </div>
      </div>

      {/* Confirmación o formulario */}
      <div className="lg:col-span-6 lg:border-l lg:border-light-primary/15 lg:pl-12 min-w-0">
        {submitted ? (
          <div className="py-gutter-xl lg:py-10 border-t border-light-primary/15 flex flex-col items-start gap-gutter-lg">
            <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary uppercase">
              SOLICITUD PREPARADA
            </span>

            <h3 className="font-title font-semibold text-headline-lg-mobile md:text-headline-lg leading-tight tracking-tight text-light-primary text-balance">
              Envía tu mensaje en WhatsApp
            </h3>

            <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-primary/75 max-w-lg text-pretty">
              Preparamos tu solicitud. Para que la recibamos, envía el mensaje en WhatsApp.
            </p>

            <div className="pt-gutter-sm flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-md sm:gap-gutter-lg w-full sm:w-auto">
              <a
                href={quoteUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-gutter-lg py-gutter-md bg-light-secondary text-light-on-secondary font-body text-[14px] font-semibold tracking-wide transition-colors hover:bg-qc-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Abrir WhatsApp</span>
                <span className="font-mono text-[15px]" aria-hidden="true">
                  →
                </span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setDetails('');
                }}
                className="font-mono text-[11px] font-medium uppercase tracking-widest text-light-primary underline underline-offset-4 transition-colors hover:text-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                Enviar otra solicitud
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-widest text-light-secondary uppercase">
                {cms?.cotizacionTag ?? 'RESPUESTA EN 24 H · SIN COMPROMISO'}
              </span>

              <h3 className="font-title font-semibold text-headline-lg-mobile md:text-headline-lg leading-tight tracking-tight text-light-primary text-balance">
                {cms?.cotizacionTitulo ??
                  'Recibe tu presupuesto técnico en menos de 24 horas'}
              </h3>

              <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-primary/75 text-pretty">
                {cms?.cotizacionDescripcion ??
                  'Con base en Naucalpan de Juárez, atendemos tanto proyectos industriales y comerciales como terrenos y casas particulares en todo el Estado de México y el Valle de México. Cuéntanos tu alcance y cotizamos sin compromiso.'}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="pt-gutter-lg border-t border-light-primary/15 flex flex-col gap-gutter-lg"
            >
              {/* Tipo de solicitante */}
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-[10px] font-medium tracking-widest text-light-primary/70 uppercase">
                  ¿Quién solicita?
                </span>

                <div
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  role="group"
                  aria-label="Tipo de solicitante"
                >
                  {(
                    [
                      ['commercial', 'Empresa / Comercial'],
                      ['residential', 'Particular / Residencial'],
                    ] as const
                  ).map(([value, label]) => {
                    const isActive = clientType === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setClientType(value)}
                        className={`px-gutter-md py-3 border font-body text-[13px] tracking-wide text-center transition-colors cursor-pointer ${
                          isActive
                            ? 'border-light-primary bg-light-primary text-light-on-primary font-semibold'
                            : 'border-light-primary/20 bg-white/60 text-light-primary hover:border-light-primary font-medium'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Servicio */}
              <div className="flex flex-col gap-gutter-sm">
                <label
                  htmlFor="serviceOption"
                  className="font-mono text-[10px] font-medium tracking-widest text-light-primary/70 uppercase"
                >
                  ¿Qué servicio necesitas?
                </label>

                <select
                  id="serviceOption"
                  name="serviceOption"
                  value={serviceOption}
                  onChange={(e) => setServiceOption(e.target.value as ServiceOption)}
                  className={quoteInputClass}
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

              {/* Nombre y Correo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="name"
                    className="font-mono text-[11px] font-medium text-light-primary"
                  >
                    Tu nombre o empresa *
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    ref={nameInputRef}
                    aria-invalid={formErrorField === 'name'}
                    aria-describedby={formErrorField === 'name' ? 'quote-name-error' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (formErrorField === 'name') {
                        setFormError(null);
                        setFormErrorField(null);
                      }
                    }}
                    placeholder="Ej. Constructora Valle / Arq. Mendoza…"
                    className={quoteInputClass}
                  />
                  {formErrorField === 'name' && (
                    <p id="quote-name-error" role="alert" className="font-mono text-[11px] text-light-secondary">
                      {formError}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="email"
                    className="font-mono text-[11px] font-medium text-light-primary"
                  >
                    Correo electrónico *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    ref={emailInputRef}
                    aria-invalid={formErrorField === 'email'}
                    aria-describedby={formErrorField === 'email' ? 'quote-email-error' : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formErrorField === 'email') {
                        setFormError(null);
                        setFormErrorField(null);
                      }
                    }}
                    placeholder="Ej. nombre@empresa.com…"
                    className={quoteInputClass}
                  />
                  {formErrorField === 'email' && (
                    <p id="quote-email-error" role="alert" className="font-mono text-[11px] text-light-secondary">
                      {formError}
                    </p>
                  )}
                </div>
              </div>

              {/* Ubicación o alcance */}
              <div className="flex flex-col gap-gutter-sm">
                <label
                  htmlFor="details"
                  className="font-mono text-[11px] font-medium text-light-primary"
                >
                  Ubicación del predio o alcance (opcional)
                </label>

                <input
                  id="details"
                  name="details"
                  type="text"
                  autoComplete="off"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Municipio, superficie aproximada o tipo de entrega (DWG, BIM, deslinde)…"
                  className={quoteInputClass}
                />
              </div>

              {/* Error y botón principal */}
              <div className="pt-gutter-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
                <span className="hidden sm:block" aria-hidden="true" />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 px-gutter-lg py-gutter-md bg-light-primary text-light-on-primary font-body text-[14px] font-semibold tracking-wide transition-colors hover:bg-light-secondary active:opacity-90 cursor-pointer w-full sm:w-auto sm:ml-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Enviar por WhatsApp</span>
                  <span className="font-mono text-[15px]" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  </div>
</section>
    </Layout>
  );
}