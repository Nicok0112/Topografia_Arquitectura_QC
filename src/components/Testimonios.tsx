import { useEffect, useRef, useState, type UIEvent } from 'react';

// ───────────────────────────────────────────────────────────────
// RECONSTRUIDO: esto no venía en el código que compartiste.
// Si ya tienes tus propias versiones (o imports), usa las tuyas.
// ───────────────────────────────────────────────────────────────
export interface TestimonioItem {
  _key?: string;
  autor: string;
  cita: string;
  categoria?: string;
  empresa?: string;
  cargo?: string;
  fecha?: string;
  calificacion?: number;
  urlResena?: string;
}

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

function StarRow({ rating, sizeClass }: { rating: number; sizeClass: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          aria-hidden="true"
          className={`${sizeClass} ${n <= Math.round(rating) ? 'fill-[#C4954A]' : 'fill-black/15'}`}
        >
          <path d="M10 1l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 14.5 4.6 17.5l1.2-6L1.3 7.3l6.1-.7z" />
        </svg>
      ))}
    </span>
  );
}

function GoogleMark({ className }: { className?: string }) {
  // Marcador simple: sustitúyelo por tu icono de Google
  return (
    <span aria-hidden="true" className={`inline-flex items-center justify-center font-bold text-xs ${className ?? ''}`}>
      G
    </span>
  );
}
// ───────────── fin de lo reconstruido (arriba) ─────────────

export interface TestimonialsProps {
  id?: string;
  tag?: string;
  titulo?: string;
  nota?: string;
  /** Calificación promedio en Google Maps (ej: 4.9) */
  ratingPromedio?: number;
  /** Total de reseñas en Google Maps (ej: 128) */
  totalResenas?: number;
  /** URL de tu perfil o enlace directo para dejar reseña en Google Maps */
  googleMapsUrl?: string;
  /** Texto del botón hacia Google Maps */
  googleMapsCta?: string;
  /** Intervalo en milisegundos para el movimiento automático del carrusel (0 para desactivar) */
  autoPlayInterval?: number;
  testimonios: TestimonioItem[];
}

const getStepWidth = (el: HTMLDivElement) =>
  (el.firstElementChild as HTMLElement | null)?.offsetWidth || el.clientWidth;

export function Testimonials({
  id = 'testimonios',
  tag = 'Reseñas verificadas · Google Maps',
  titulo,
  nota,
  ratingPromedio,
  totalResenas,
  googleMapsUrl,
  googleMapsCta = 'Ver en Google Maps',
  autoPlayInterval = 5000,
  testimonios,
}: TestimonialsProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [porVista, setPorVista] = useState(1);

  const maxIndex = Math.max(0, testimonios.length - porVista);
  const currentIndex = Math.min(activeIndex, maxIndex);

  const goToSlide = (index: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const total = maxIndex + 1;
    const nextIndex = ((index % total) + total) % total;

    carousel.scrollTo({
      left: nextIndex * getStepWidth(carousel),
      behavior: getScrollBehavior(),
    });
    setActiveIndex(nextIndex);
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const medir = () => {
      const step = getStepWidth(el);
      if (step) setPorVista(Math.max(1, Math.round(el.clientWidth / step)));
    };

    medir();
    const observer = new ResizeObserver(medir);
    observer.observe(el);
    return () => observer.disconnect();
  }, [testimonios.length]);

  useEffect(() => {
    if (maxIndex === 0 || isPaused || autoPlayInterval <= 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setTimeout(() => goToSlide(currentIndex + 1), autoPlayInterval);
    return () => window.clearTimeout(timer);
  }, [currentIndex, maxIndex, isPaused, autoPlayInterval]);

  const handleCarouselScroll = (event: UIEvent<HTMLDivElement>) => {
    const step = getStepWidth(event.currentTarget);
    if (step) {
      setActiveIndex(Math.min(maxIndex, Math.round(event.currentTarget.scrollLeft / step)));
    }
  };

  // El return condicional va después de todos los hooks
  if (testimonios.length === 0) return null;

  const hasGoogleSummary =
    typeof ratingPromedio === 'number' || typeof totalResenas === 'number';

  const arrowClass =
    'inline-flex h-10 w-10 items-center justify-center border border-light-outline-variant bg-white text-light-primary transition hover:bg-light-primary/5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary';

  return (
    <section
      id={id}
      className="relative bg-[#ECE2D4] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-32 after:bg-gradient-to-t after:from-[#EDE3D5] after:to-transparent bg-[repeating-linear-gradient(30deg,transparent_0_39px,rgba(0,0,0,0.03)_39px_40px),repeating-linear-gradient(150deg,transparent_0_39px,rgba(0,0,0,0.03)_39px_40px)] font-body text-light-on-surface"
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsPaused(false);
      }}
    >
      {/* Transición desde la sección azul: curvas de nivel */}
      <svg
        className="pointer-events-none block h-16 w-full md:h-28"
        viewBox="0 0 1440 112"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${id}-azul`} x1="0" x2="1">
            <stop offset="0" stopColor="#172840" />
            <stop offset="1" stopColor="#1F3F5E" />
          </linearGradient>
        </defs>
        <path d="M0 0H1440V40C1200 96 960 8 720 44S240 96 0 56Z" fill={`url(#${id}-azul)`} />
        <path d="M0 74C240 114 480 26 720 62S1200 114 1440 58" fill="none" stroke="#28547C" strokeOpacity="0.35" />
        <path d="M0 92C240 132 480 44 720 80S1200 132 1440 76" fill="none" stroke="#28547C" strokeOpacity="0.18" />
      </svg>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-10 lg:grid-cols-3">
        <header className="flex flex-col items-start gap-6">
          <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-light-secondary">
            <span aria-hidden="true" className="h-1 w-4 bg-light-secondary" />
            {tag}
          </span>
          {titulo && (
            <h2 className="border-l-[3px] border-light-secondary pl-4 font-['Anton',Impact,sans-serif] text-4xl font-normal leading-tight text-light-primary">
              {titulo}
            </h2>
          )}
          {nota && <p className="leading-relaxed text-light-on-surface-variant">{nota}</p>}
          {hasGoogleSummary && (
            <div className="flex items-center gap-2">
              <GoogleMark className="w-5 h-5" />
              {typeof ratingPromedio === 'number' && (
                <>
                  <strong>{ratingPromedio.toFixed(1)}</strong>
                  <StarRow rating={ratingPromedio} sizeClass="w-4 h-4" />
                </>
              )}
              {typeof totalResenas === 'number' && (
                <span className="text-sm text-light-on-surface-variant">{totalResenas} reseñas</span>
              )}
            </div>
          )}
          {googleMapsUrl && (
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-light-secondary hover:underline">
              {googleMapsCta} <span aria-hidden="true">→</span>
            </a>
          )}
        </header>

        <div className="min-w-0 lg:col-span-2">
        {/* Carrusel horizontal con desplazamiento automático suave */}
        <div
          ref={carouselRef}
          id={`${id}-slides`}
          onScroll={handleCarouselScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onTouchCancel={() => setIsPaused(false)}
          className={`relative flex overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
        >
          {testimonios.map((t, idx) => {
            const numero = String(idx + 1).padStart(2, '0');
            const subtitulo = [t.empresa, t.cargo].filter(Boolean).join(' · ');

            return (
              <article
                key={t._key ?? `${t.autor}-${idx}`}
                className="flex min-w-full shrink-0 snap-start pb-6 pl-2 pr-7 pt-2 sm:min-w-[50%]"
              >
                <div className="relative flex w-full flex-col gap-4 bg-[#F3EEE6] p-6 shadow-[12px_12px_0_rgba(184,22,58,0.25)]">
                  <span aria-hidden="true" className="absolute -left-1.5 -top-1.5 h-3.5 w-3.5 border-l border-t border-light-secondary" />
                  <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 border-b border-r border-light-secondary" />

                  <div className="flex justify-between gap-3 border-b border-black/10 pb-3 font-mono text-[11px] uppercase tracking-widest">
                    <span className="text-light-secondary">{numero} · {t.categoria ?? 'Reseña'}</span>
                    {t.fecha && <span className="text-light-on-surface-variant">{t.fecha}</span>}
                  </div>

                  <h3 className="font-['Anton',Impact,sans-serif] text-2xl font-normal text-light-primary">{t.autor}</h3>
                  {subtitulo && <span className="text-[13px] font-medium text-light-secondary">{subtitulo}</span>}
                  <blockquote className="leading-relaxed text-light-on-surface-variant">“{t.cita}”</blockquote>

                  <dl className="mt-auto divide-y divide-black/10 border-y border-black/10 font-mono text-[11px] uppercase tracking-wider">
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="text-light-on-surface-variant">Calificación</dt>
                      <dd><StarRow rating={t.calificacion ?? 5} sizeClass="w-3.5 h-3.5" /></dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <dt className="text-light-on-surface-variant">Fuente</dt>
                      <dd className="text-light-primary">Google Maps</dd>
                    </div>
                  </dl>

                  {t.urlResena && (
                    <a
                      href={t.urlResena}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Ver reseña de ${t.autor} en Google Maps`}
                      className="text-sm font-semibold text-light-secondary hover:underline"
                    >
                      Ver reseña completa <span aria-hidden="true">→</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {maxIndex > 0 && (
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              aria-label="Opinión anterior"
              aria-controls={`${id}-slides`}
              onClick={() => goToSlide(currentIndex - 1)}
              className={arrowClass}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <button
              type="button"
              aria-label="Siguiente opinión"
              aria-controls={`${id}-slides`}
              onClick={() => goToSlide(currentIndex + 1)}
              className={arrowClass}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                chevron_right
              </span>
            </button>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {Array.from({ length: maxIndex + 1 }, (_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-current={idx === currentIndex ? 'true' : undefined}
                    aria-label={`Ir a la posición ${idx + 1}`}
                    onClick={() => goToSlide(idx)}
                    className={`h-1.5 transition-all ${
                      idx === currentIndex
                        ? 'w-5 bg-light-primary'
                        : 'w-1.5 bg-light-primary/30 hover:bg-light-primary/60'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-light-on-surface-variant tabular-nums">
                {currentIndex + 1} / {maxIndex + 1}
              </span>
            </div>
          </div>
        )}
        </div>
      </div>
      {/* Cierre de sección: línea de cota de plano */}
      <div aria-hidden="true" className="relative z-10 mx-auto max-w-7xl px-6 pb-6">
        <div className="h-2 bg-[repeating-linear-gradient(90deg,rgba(18,32,51,0.35)_0_1px,transparent_1px_12px)]" />
        <div className="relative flex items-center border-t border-light-primary/50">
          <span className="absolute left-0 h-5 w-px -translate-y-1/2 bg-light-primary" />
          <span className="absolute left-0 h-px w-4 -translate-x-1/2 -translate-y-px -rotate-45 bg-light-secondary" />
          <span className="absolute right-0 h-5 w-px -translate-y-1/2 bg-light-primary" />
          <span className="absolute right-0 h-px w-4 translate-x-1/2 -translate-y-px -rotate-45 bg-light-secondary" />
          <span className="mx-auto -translate-y-1/2 bg-[#EDE3D5] px-4 font-mono text-[11px] tracking-widest text-light-primary">
            <span className="text-light-secondary">▼</span> N.P.T. ±0.00
          </span>
        </div>
      </div>
    </section>
  );
}