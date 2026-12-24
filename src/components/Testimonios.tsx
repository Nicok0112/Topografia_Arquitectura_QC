import { useRef, useState, type UIEvent } from 'react';
import { TopographicBackdrop } from './TopographicBackdrop';
import { getScrollBehavior } from '../lib/motion';

export interface TestimonioItem {
  _key?: string;
  categoria?: string;
  cita: string;
  autor: string;
  empresa?: string;
  cargo?: string;
}

export interface TestimonialsProps {
  id?: string;
  tag?: string;
  titulo?: string;
  nota?: string;
  testimonios: TestimonioItem[];
}

const GRID_COLS_CLASS: Record<number, string> = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
};

export function Testimonials({
  id = 'testimonios',
  tag,
  titulo,
  nota,
  testimonios,
}: TestimonialsProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (testimonios.length === 0) return null;

  const cols = testimonios.length === 1 ? 1 : testimonios.length === 2 ? 2 : 3;
  const gridColsClass = GRID_COLS_CLASS[cols];
  const currentIndex = Math.min(activeIndex, testimonios.length - 1);

  const goToSlide = (index: number) => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const nextIndex = Math.max(0, Math.min(index, testimonios.length - 1));
    carousel.scrollTo({
      left: nextIndex * carousel.clientWidth,
      behavior: getScrollBehavior(),
    });
    setActiveIndex(nextIndex);
  };

  const handleCarouselScroll = (event: UIEvent<HTMLDivElement>) => {
    const { clientWidth, scrollLeft } = event.currentTarget;
    if (clientWidth === 0) return;
    setActiveIndex(
      Math.min(testimonios.length - 1, Math.round(scrollLeft / clientWidth))
    );
  };

  return (
    <section
      id={id}
      aria-label="Testimonios de clientes"
      className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant text-light-on-surface"
    >
      <TopographicBackdrop />
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 py-section lg:py-20">
        {(tag || titulo || nota) && (
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-gutter-lg pb-10">
            <div className="flex flex-col gap-2.5 max-w-2xl">
              {tag && (
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className="w-4 h-1 bg-light-secondary inline-block shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary uppercase">
                    {tag}
                  </span>
                </div>
              )}

              {titulo && (
                <h2 className="font-title font-semibold text-headline-lg-mobile lg:text-headline-lg leading-snug tracking-tight text-light-on-surface text-balance">
                  {titulo}
                </h2>
              )}
            </div>

            {nota && (
              <span className="font-mono text-[10px] tracking-widest text-light-on-surface-variant uppercase shrink-0">
                {nota}
              </span>
            )}
          </div>
        )}

        {/* Columnas abiertas separadas únicamente por líneas de 1px */}
        <div
          ref={carouselRef}
          id={`${id}-slides`}
          onScroll={handleCarouselScroll}
          className={`relative flex overflow-x-auto snap-x snap-mandatory border-t border-light-outline-variant lg:grid lg:overflow-visible lg:snap-none ${gridColsClass}`}
        >
          {cols === 2 && (
            <span
              className="hidden lg:block absolute left-1/2 -top-2.5 -translate-x-1/2 font-mono text-[12px] leading-none text-light-secondary select-none"
              aria-hidden="true"
            >
              +
            </span>
          )}

          {cols === 3 && (
            <>
              <span
                className="hidden lg:block absolute left-1/3 -top-2.5 -translate-x-1/2 font-mono text-[12px] leading-none text-light-secondary select-none"
                aria-hidden="true"
              >
                +
              </span>
              <span
                className="hidden lg:block absolute left-2/3 -top-2.5 -translate-x-1/2 font-mono text-[12px] leading-none text-light-secondary select-none"
                aria-hidden="true"
              >
                +
              </span>
            </>
          )}

          {testimonios.map((t, idx) => {
            const colIdx = idx % cols;
            const numero = String(idx + 1).padStart(2, '0');
            const subtitulo = [t.empresa, t.cargo].filter(Boolean).join(' · ');

            const borderTopClass =
              idx === 0
                ? ''
                : idx < cols
                  ? 'border-t border-light-outline-variant lg:border-t-0'
                  : 'border-t border-light-outline-variant';

            const borderLeftClass =
              colIdx > 0 ? 'lg:border-l lg:border-light-outline-variant' : '';

            const paddingXClass =
              cols === 1
                ? ''
                : cols === 2
                  ? colIdx === 0
                    ? 'lg:pr-10'
                    : 'lg:pl-10'
                  : colIdx === 0
                    ? 'lg:pr-10'
                    : colIdx === 1
                      ? 'lg:px-10'
                      : 'lg:pl-10';

            return (
              <article
                key={t._key ?? `${t.autor}-${idx}`}
                className={`min-w-full snap-start lg:min-w-0 py-gutter-xl lg:py-10 flex flex-col justify-between gap-gutter-lg ${borderTopClass} ${borderLeftClass} ${paddingXClass}`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary uppercase tabular-nums">
                      {t.categoria ? `${numero} · ${t.categoria}` : numero}
                    </span>
                    <span
                      className="font-display font-bold text-[26px] leading-none text-light-secondary select-none"
                      aria-hidden="true"
                    >
                      “
                    </span>
                  </div>

                  <blockquote className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-on-surface/90 text-pretty">
                    {t.cita}
                  </blockquote>
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant/70 flex flex-col gap-0.5">
                  <span className="font-title font-semibold text-[13px] text-light-on-surface">
                    {t.autor}
                  </span>
                  {subtitulo && (
                    <span className="font-mono text-[11px] tracking-wider text-light-on-surface-variant uppercase">
                      {subtitulo}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {testimonios.length > 1 && (
          <div className="mt-gutter-md flex items-center justify-between gap-gutter-md lg:hidden">
            <button
              type="button"
              aria-label="Testimonio anterior"
              aria-controls={`${id}-slides`}
              onClick={() => goToSlide(currentIndex - 1)}
              disabled={currentIndex === 0}
              className="inline-flex items-center justify-center border border-light-primary px-gutter-md py-gutter-xs font-label text-label-md text-light-primary transition-colors hover:bg-light-primary hover:text-light-on-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                chevron_left
              </span>
            </button>
            <span
              className="font-mono text-mono-sm text-light-on-surface-variant"
              aria-live="polite"
              aria-atomic="true"
            >
              {currentIndex + 1} / {testimonios.length}
            </span>
            <button
              type="button"
              aria-label="Siguiente testimonio"
              aria-controls={`${id}-slides`}
              onClick={() => goToSlide(currentIndex + 1)}
              disabled={currentIndex === testimonios.length - 1}
              className="inline-flex items-center justify-center border border-light-primary px-gutter-md py-gutter-xs font-label text-label-md text-light-primary transition-colors hover:bg-light-primary hover:text-light-on-primary disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}