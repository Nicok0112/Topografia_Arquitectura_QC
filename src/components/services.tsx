import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { CountUpMetric } from './CountUpMetric';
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
      className="relative overflow-hidden bg-light-primary text-light-on-primary py-section-lg"
    >
      <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-on-primary/20">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
              {tag}
            </span>

            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
              {titulo}
            </h2>

            <p className="font-body text-body-md text-light-on-primary/85 text-pretty">
              {descripcion}
            </p>
          </div>

          <Link
            to={viewerRoute}
            className="group shrink-0 self-stretch md:self-auto md:max-w-sm flex items-center gap-gutter-md rounded-md bg-light-secondary-container p-gutter-md text-light-primary shadow-lg hover:scale-[1.03] motion-reduce:hover:scale-100 transition-transform focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-on-primary"
          >
            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              {/* Anillo animado para llamar la atención */}
              <span
                className="absolute inset-1 rounded-full bg-light-primary/30 motion-safe:animate-ping"
                aria-hidden="true"
              />
              <span
                className="material-symbols-outlined relative !text-[40px]"
                aria-hidden="true"
              >
                view_in_ar
              </span>
            </span>

            <span className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-lg leading-snug">
                Te invitamos a ver nuestros modelos en 3D
              </span>
              <span className="font-label text-label-lg underline underline-offset-4">
                {viewerLabel ?? 'Abrir Visor 3D'}
              </span>
            </span>
          </Link>
        </div>

        {servicios.map((s, idx) => {
          // Filas pares: imagen a la izquierda. Impares: imagen a la derecha.
          const invertido = idx % 2 === 1;

          return (
            <button
              key={s.n}
              type="button"
              onClick={() => onServiceSelect(s.option)}
              className="text-left group grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center py-gutter-lg border-b border-light-on-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
            >
              {/* El contenedor se dibuja siempre para conservar la alternancia */}
              <div
                className={`md:col-span-5 aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-on-primary/10 ${
                  invertido ? 'md:order-2' : ''
                }`}
              >
                {s.imagen ? (
                  <img
                    src={s.imagen}
                    alt={s.imagenAlt || s.titulo}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-img"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-display-md text-light-on-primary/40"
                      aria-hidden="true"
                    >
                      image
                    </span>
                  </div>
                )}
              </div>

              <div
                className={`md:col-span-7 flex flex-col gap-gutter-md border-light-secondary-container border-l-2 pl-gutter-lg ${
                  invertido ? 'md:order-1 md:border-l-0 md:pl-0 md:border-r-2 md:pr-gutter-lg' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                    {s.tag}
                  </span>

                  <span className="font-label text-label-lg text-light-secondary-container inline-flex items-center gap-gutter-xs">
                    Consultar{' '}
                    <span
                      className="material-symbols-outlined text-title-md arrow-shift"
                      aria-hidden="true"
                    >
                      north_east
                    </span>
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-primary group-hover:text-light-secondary-container transition-colors duration-state-change">
                  {s.titulo}
                </h3>

                <p className="font-body text-body-md text-light-on-primary/85 text-pretty max-w-xl">
                  {s.descripcion}
                </p>

                <div className="flex flex-wrap gap-gutter-md pt-gutter-xs font-mono text-mono-sm text-light-on-primary/80">
                  {s.tags.map((tagItem, i) => (
                    <Fragment key={tagItem}>
                      {i > 0 && <span>·</span>}
                      <span>{tagItem}</span>
                    </Fragment>
                  ))}
                </div>
              </div>
            </button>
          );
        })}

        {metricas.length > 0 && (
          <div className="glass-dark rounded-md p-gutter-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {metricas.map((m) => (
              <div
                key={m.n}
                className="flex flex-col gap-gutter-sm border-l-2 border-light-secondary-container pl-gutter-md"
              >
                {m.imagen && (
                  <img
                    src={m.imagen}
                    alt=""
                    aria-hidden="true"
                    className="w-10 h-10 object-contain"
                  />
                )}

                <CountUpMetric
                  target={m.valor}
                  prefix={m.prefijo}
                  suffix={m.sufijo}
                  fallbackText={`${m.prefijo}${m.valor}${m.sufijo}`}
                />

                <span className="font-body text-body-sm text-light-on-primary/85">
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