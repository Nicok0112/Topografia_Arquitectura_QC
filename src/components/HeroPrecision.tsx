import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { STITCH_IMAGES } from '../data/assets';
import { useGoogleBusiness } from '../hooks/useGoogleBusiness';

interface HeroPrecisionProps {
  titulo?: string;
  subtitulo?: string;
  btnPrimario?: string;
  btnSecundario?: string;
  /** Se mantiene opcional por compatibilidad con llamadas existentes */
  whatsappUrl?: string;
  /** Ruta de destino para el botón principal de cotización */
  contactoUrl?: string;
  mostrarServicios: boolean;
  /** Canvas o dibujo de la Casa Ladera */
  ilustracion?: ReactNode;
}

const MAPS_URL =
  'https://www.google.com/maps/place//data=!4m2!3m1!1s0x85d2038b93040b6b:0xa02736eaaf43a7ae';

function SurveyingHeroImage() {
  return (
    <figure className="hero-photo-reveal group relative h-full w-full overflow-hidden border border-light-outline-variant bg-light-primary">
      <img
        src={STITCH_IMAGES.surveyingField}
        alt="Equipo de topografía realizando mediciones con estación total en una obra."
        width={1600}
        height={1200}
        className="hero-photo-zoom absolute inset-0 h-full w-full object-cover object-center contrast-[1.06] saturate-[0.92] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-light-primary/60 via-light-primary/10 to-transparent"
        aria-hidden="true"
      />

      {/* Línea de escaneo láser inicial (pasa una sola vez al cargar) */}
      <div
        aria-hidden="true"
        className="hero-scan-line pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#5BA8E8] to-transparent shadow-[0_0_12px_rgba(91,168,232,0.85)]"
      />

      {/* Curvas de nivel que se dibujan progresivamente */}
      <svg
        aria-hidden="true"
        viewBox="0 0 640 480"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#5BA8E8]"
      >
        <path
          d="M-20 344C70 308 126 355 218 326C309 298 384 282 473 316C550 346 605 344 670 303"
          pathLength="101"
          stroke="currentColor"
          strokeWidth="1.6"
          className="hero-contour-draw hero-contour-1"
        />
        <path
          d="M-20 386C76 349 135 396 228 368C320 340 392 324 482 358C556 386 610 386 670 345"
          pathLength="101"
          stroke="white"
          strokeOpacity="0.8"
          strokeWidth="1.2"
          className="hero-contour-draw hero-contour-2"
        />
        <path
          d="M-20 428C82 390 144 438 239 410C331 383 403 366 491 400C566 428 616 428 670 387"
          pathLength="101"
          stroke="white"
          strokeOpacity="0.55"
          strokeWidth="1"
          className="hero-contour-draw hero-contour-3"
        />
      </svg>

      {/* Miras topográficas de esquina */}
      <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-l-2 border-t-2 border-white/45" />
      <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-r-2 border-t-2 border-white/45" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-r-2 border-b-2 border-white/45" />

      {/* Punto de referencia topográfico pulsante (entra tras el escaneo) */}
      <div
        aria-hidden="true"
        className="hero-gps-lock pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 bg-light-primary/85 backdrop-blur-xs px-2.5 py-1 border border-white/25"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5BA8E8] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5BA8E8]" />
        </span>
        <span className="font-mono text-[10px] tracking-widest text-white/95 uppercase">
          19.5043° N · 99.2643° W
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hero-gps-lock pointer-events-none hidden sm:flex absolute bottom-4 right-5 items-center gap-1.5 bg-light-secondary/90 px-2.5 py-1 border border-white/20"
      >
        <span className="font-mono text-[10px] font-semibold tracking-widest text-white uppercase">
          PRECISIÓN ±2 MM
        </span>
      </div>
    </figure>
  );
}

export function HeroPrecision({
  titulo,
  subtitulo,
  btnPrimario,
  btnSecundario,
  contactoUrl = '/contacto',
  mostrarServicios,
  ilustracion,
}: HeroPrecisionProps) {
  const google = useGoogleBusiness();
  const heroMapsUrl = google.googleMapsUrl ?? MAPS_URL;
  const heroRating = typeof google.ratingPromedio === 'number' ? google.ratingPromedio.toFixed(1) : '4.8';
  const heroBusinessName = google.name ?? 'Topografía y Arquitectura QC';

  const heroVisual = ilustracion ?? <SurveyingHeroImage />;

  return (
    <section className="relative overflow-hidden bg-light-primary border-b border-white/20">
      {/* Estilos encapsulados de la animación de entrada */}
      <style>{`
        @keyframes heroFadeUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroPhotoReveal {
          0% {
            opacity: 0;
            clip-path: inset(0 0 12% 0);
          }
          100% {
            opacity: 1;
            clip-path: inset(0 0 0 0);
          }
        }

        @keyframes heroPhotoZoom {
          0% {
            transform: scale(1.07);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes heroScanSweep {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          12% {
            opacity: 0.95;
          }
          85% {
            opacity: 0.85;
          }
          100% {
            transform: translateY(360px);
            opacity: 0;
          }
        }

        @keyframes heroContourDraw {
          0% {
            stroke-dashoffset: 101;
            opacity: 0.2;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }

        @keyframes heroBlueprintDraw {
          0% {
            stroke-dashoffset: 101;
            opacity: 0;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }

        .hero-enter-0 {
          opacity: 0;
          animation: heroFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards;
        }
        .hero-enter-1 {
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.16s forwards;
        }
        .hero-enter-2 {
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.28s forwards;
        }
        .hero-enter-3 {
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.4s forwards;
        }
        .hero-enter-footer {
          opacity: 0;
          animation: heroFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.55s forwards;
        }

        .hero-photo-reveal {
          animation: heroPhotoReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }
        .hero-photo-zoom {
          animation: heroPhotoZoom 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }
        .hero-scan-line {
          opacity: 0;
          animation: heroScanSweep 1.25s cubic-bezier(0.4, 0, 0.2, 1) 0.35s forwards;
        }

        .hero-contour-draw {
          stroke-dasharray: 101;
          stroke-dashoffset: 101;
        }
        .hero-contour-1 {
          animation: heroContourDraw 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.55s forwards;
        }
        .hero-contour-2 {
          animation: heroContourDraw 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.72s forwards;
        }
        .hero-contour-3 {
          animation: heroContourDraw 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.88s forwards;
        }

        .hero-gps-lock {
          opacity: 0;
          animation: heroFadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.95s forwards;
        }

        .hero-blueprint-line {
          stroke-dasharray: 101;
          stroke-dashoffset: 101;
          animation: heroBlueprintDraw 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.25s forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-enter-0,
          .hero-enter-1,
          .hero-enter-2,
          .hero-enter-3,
          .hero-enter-footer,
          .hero-photo-reveal,
          .hero-photo-zoom,
          .hero-gps-lock,
          .hero-contour-draw,
          .hero-blueprint-line {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            clip-path: none !important;
            stroke-dashoffset: 0 !important;
          }
          .hero-scan-line {
            display: none;
          }
        }
      `}</style>

      {/* Trazos arquitectónicos de fondo que se dibujan al iniciar */}
      <svg
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[58%] h-full"
        viewBox="0 0 820 560"
        fill="none"
        preserveAspectRatio="xMaxYMid slice"
        aria-hidden="true"
      >
        <rect
          x="480"
          y="60"
          width="290"
          height="230"
          pathLength="101"
          fill="#FFFFFF"
          fillOpacity="0.06"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="1"
          className="hero-blueprint-line"
        />
        <line
          x1="360"
          y1="430"
          x2="790"
          y2="430"
          pathLength="101"
          stroke="#FFFFFF"
          strokeOpacity="0.18"
          strokeWidth="1"
          className="hero-blueprint-line"
        />
        <line
          x1="650"
          y1="42"
          x2="770"
          y2="42"
          pathLength="101"
          stroke="#FFFFFF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          className="hero-blueprint-line"
        />
        <line
          x1="770"
          y1="42"
          x2="770"
          y2="120"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-8 pb-7 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col items-start text-left gap-4">
          {/* Enlace compacto a Google Maps envuelto en cápsula (pill) */}
          <a
            href={heroMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${heroBusinessName}: calificación de ${heroRating} de 5 estrellas en Google Maps`}
            className="hero-enter-0 group inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-light-outline-variant bg-white/85 px-3.5 py-1.5 font-mono text-xs text-light-on-surface-variant shadow-xs backdrop-blur-xs transition-[transform,border-color,background-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-light-primary hover:bg-white hover:text-light-primary hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
          >
            <svg
              className="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="shrink-0 font-display text-sm font-bold text-light-primary">{heroRating}</span>
            <span className="shrink-0 font-body text-[14px] leading-none tracking-[0.08em] text-[#C8933B]" aria-hidden="true">
              ★★★★★
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-light-outline-variant" aria-hidden="true" />
            <span className="font-medium transition-colors group-hover:text-light-primary">
              {heroBusinessName}
            </span>
            <svg
              className="h-3.5 w-3.5 shrink-0 text-light-on-surface-variant transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-light-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>

          <h1 className="hero-enter-1 font-title font-bold text-[clamp(2.1rem,4.8vw,3.6rem)] leading-[1.08] tracking-tight text-white text-balance">
            {titulo ?? 'Topografía y arquitectura integral para la construcción'}
          </h1>

          <p className="hero-enter-2 font-body text-[15px] leading-relaxed text-white/80 max-w-[540px]">
            {subtitulo ??
              'Levantamientos, deslindes y diseño arquitectónico en Naucalpan y el Valle de México. Equipos calibrados y trato directo.'}
          </p>

          <div className="hero-enter-3 flex flex-wrap items-center gap-3 pt-1">
            <Link
              to={contactoUrl}
              className="group inline-flex items-center justify-center gap-2.5 h-12 bg-white text-light-primary px-gutter-lg text-[14px] font-semibold hover:bg-white/90 transition-[transform,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2"
            >
              <span>{btnPrimario ?? 'Solicitar cotización'}</span>
              <svg
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>

            {mostrarServicios && (
              <a
                href="#services"
                className="inline-flex items-center justify-center h-12 border border-white text-white px-gutter-lg text-[14px] font-semibold hover:bg-white hover:text-light-primary transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
              >
                {btnSecundario ?? 'Explorar servicios'}
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-2.5">
          <div className="relative w-full h-[250px] sm:h-[310px] lg:h-[350px] overflow-hidden">
            {heroVisual}
          </div>
          {heroVisual && (
            <span className="hero-enter-3 font-mono font-medium text-[11px] tracking-widest text-white uppercase">
              Levantamiento topográfico en campo
            </span>
          )}
        </div>
      </div>

      {/* Franja inferior visible completa arriba del pliegue */}
      <div className="hero-enter-footer relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin">
        <div className="border-t border-white/20 py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-y-2 gap-x-gutter-lg text-[11px] font-mono font-medium tracking-wider uppercase">
          <span className="text-white">Base en Naucalpan, Edomex · Cotización en 24 h</span>
          <span className="text-white/70">
            Naucalpan · Atizapán · Tlalnepantla · Huixquilucan
          </span>
          <span className="text-[#5BA8E8]">
            Trato directo · Equipos calibrados · Tolerancias garantizadas
          </span>
        </div>
      </div>
    </section>
  );
}