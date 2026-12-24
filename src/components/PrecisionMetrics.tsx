import { CountUpMetric } from './CountUpMetric';
import type { MetricaItem } from '../data/services';

export interface PrecisionMetricsProps {
  id?: string;
  tag?: string;
  titulo?: string;
  descripcion?: string;
  metricas: MetricaItem[];
  conCorteDiagonal?: boolean;
}

const NUMBER_CLASS =
  'inline-flex items-baseline font-title font-semibold text-[56px] sm:text-[64px] xl:text-[76px] leading-[0.9] tracking-tight text-light-surface tabular-nums';

const AFFIX_CLASS =
  'mx-[0.14em] font-title text-[0.42em] font-medium tracking-normal text-qc-crimson-light';

export function PrecisionMetrics({
  id = 'nosotros',
  tag,
  titulo,
  descripcion,
  metricas,
  conCorteDiagonal = true,
}: PrecisionMetricsProps) {
  const hasHeader = Boolean(tag || titulo || descripcion);
  if (!hasHeader && metricas.length === 0) return null;

  return (
    <section
      id={id}
      className={`relative z-10 overflow-hidden bg-light-primary text-light-on-primary ${
        conCorteDiagonal ? '-mt-7 pt-24 pb-section lg:pt-28 lg:pb-24' : 'py-section lg:py-24'
      }`}
      style={{
        background: 'linear-gradient(135deg, #122033 0%, #19304B 52%, #1F3F5E 100%)',
        clipPath: conCorteDiagonal
          ? 'polygon(0 1.75rem, 100% 0, 100% 100%, 0 100%)'
          : undefined,
      }}
    >
      {/* Retícula topográfica decorativa */}
      <svg
        className="pointer-events-none absolute -right-28 top-1/2 hidden h-[560px] w-[560px] -translate-y-1/2 text-light-surface opacity-[0.07] lg:block"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="132" stroke="currentColor" strokeWidth="1" strokeDasharray="3 7" />
        <circle cx="200" cy="200" r="74" stroke="currentColor" strokeWidth="1" />
        <path d="M0 200H400M200 0V400" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="4" fill="currentColor" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10">
        {hasHeader && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-end">
            <div className="lg:col-span-7 flex flex-col gap-4">
              {tag && (
                <div className="inline-flex items-center gap-2.5">
                  <span
                    className="w-4 h-1 bg-light-secondary inline-block shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[11px] font-medium tracking-widest text-qc-crimson-light uppercase">
                    {tag}
                  </span>
                </div>
              )}

              {titulo && (
                <h2 className="font-title font-semibold text-headline-lg-mobile lg:text-headline-lg leading-snug tracking-tight text-light-surface text-balance">
                  {titulo}
                </h2>
              )}
            </div>

            {descripcion && (
              <p className="lg:col-span-5 font-body text-[15px] leading-relaxed text-light-surface/75 text-pretty lg:border-l lg:border-light-surface/15 lg:pl-gutter-xl">
                {descripcion}
              </p>
            )}
          </div>
        )}

        {metricas.length > 0 && (
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-gutter-xl gap-y-gutter-lg mt-gutter-xl lg:mt-16">
            {metricas.map((m, idx) => (
              <div
                key={m.n}
                className="group flex flex-col gap-4 border-t border-light-surface/20 pt-5 transition-colors duration-300 hover:border-qc-crimson-light"
              >
                <dt className="flex flex-col gap-3">
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium tracking-widest text-light-surface/45">
                      {String(idx + 1).padStart(2, '0')}
                    </span>

                    {m.imagen && (
                      <img
                        src={m.imagen}
                        alt=""
                        aria-hidden="true"
                        className="h-8 w-8 object-contain opacity-80 transition-opacity group-hover:opacity-100"
                      />
                    )}
                  </span>

                  <CountUpMetric
                    target={m.valor}
                    prefix={m.prefijo.trim()}
                    suffix={m.sufijo.trim()}
                    className={NUMBER_CLASS}
                    affixClassName={AFFIX_CLASS}
                  />
                </dt>

                {m.texto && (
                  <dd className="font-body text-[14px] leading-relaxed text-light-surface/80 text-pretty max-w-[26ch]">
                    {m.texto}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
