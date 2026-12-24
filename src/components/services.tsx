import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { CountUpMetric } from './CountUpMetric';
import { TopographicBackdrop } from './TopographicBackdrop';
import type { ServicioItem, MetricaItem, ServiceOption } from '../data/services';

interface ServicesMetricsProps {
  servicios: ServicioItem[];
  metricas: MetricaItem[];
  tag?: string;
  titulo?: string;
  descripcion?: string;
  viewerRoute: string;
  viewerLabel?: string;
  onServiceSelect: (option: ServiceOption) => void;
}

export function ServicesMetrics({
  servicios,
  metricas,
  tag,
  titulo,
  descripcion,
  viewerRoute,
  viewerLabel,
  onServiceSelect,
}: ServicesMetricsProps) {
  if (servicios.length === 0 && metricas.length === 0) return null;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-light-primary border-b border-light-on-primary/20 text-light-on-primary"
      style={{
        background: 'linear-gradient(135deg, #13293F 0%, #193450 54%, #1F3F5E 100%)',
      }}
    >
      <TopographicBackdrop tone="dark" />
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 py-section lg:py-24">
        {/* Encabezado + Franja abierta del Visor 3D (sin tarjeta ni fondo sólido) */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl pb-12 border-b border-light-on-primary/15 items-end">
          <span
            className="hidden lg:block absolute right-0 -bottom-2.5 font-mono text-[12px] leading-none text-light-secondary-container select-none"
            aria-hidden="true"
          >
            +
          </span>

          <div className="lg:col-span-7 flex flex-col gap-3">
            {tag && (
              <div className="inline-flex items-center gap-2.5">
                <span
                  className="w-4 h-1 bg-light-secondary-container inline-block shrink-0"
                  aria-hidden="true"
                />
                <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary-container uppercase">
                  {tag}
                </span>
              </div>
            )}

            {titulo && (
              <h2 className="font-title font-semibold text-display-md-mobile lg:text-display-md leading-snug tracking-tight text-light-on-primary text-balance">
                {titulo}
              </h2>
            )}

            {descripcion && (
              <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-on-primary/85 max-w-2xl text-pretty">
                {descripcion}
              </p>
            )}
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3 lg:border-l lg:border-light-on-primary/15 lg:pl-gutter-xl">
            <p className="font-display font-semibold text-[13px] sm:text-[14px] leading-snug text-light-on-primary lg:text-right">
              Te invitamos a ver nuestros modelos en 3D
            </p>
            <Link
              to={viewerRoute}
              className="group inline-flex items-center gap-2.5 px-5 py-3 border border-light-secondary-container text-light-secondary-container hover:bg-light-secondary-container hover:text-light-primary font-label text-[13px] font-semibold tracking-wide transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                view_in_ar
              </span>
              <span>{viewerLabel ?? 'Abrir Visor 3D'}</span>
              <span
                className="font-mono text-[14px] transition-transform group-hover:translate-x-0.5 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Filas de servicios (láminas sin marco con escuadras de registro) */}
        {servicios.map((s, idx) => {
          // Filas pares: imagen a la izquierda. Impares: imagen a la derecha.
          const invertido = idx % 2 === 1;
          const hasBottomBorder = idx < servicios.length - 1 || metricas.length > 0;

          return (
            <button
              key={s.n}
              type="button"
              onClick={() => onServiceSelect(s.option)}
              className={`w-full text-left group py-12 lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container focus-visible:ring-inset ${
                hasBottomBorder ? 'border-b border-light-on-primary/15' : ''
              }`}
            >
              {/* El contenedor se dibuja siempre para conservar la alternancia */}
              <div className={`lg:col-span-5 ${invertido ? 'lg:order-2' : ''}`}>
                <div className="relative p-1.5">
                  <span
                    className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t border-l border-light-secondary-container"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b border-r border-light-secondary-container"
                    aria-hidden="true"
                  />
                  <div className="aspect-[16/10] w-full overflow-hidden bg-light-primary/60">
                    {s.imagen ? (
                      <img
                        src={s.imagen}
                        alt={s.imagenAlt || s.titulo}
                        loading="lazy"
                        className="w-full h-full object-cover editorial-img transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span
                          className="material-symbols-outlined text-[40px] text-light-on-primary/35"
                          aria-hidden="true"
                        >
                          image
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div
                className={`lg:col-span-7 flex flex-col gap-gutter-md border-l border-light-secondary-container/70 pl-5 sm:pl-gutter-lg ${
                  invertido ? 'lg:order-1 lg:border-l-0 lg:pl-0 lg:border-r lg:pr-gutter-lg' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary-container uppercase">
                    {s.tag}
                  </span>

                  <span className="font-label text-[11px] font-medium tracking-wider uppercase text-light-secondary-container inline-flex items-center gap-1.5 shrink-0">
                    Consultar
                    <span
                      className="material-symbols-outlined text-[16px] arrow-shift"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </span>
                </div>

                <h3 className="font-title font-semibold text-title-lg leading-snug tracking-tight text-light-on-primary group-hover:text-light-secondary-container transition-colors duration-state-change">
                  {s.titulo}
                </h3>

                <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-on-primary/85 text-pretty max-w-xl">
                  {s.descripcion}
                </p>

                {s.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-gutter-sm font-mono text-[11px] tracking-wide text-light-on-primary/70 uppercase">
                    {s.tags.map((tagItem, i) => (
                      <Fragment key={tagItem}>
                        {i > 0 && (
                          <span className="text-light-secondary-container" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{tagItem}</span>
                      </Fragment>
                    ))}
                  </div>
                )}
              </div>
            </button>
          );
        })}

        {/* Franja de métricas alineada al estilo abierto sin tarjeta glass-dark */}
        {metricas.length > 0 && (
          <div className="relative pt-12 lg:pt-section grid grid-cols-2 lg:grid-cols-4 gap-gutter-xl lg:gap-10">
            <span
              className="hidden lg:block absolute right-0 -top-2 font-mono text-[12px] leading-none text-light-secondary-container select-none"
              aria-hidden="true"
            >
              +
            </span>

            {metricas.map((m) => (
              <div
                key={m.n}
                className="flex flex-col gap-2.5 border-l border-light-secondary-container/80 pl-5"
              >
                {m.imagen && (
                  <img
                    src={m.imagen}
                    alt=""
                    aria-hidden="true"
                    className="w-9 h-9 object-contain opacity-90"
                  />
                )}

                <CountUpMetric
                  target={m.valor}
                  prefix={m.prefijo}
                  suffix={m.sufijo}
                />

                <span className="font-body text-[13px] leading-snug text-light-on-primary/85">
                  {m.texto}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}