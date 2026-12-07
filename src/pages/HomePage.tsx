import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CountUpMetric } from '../components/CountUpMetric';
import { HeroArchitecturalBackground, HeroForegroundContours } from '../components/HeroArchitecturalSvg';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES } from '../data/navigation';

type ClientType = 'commercial' | 'residential';
type ServiceOption = 'surveying' | 'architecture' | 'construction' | 'combined';

export function HomePage() {
  const location = useLocation();
  const [clientType, setClientType] = useState<ClientType>('commercial');
  const [serviceOption, setServiceOption] = useState<ServiceOption>('surveying');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [pulsing, setPulsing] = useState(false);
  const pulseTimerRef = useRef<number | null>(null);

  const triggerQuotePulse = () => {
    setPulsing(false);
    if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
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
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    };
  }, [location.hash]);

  const scrollToQuoteWith = (opts: { client?: ClientType; service?: ServiceOption }) => {
    if (opts.client) setClientType(opts.client);
    if (opts.service) setServiceOption(opts.service);
    setSubmitted(false);
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    triggerQuotePulse();
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName) {
      setFormError('Por favor ingresa tu nombre completo o razón social.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Por favor ingresa un correo electrónico válido.');
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Editorial Hero: Expansive Topographic & Architectural Composition */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant lg:h-[calc(100vh-72px)] lg:min-h-[560px] lg:max-h-[820px] flex flex-col justify-center">
        <HeroArchitecturalBackground />

        {/* FOREGROUND CONTENT LAYER (z-10) */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-gutter-lg md:px-page-margin pt-6 pb-2 lg:py-10">
          <div className="max-w-3xl xl:max-w-[54rem] flex flex-col gap-gutter-lg">
            <h1 className="anim-hero-1 font-display text-[2.625rem] sm:text-[3.5rem] md:text-[4.25rem] lg:text-[4.75rem] xl:text-[5.25rem] leading-none tracking-tight text-light-on-surface text-balance">
              Topografía de precisión y arquitectura contemporánea
            </h1>

            <p className="anim-hero-2 font-body text-body-lg text-light-on-surface-variant text-pretty max-w-xl">
              Desde levantamientos de linderos y nubes LiDAR de precisión milimétrica hasta diseño
              arquitectónico integral y gestión de licencias para desarrollos a gran escala y
              propietarios particulares.
            </p>

            <div className="anim-hero-3 flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => scrollToQuoteWith({})}
                className="btn-cta-sheen btn-depth inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
              >
                <span>Solicitar cotización</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest/90 backdrop-blur-sm text-light-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <span>Explorar servicios</span>
              </a>
            </div>
          </div>
        </div>

        <HeroForegroundContours />

        {/* DESKTOP SCROLL-DOWN WAYFINDING CUE */}
        <div className="hidden lg:flex relative z-20 max-w-6xl mx-auto w-full px-gutter-lg md:px-page-margin pb-gutter-md">
          <a
            href="#audiences"
            className="group inline-flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
          >
            <span className="relative w-px h-7 bg-light-outline-variant overflow-hidden" aria-hidden="true">
              <span className="scroll-cue-line absolute inset-0 bg-light-secondary" />
            </span>
            <span className="font-mono text-mono-sm uppercase tracking-wider">
              Explora el proceso · Cotiza en 48 h
            </span>
          </a>
        </div>
      </section>

      {/* Audience Pathways: Unified Frosted Glass Split */}
      <section
        id="audiences"
        className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-section-sm items-start">
          <div data-reveal="left" className="lg:col-span-4 flex flex-col gap-gutter-md lg:sticky lg:top-24">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Alcance a la Medida
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Diseñado para desarrollos corporativos y propiedades privadas
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Ya sea que coordine un parque industrial de varias hectáreas o necesite verificar los
              linderos de una residencia unifamiliar, nuestro equipo se adapta a su proyecto.
            </p>
          </div>

          <div
            data-reveal="up"
            data-reveal-delay="1"
            className="lg:col-span-8 glass-light rounded-lg p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl md:gap-0 md:divide-x md:divide-light-outline-variant"
          >
            {/* Track 01: Enterprise */}
            <article className="group flex flex-col justify-between gap-gutter-lg md:pr-gutter-xl">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    01 · Para Empresas
                  </span>
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    domain
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                    Comercial e Infraestructura
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Desarrolladores, contratistas civiles y campus corporativos
                  </p>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Redes de control GNSS/RTK de gran extensión, fotogrametría UAV en corredores,
                  auditorías de movimiento de tierras y paquetes BIM ejecutivos para licencias.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => scrollToQuoteWith({ client: 'commercial' })}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                >
                  <span>Solicitar propuesta comercial</span>
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>

            {/* Track 02: Residential */}
            <article className="group flex flex-col justify-between gap-gutter-lg md:pl-gutter-xl pt-gutter-xl md:pt-0 border-t md:border-t-0 border-light-outline-variant">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-secondary uppercase">
                    02 · Para Particulares
                  </span>
                  <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                    home_work
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                    Residencial y Lotes Privados
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Propietarios, inversionistas privados y familias
                  </p>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Deslinde catastral legal, subdivisión de terrenos, curvas de nivel para pendientes
                  y proyectos arquitectónicos residenciales listos para trámite municipal.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => scrollToQuoteWith({ client: 'residential' })}
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                >
                  <span>Solicitar cotización residencial</span>
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Core Disciplines & Technology */}
      <section
        id="services"
        data-reveal="up"
        className="relative overflow-hidden bg-light-primary text-light-on-primary py-section-lg"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 600 320"
          fill="none"
          className="svg-sketch-draw pointer-events-none select-none absolute bottom-0 right-0 w-96 md:w-[560px] h-auto text-light-on-primary opacity-[0.07]"
        >
          <path
            pathLength="100"
            d="M40 280H580M80 280V140L190 95V280M190 155H360V280M360 110L490 65V280M490 180H560V280"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            pathLength="100"
            d="M110 280V180H160V280M225 185H275V235H225V185ZM395 130H455V195H395V130Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            pathLength="100"
            d="M80 75H490M80 65V85M190 65V85M360 65V85M490 55V85"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="4 4"
          />
          <circle
            pathLength="100"
            cx="490"
            cy="65"
            r="18"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2 3"
          />
        </svg>

        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div
            data-reveal="up"
            className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-on-primary/20"
          >
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                Disciplinas Base y Tecnología
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                Topografía, levantamientos y diseño arquitectónico integrados
              </h2>
              <p className="font-body text-body-md text-light-on-primary/85 text-pretty">
                Un solo equipo responsable desde el levantamiento inicial del terreno hasta planos
                ejecutivos firmados y supervisión en obra.
              </p>
            </div>
            <Link
              to={ROUTES.viewer3d}
              className="group shrink-0 whitespace-nowrap inline-flex items-center gap-gutter-sm rounded glass-pill px-gutter-lg py-gutter-sm font-label text-label-lg text-light-on-primary hover:bg-light-on-primary/20 transition-colors duration-state-change self-start md:self-auto"
            >
              <span
                className="material-symbols-outlined text-title-md text-light-secondary-container"
                aria-hidden="true"
              >
                view_in_ar
              </span>
              <span>Abrir Visor 3D</span>
              <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          {/* Row 1: Topografía */}
          <button
            type="button"
            onClick={() => scrollToQuoteWith({ service: 'surveying' })}
            data-reveal="up"
            data-reveal-delay="1"
            className="text-left group grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center py-gutter-lg border-b border-light-on-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
          >
            <div className="md:col-span-5 aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-on-primary/10">
              <img
                src={STITCH_IMAGES.surveyingField}
                alt="Equipo de topografía GNSS RTK en terreno costero"
                className="w-full h-full object-cover editorial-img"
              />
            </div>
            <div className="md:col-span-7 flex flex-col gap-gutter-md border-l-2 border-light-secondary-container pl-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                  01 · Topografía
                </span>
                <span className="font-label text-label-md text-light-secondary-container inline-flex items-center gap-gutter-xs">
                  Consultar{' '}
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-primary group-hover:text-light-secondary-container transition-colors duration-state-change">
                Levantamientos Topográficos y Deslindes
              </h3>
              <p className="font-body text-body-md text-light-on-primary/85 text-pretty max-w-xl">
                Modelado de terreno de alta densidad, deslinde de linderos catastrales, mapeo LiDAR
                con dron y redes de control geodésico.
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs font-mono text-mono-sm text-light-on-primary/80">
                <span>GNSS / RTK</span>
                <span>·</span>
                <span>UAV LiDAR</span>
                <span>·</span>
                <span>Planos Catastrales</span>
              </div>
            </div>
          </button>

          {/* Row 2: Arquitectura */}
          <button
            type="button"
            onClick={() => scrollToQuoteWith({ service: 'architecture' })}
            data-reveal="up"
            data-reveal-delay="2"
            className="text-left group grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center py-gutter-lg border-b border-light-on-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
          >
            <div className="md:col-span-7 flex flex-col gap-gutter-md order-2 md:order-1 border-l-2 border-light-on-primary/40 pl-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                  02 · Arquitectura
                </span>
                <span className="font-label text-label-md text-light-secondary-container inline-flex items-center gap-gutter-xs">
                  Consultar{' '}
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-primary group-hover:text-light-secondary-container transition-colors duration-state-change">
                Diseño Arquitectónico y BIM
              </h3>
              <p className="font-body text-body-md text-light-on-primary/85 text-pretty max-w-xl">
                Arquitectura comercial y residencial adaptada al sitio, coordinación BIM 3D, detalle
                estructural y gestión de permisos.
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs font-mono text-mono-sm text-light-on-primary/80">
                <span>BIM 3D</span>
                <span>·</span>
                <span>Licencias</span>
                <span>·</span>
                <span>Planes Maestros</span>
              </div>
            </div>
            <div className="md:col-span-5 aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-on-primary/10 order-1 md:order-2">
              <img
                src={STITCH_IMAGES.architectureStudio}
                alt="Estudio de diseño arquitectónico con planos técnicos y tableta BIM 3D"
                className="w-full h-full object-cover editorial-img"
              />
            </div>
          </button>

          {/* Row 3: Control y Supervisión */}
          <Link
            to={ROUTES.serviceDetail('supervision-topografia')}
            data-reveal="up"
            data-reveal-delay="3"
            className="group grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center py-gutter-lg border-b border-light-on-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
          >
            <div className="md:col-span-5 aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-on-primary/10">
              <img
                src={STITCH_IMAGES.constructionSupervision}
                alt="Supervisión topográfica y control geométrico en obra"
                className="w-full h-full object-cover editorial-img"
              />
            </div>
            <div className="md:col-span-7 flex flex-col gap-gutter-md border-l-2 border-light-secondary-container pl-gutter-lg">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                  03 · Control y Supervisión
                </span>
                <span className="font-label text-label-md text-light-secondary-container inline-flex items-center gap-gutter-xs">
                  Consultar{' '}
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    north_east
                  </span>
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-primary group-hover:text-light-secondary-container transition-colors duration-state-change">
                Supervisión de Topografía y Control en Obra
              </h3>
              <p className="font-body text-body-md text-light-on-primary/85 text-pretty max-w-xl">
                Trazo y nivelación de ejes estructurales, verificación geométrica en sitio,
                colocación de testigos reflejantes y levantamientos as-built.
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs font-mono text-mono-sm text-light-on-primary/80">
                <span>Trazo de Ejes</span>
                <span>·</span>
                <span>Control de Niveles</span>
                <span>·</span>
                <span>Control As-Built</span>
              </div>
            </div>
          </Link>

          {/* Precision Equipment & Reliability Frosted Glass Bar */}
          <div
            data-reveal="up"
            data-reveal-delay="1"
            className="glass-dark rounded-md p-gutter-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <CountUpMetric target={2} prefix="±" suffix=" mm" fallbackText="±2 mm" />
              <span className="font-body text-body-sm text-light-on-primary/85">
                Receptores RTK-GNSS multibanda
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <CountUpMetric target={300} suffix=" pts/m²" fallbackText="300 pts/m²" />
              <span className="font-body text-body-sm text-light-on-primary/85">
                Densidad de nube de puntos LiDAR
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <CountUpMetric target={10} prefix="+" suffix=" Años" fallbackText="+10 Años" />
              <span className="font-body text-body-sm text-light-on-primary/85">
                Experiencia en campo y gabinete
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <CountUpMetric target={200} prefix="+" fallbackText="+200" />
              <span className="font-body text-body-sm text-light-on-primary/85">
                Proyectos entregados en 14 estados
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section id="projects" className="bg-light-surface border-b border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div
            data-reveal="up"
            className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant"
          >
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Obra Seleccionada
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Proyectos comerciales y residenciales recientes
              </h2>
            </div>
            <Link
              to={ROUTES.projects}
              className="group inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span>Ver portafolio completo</span>
              <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="flex flex-col gap-section-sm">
            {/* Featured Project 1 */}
            <article
              data-reveal="up"
              data-reveal-delay="1"
              className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
            >
              <Link
                to={ROUTES.projectDetail('meridian')}
                className="lg:col-span-8 relative aspect-[16/9] w-full bg-light-surface-container-low overflow-hidden rounded-sm border border-light-outline-variant block"
              >
                <img
                  src={STITCH_IMAGES.meridianCampus}
                  alt="Campus corporativo de concreto y cristal en el Centro Logístico Meridian"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute top-gutter-md right-gutter-md font-mono text-mono-sm text-light-on-primary bg-light-primary/80 px-gutter-sm py-0.5 rounded-sm tabular-nums">
                  19.642° N · 99.210° O
                </span>
                <span className="absolute bottom-gutter-md left-gutter-md bg-light-primary/90 rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  LiDAR + BIM · 42 Hectáreas
                </span>
              </Link>
              <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                  <span className="font-display text-display-md text-light-primary/65 tabular-nums leading-none" aria-hidden="true">
                    01
                  </span>
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    Encargo Comercial · UTM-14N
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance pt-gutter-xs">
                  <Link to={ROUTES.projectDetail('meridian')} className="hover:text-light-primary transition-colors">
                    Centro Logístico y Corporativo Meridian
                  </Link>
                </h3>
                <p className="font-body text-body-sm text-light-secondary text-balance">
                  Levantamiento LiDAR, control de terracerías y envolvente arquitectónica
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Entregamos la red de control georreferenciada completa y el paquete ejecutivo de
                  licencias por etapas 3 semanas antes de lo programado.
                </p>
                <div className="pt-gutter-xs">
                  <Link
                    to={ROUTES.projectDetail('meridian')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                  >
                    <span>Ver caso completo</span>
                    <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Featured Project 2 */}
            <article
              data-reveal="up"
              data-reveal-delay="1"
              className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-section-sm border-t border-light-outline-variant"
            >
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm order-2 lg:order-1">
                <div className="flex items-baseline justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                  <span className="font-display text-display-md text-light-secondary/75 tabular-nums leading-none" aria-hidden="true">
                    02
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary uppercase">
                    Encargo Residencial · Loma Costera
                  </span>
                </div>
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance pt-gutter-xs">
                  Residencia en Ladera Vista Verde
                </h3>
                <p className="font-body text-body-sm text-light-secondary text-balance">
                  Curvas de nivel en pendiente y diseño arquitectónico a la medida
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Integramos levantamiento topográfico a cada 0.25 m en pendiente pronunciada con
                  arquitectura en voladizo de concreto y madera.
                </p>
                <div className="pt-gutter-xs">
                  <Link
                    to={`${ROUTES.viewer3d}?project=vista-verde`}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                  >
                    <span>Inspeccionar modelo 3D</span>
                    <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                      view_in_ar
                    </span>
                  </Link>
                </div>
              </div>
              <Link
                to={`${ROUTES.viewer3d}?project=vista-verde`}
                className="lg:col-span-7 relative aspect-[16/9] w-full bg-light-surface-container-low overflow-hidden rounded-sm border border-light-outline-variant order-1 lg:order-2 block"
              >
                <img
                  src={STITCH_IMAGES.vistaVerde}
                  alt="Residencia moderna Vista Verde en ladera con terrazas de concreto en voladizo"
                  className="w-full h-full object-cover editorial-img"
                />
                <span className="absolute top-gutter-md right-gutter-md font-mono text-mono-sm text-light-on-primary bg-light-primary/80 px-gutter-sm py-0.5 rounded-sm tabular-nums">
                  COTA +104.50 m
                </span>
                <span className="absolute bottom-gutter-md left-gutter-md glass-dark rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                  Curvas 0.25 m · 1,450 m²
                </span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Customer Testimonials & Reviews */}
      <section
        id="reviews"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div
            data-reveal="up"
            className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant"
          >
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Reseñas de Clientes
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Respaldados por desarrolladores y propietarios particulares
              </h2>
            </div>
            <div className="flex items-center gap-gutter-md border-l-2 border-light-secondary pl-gutter-md self-start md:self-auto">
              <div className="flex items-center gap-gutter-xs text-light-secondary" aria-label="4.9 de 5 estrellas">
                {[0, 1, 2, 3, 4].map((star) => (
                  <span
                    key={star}
                    className="material-symbols-outlined text-title-md"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <div className="flex items-baseline gap-gutter-sm">
                <span className="font-headline text-title-md text-light-on-surface tabular-nums whitespace-nowrap">
                  4.9 / 5.0
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  68 reseñas verificadas
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl md:gap-0 md:divide-x md:divide-light-outline-variant">
            <blockquote
              data-reveal="up"
              data-reveal-delay="1"
              className="flex flex-col justify-between gap-gutter-lg md:pr-gutter-xl"
            >
              <div className="flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  Comercial · 42 Hectáreas
                </span>
                <p className="font-body text-body-lg text-light-on-surface text-pretty border-l-2 border-light-primary pl-gutter-lg">
                  “Su red de control GNSS y los entregables LiDAR se integraron sin fricciones con
                  nuestro equipo estructural BIM. Liberamos los permisos municipales de terracerías
                  tres semanas antes del programa base.”
                </p>
              </div>
              <footer className="flex flex-col gap-gutter-xs pl-gutter-lg">
                <span className="font-title text-title-md text-light-on-surface">Carlos Mendoza</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Director de Ingeniería Civil · Grupo Meridian
                </span>
              </footer>
            </blockquote>

            <blockquote
              data-reveal="up"
              data-reveal-delay="2"
              className="flex flex-col justify-between gap-gutter-lg md:pl-gutter-xl pt-gutter-xl md:pt-0 border-t md:border-t-0 border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-secondary uppercase">
                  Residencial · Casa a la Medida
                </span>
                <p className="font-body text-body-lg text-light-on-surface text-pretty border-l-2 border-light-secondary pl-gutter-lg">
                  “Necesitábamos tanto el deslinde legal como los planos arquitectónicos en ladera
                  para nuestro lote familiar. Explicaron cada restricción y curva de nivel con
                  claridad y gestionaron los permisos sin sorpresas.”
                </p>
              </div>
              <footer className="flex flex-col gap-gutter-xs pl-gutter-lg">
                <span className="font-title text-title-md text-light-on-surface">Sofía Navarro</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Propietaria Particular · Vista Verde
                </span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* Client Logos Strip */}
      <section
        id="clients"
        data-reveal="up"
        className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant py-section-sm"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 500 180"
          fill="none"
          className="svg-sketch-draw pointer-events-none select-none absolute inset-y-0 left-0 w-80 md:w-[460px] h-full text-light-primary opacity-[0.05]"
        >
          <path pathLength="100" d="M-20 40C60 22 135 55 215 44C295 33 360 10 440 28" stroke="currentColor" strokeWidth="1.2" />
          <path pathLength="100" d="M-20 82C65 62 140 96 225 84C305 72 375 48 465 68" stroke="currentColor" strokeWidth="1" />
          <path pathLength="100" d="M-20 124C72 102 150 138 238 124C318 112 388 86 485 108" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg">
          <div data-reveal="up" className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Clientes y Desarrolladores
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Confianza probada en proyectos comerciales, industriales y residenciales
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-gutter-lg gap-y-gutter-lg items-center pt-gutter-md border-t border-light-outline-variant">
            <div data-reveal="up" data-reveal-delay="1" className="flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
                <path d="M12 2a10 10 0 1 0 10 10h-5a5 5 0 1 1-5-5V2Z" />
                <circle cx="17" cy="7" r="2.5" />
              </svg>
              <span className="font-label text-label-lg">Grupo Meridian</span>
            </div>

            <div data-reveal="up" data-reveal-delay="2" className="flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
                <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" />
                <polygon points="12,7 16.5,9.5 16.5,14.5 12,17 7.5,14.5 7.5,9.5" fill="#F8FAF8" />
              </svg>
              <span className="font-label text-label-lg">Altiplano Dev</span>
            </div>

            <div data-reveal="up" data-reveal-delay="3" className="flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
                <rect x="3" y="4" width="5" height="16" rx="1" />
                <rect x="10" y="8" width="5" height="12" rx="1" opacity="0.7" />
                <rect x="17" y="4" width="4" height="16" rx="1" />
              </svg>
              <span className="font-label text-label-lg">Vanguard Civil</span>
            </div>

            <div data-reveal="up" data-reveal-delay="4" className="flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
                <rect x="12" y="2" width="14" height="14" rx="2" transform="rotate(45 12 2)" />
                <circle cx="12" cy="12" r="3" fill="#F8FAF8" />
              </svg>
              <span className="font-label text-label-lg">Norte Infra</span>
            </div>

            <div data-reveal="up" data-reveal-delay="5" className="flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
                <path d="M4 17L12 5L20 17H15.5L12 11.5L8.5 17H4Z" />
                <rect x="7" y="18.5" width="10" height="2.5" rx="1" />
              </svg>
              <span className="font-label text-label-lg">Solís Arquitectos</span>
            </div>

            <div data-reveal="up" data-reveal-delay="5" className="flex items-center gap-gutter-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 shrink-0">
                <rect x="3" y="3" width="8" height="8" rx="1.5" />
                <rect x="13" y="3" width="8" height="8" rx="4" />
                <rect x="3" y="13" width="8" height="8" rx="4" />
                <rect x="13" y="13" width="8" height="8" rx="1.5" opacity="0.65" />
              </svg>
              <span className="font-label text-label-lg">Horizonte Urbano</span>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section
        id="blog"
        className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div
            data-reveal="up"
            className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant"
          >
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Publicaciones Recientes
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Conocimiento y perspectiva técnica.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Explora nuestros artículos sobre topografía, arquitectura y construcción.
              </p>
            </div>
            <Link
              to={ROUTES.blog}
              className="group shrink-0 inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors duration-state-change self-start md:self-auto"
            >
              <span>Ver todos los artículos</span>
              <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            {/* Lead Featured Article */}
            <article
              data-reveal="up"
              data-reveal-delay="1"
              className="group lg:col-span-6 flex flex-col justify-between gap-gutter-md lg:pr-gutter-lg lg:border-r lg:border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-md">
                <Link
                  to={ROUTES.blogArticle('levantamiento-topografico')}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
                >
                  <img
                    src={STITCH_IMAGES.surveyingField}
                    alt="Equipo de topografía realizando medición en campo"
                    className="w-full h-full object-cover editorial-img"
                  />
                  <span className="absolute top-gutter-md left-gutter-md font-mono text-mono-sm text-light-on-primary bg-light-primary/85 px-gutter-sm py-0.5 rounded-sm uppercase">
                    01 · Destacado
                  </span>
                </Link>
                <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
                  <span className="font-mono text-mono-sm text-light-primary uppercase">Topografía</span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    14 OCT 2026
                  </span>
                </div>
                <h3 className="font-display text-headline-lg text-light-on-surface text-balance group-hover:text-light-primary transition-colors duration-state-change">
                  <Link to={ROUTES.blogArticle('levantamiento-topografico')}>
                    ¿Qué es un levantamiento topográfico y para qué sirve?
                  </Link>
                </h3>
              </div>
              <div className="pt-gutter-xs">
                <Link
                  to={ROUTES.blogArticle('levantamiento-topografico')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-tertiary transition-colors duration-state-change"
                >
                  <span>Leer artículo completo</span>
                  <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>

            {/* Secondary Editorial Index Rows */}
            <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-light-outline-variant">
              <article
                data-reveal="up"
                data-reveal-delay="2"
                className="group grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center pb-gutter-xl"
              >
                <Link
                  to={ROUTES.blogArticle('que-contiene-un-plano-arquitectonico')}
                  className="sm:col-span-5 aspect-[4/3] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
                >
                  <img
                    src={STITCH_IMAGES.architectureStudio}
                    alt="Planos arquitectónicos y documentación técnica en estudio"
                    className="w-full h-full object-cover editorial-img"
                  />
                </Link>
                <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-secondary uppercase">
                      02 · Arquitectura
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      08 OCT 2026
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface text-balance group-hover:text-light-primary transition-colors duration-state-change">
                    <Link to={ROUTES.blogArticle('que-contiene-un-plano-arquitectonico')}>
                      ¿Qué información debe contener un plano arquitectónico?
                    </Link>
                  </h3>
                  <Link
                    to={ROUTES.blogArticle('que-contiene-un-plano-arquitectonico')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:text-light-tertiary transition-colors duration-state-change pt-gutter-xs"
                  >
                    <span>Leer artículo</span>
                    <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>

              <article
                data-reveal="up"
                data-reveal-delay="3"
                className="group grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg items-center pt-gutter-xl"
              >
                <Link
                  to={ROUTES.blogArticle('importancia-estudios-preliminares')}
                  className="sm:col-span-5 aspect-[4/3] w-full overflow-hidden rounded-sm bg-light-surface-container border border-light-outline-variant block"
                >
                  <img
                    src={STITCH_IMAGES.constructionSupervision}
                    alt="Ingeniero civil supervisando estudios preliminares y obra"
                    className="w-full h-full object-cover editorial-img"
                  />
                </Link>
                <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary uppercase">
                      03 · Estudios Técnicos
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      02 OCT 2026
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface text-balance group-hover:text-light-primary transition-colors duration-state-change">
                    <Link to={ROUTES.blogArticle('importancia-estudios-preliminares')}>
                      La importancia de los estudios preliminares antes de construir.
                    </Link>
                  </h3>
                  <Link
                    to={ROUTES.blogArticle('importancia-estudios-preliminares')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:text-light-tertiary transition-colors duration-state-change pt-gutter-xs"
                  >
                    <span>Leer artículo</span>
                    <span className="material-symbols-outlined text-title-md arrow-shift" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Quote & Consultation Section */}
      <section id="quote" data-reveal="up" className="relative overflow-hidden bg-light-surface py-section-lg scroll-mt-20">
        <svg
          aria-hidden="true"
          viewBox="0 0 520 380"
          fill="none"
          className="svg-sketch-draw pointer-events-none select-none absolute -bottom-8 -right-8 w-96 md:w-[500px] h-auto text-light-primary opacity-[0.06]"
        >
          <rect pathLength="100" x="60" y="60" width="380" height="240" stroke="currentColor" strokeWidth="1.2" />
          <path pathLength="100" d="M60 180H260V300M260 60V180H440" stroke="currentColor" strokeWidth="1" />
          <path pathLength="100" d="M260 180C295 180 320 155 320 120" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <path pathLength="100" d="M20 320C110 290 210 340 310 315C400 292 465 315 510 295" stroke="currentColor" strokeWidth="1.1" />
          <path pathLength="100" d="M20 350C115 320 215 368 315 342C405 320 468 340 510 322" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div data-reveal="left" className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Inicie su Proyecto
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Solicite una cotización o asesoría en sitio
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Comparta la ubicación del predio y el tipo de proyecto. Un topógrafo o arquitecto
                titulado revisará las condiciones y le enviará un alcance y presupuesto claro en 48
                horas.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
              <div data-reveal="up" data-reveal-delay="1" className="py-gutter-md flex items-baseline gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-secondary">01</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  Verificación de coordenadas y datum catastral del predio
                </span>
              </div>
              <div data-reveal="up" data-reveal-delay="2" className="py-gutter-md flex items-baseline gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-secondary">02</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  Definición técnica de alcance GNSS, UAV LiDAR o BIM
                </span>
              </div>
              <div data-reveal="up" data-reveal-delay="3" className="py-gutter-md flex items-baseline gap-gutter-md">
                <span className="font-mono text-mono-sm text-light-secondary">03</span>
                <span className="font-body text-body-sm text-light-on-surface">
                  Propuesta de honorarios y programa entregada en 48 h
                </span>
              </div>
            </div>
          </div>

          <form
            id="quote-form"
            onSubmit={handleSubmit}
            noValidate
            data-reveal="right"
            data-reveal-delay="1"
            className={`lg:col-span-7 glass-light rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg ${
              pulsing ? 'quote-form-pulse' : ''
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {/* Client Type Selector */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Tipo de cliente
                </span>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="clientType"
                      value="commercial"
                      checked={clientType === 'commercial'}
                      onChange={() => setClientType('commercial')}
                      className="peer sr-only"
                    />
                    <span className="flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-surface-variant peer-checked:border-light-primary peer-checked:bg-light-primary-container peer-checked:text-light-on-primary-container transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        domain
                      </span>
                      <span>Empresa</span>
                    </span>
                  </label>
                  <label className="cursor-pointer">
                    <input
                      type="radio"
                      name="clientType"
                      value="residential"
                      checked={clientType === 'residential'}
                      onChange={() => setClientType('residential')}
                      className="peer sr-only"
                    />
                    <span className="flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-label text-label-lg text-light-on-surface-variant peer-checked:border-light-primary peer-checked:bg-light-primary-container peer-checked:text-light-on-primary-container transition-colors duration-state-change">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        person
                      </span>
                      <span>Particular</span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Service Discipline */}
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Servicio requerido
                </span>
                <select
                  id="service-select"
                  name="service"
                  value={serviceOption}
                  onChange={(e) => setServiceOption(e.target.value as ServiceOption)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                >
                  <option value="surveying">Levantamiento Topográfico y Deslinde</option>
                  <option value="architecture">Diseño Arquitectónico y Licencias</option>
                  <option value="construction">Construcción y Supervisión de Obra</option>
                  <option value="combined">Paquete Integral Topografía + Arquitectura</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Nombre completo o empresa
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  placeholder="ej. Elena Morales / Grupo Constructora"
                  aria-describedby="quote-name-hint"
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                />
                <span id="quote-name-hint" className="font-body text-body-sm text-light-on-surface-variant">
                  Incluya razón social para licitaciones comerciales
                </span>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Correo electrónico
                </span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md text-light-outline absolute left-gutter-md pointer-events-none"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="proyectos@empresa.com"
                    inputMode="email"
                    aria-describedby="quote-email-hint"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
                  />
                </div>
                <span id="quote-email-hint" className="font-body text-body-sm text-light-on-surface-variant">
                  Le enviaremos aquí su alcance y cotización
                </span>
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Ubicación del predio y superficie aproximada
              </span>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Indique ubicación del terreno, superficie aproximada (m² o hectáreas) y plazo estimado..."
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors duration-state-change"
              />
            </label>

            {formError && (
              <div
                role="alert"
                className="rounded border border-light-error/30 bg-light-error-container px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-error-container"
              >
                {formError}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-xl py-gutter-md font-label text-label-lg btn-depth hover:bg-light-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 active:opacity-90"
              >
                <span>Solicitar cotización</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
              </button>

              {submitted && (
                <span id="quote-confirmation" className="font-body text-body-sm text-light-primary" role="status">
                  Solicitud recibida ({clientType === 'commercial' ? 'Empresa' : 'Particular'}) —
                  nuestra mesa técnica responderá a {email} en un plazo máximo de 48 horas.
                </span>
              )}
            </div>

            <p className="font-body text-body-sm text-light-on-surface-variant">
              Al enviar esta solicitud, confirmas haber leído nuestro{' '}
              <Link
                to={ROUTES.privacy}
                className="text-light-primary underline underline-offset-4 hover:text-light-secondary"
              >
                Aviso de Privacidad
              </Link>{' '}
              y{' '}
              <Link
                to={ROUTES.terms}
                className="text-light-primary underline underline-offset-4 hover:text-light-secondary"
              >
                Términos y Condiciones
              </Link>
              .
            </p>
          </form>
        </div>
      </section>

      {/* Contact & Location Details */}
      <section id="contact" className="bg-light-surface-container-low border-t border-light-outline-variant py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div
            data-reveal="up"
            className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant"
          >
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Contacto y Ubicación
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Visite nuestro estudio o contacte a la mesa técnica
              </h2>
            </div>
            <button
              type="button"
              onClick={() => scrollToQuoteWith({})}
              className="shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-md font-label text-label-lg btn-depth hover:bg-light-tertiary transition-colors duration-state-change self-start md:self-auto"
            >
              <span>Solicitar cotización</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_upward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
            <div
              data-reveal="up"
              data-reveal-delay="1"
              className="flex flex-col justify-between gap-gutter-md border-t-2 border-light-primary pt-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    location_on
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Oficina Central y Estudio
                  </h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Av. Paseo de la Reforma 412, Int. 802, Col. Juárez, 06600
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                LUN – VIE · 8:30 AM – 6:00 PM
              </span>
            </div>

            <div
              data-reveal="up"
              data-reveal-delay="2"
              className="flex flex-col justify-between gap-gutter-md border-t-2 border-light-secondary pt-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-secondary" aria-hidden="true">
                    call
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Teléfono y Correo Directo
                  </h3>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <a
                    href="tel:+525523489100"
                    className="font-body text-body-md text-light-primary hover:underline tabular-nums"
                  >
                    +52 (55) 2348-9100
                  </a>
                  <a
                    href="mailto:projects@topografiaqc.com"
                    className="font-body text-body-md text-light-primary hover:underline"
                  >
                    projects@topografiaqc.com
                  </a>
                  <a
                    href="https://wa.me/525523489100"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-secondary hover:underline pt-gutter-xs"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span>WhatsApp directo</span>
                  </a>
                </div>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                SOPORTE DE DESPLIEGUE EN CAMPO 24 H
              </span>
            </div>

            <div
              data-reveal="up"
              data-reveal-delay="3"
              className="flex flex-col justify-between gap-gutter-md border-t-2 border-light-primary pt-gutter-md"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                    explore
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    Cobertura de Servicio
                  </h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Despliegue metropolitano y regional para corredores comerciales, parques
                  industriales y lotes residenciales.
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                SEDE: 19.4270° N, 99.1677° O
              </span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
