import { useEffect, useState } from 'react';
import type { ClienteItem } from '../data/clients';

interface ClientsCarouselProps {
  clientes: ClienteItem[];
  tag?: string;
  titulo?: string;
}

export function ClientsCarousel({ clientes, tag, titulo }: ClientsCarouselProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  if (clientes.length === 0) return null;

  const track = [...clientes, ...clientes];

  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-lg overflow-hidden">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-sm">
          {tag && (
            <span className="font-mono text-[14px] tracking-[0.15em] text-light-secondary uppercase">
              {tag}
            </span>
          )}

          <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            {titulo ?? 'Empresas con las que hemos trabajado'}
          </h2>
        </div>

        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="flex w-max gap-gutter-xl"
            style={{
              animation: reduceMotion ? 'none' : 'marquee 60s linear infinite',
              animationPlayState: isPaused ? 'paused' : 'running',
              willChange: 'transform',
            }}
          >
            {track.map((c, i) => {
              const isDuplicate = i >= clientes.length;
              return (
                <div
                  key={`${c.n}-${i}`}
                  title={c.nombre}
                  aria-hidden={isDuplicate}
                  className="w-80 h-44 shrink-0 flex items-center justify-center rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-gutter-xl opacity-90 hover:opacity-100 transition-opacity duration-state-change"
                >
                  <img
                    src={c.logo}
                    alt={isDuplicate ? '' : c.nombre ?? 'Cliente'}
                    className="max-h-28 max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}