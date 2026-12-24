import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ClienteItem } from '../data/clients';

interface ClientsCarouselProps {
  clientes: ClienteItem[];
  tag?: string; // se conserva por compatibilidad; este diseño no lo usa
  titulo?: string;
  nota?: string; // se conserva por compatibilidad; este diseño no lo usa
  id?: string;
}

const EFFECT =
  'transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105';

/** Da a todos los logos un área visual similar. */
function ClientLogo({ src, alt }: { src: string; alt: string }) {
  const [ratio, setRatio] = useState(3);
  const height = Math.min(Math.sqrt(6400 / ratio), 64, 220 / ratio);

  return (
    <img
      src={src}
      alt={alt}
      onLoad={(event) => {
        const { naturalWidth, naturalHeight } = event.currentTarget;
        if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
      }}
      style={{ width: height * ratio, height }}
      className={`max-w-full object-contain brightness-0 invert ${EFFECT}`}
    />
  );
}

export function ClientsCarousel({
  clientes,
  titulo = 'Empresas que confían en nosotros',
  id = 'clientes',
}: ClientsCarouselProps) {
  if (clientes.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="border-b border-light-on-primary/15 bg-light-primary px-gutter-lg py-section"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-gutter-md">
        <h2
          id={`${id}-titulo`}
          className="text-center font-display text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance"
        >
          {titulo}
        </h2>

        <ul
          role="list"
          className="mt-gutter-lg grid w-full grid-cols-2 gap-gutter-md sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 lg:gap-gutter-lg"
        >
          {clientes.map((c) => {
            const marca = c.logo ? (
              <ClientLogo src={c.logo} alt={c.nombre} />
            ) : (
              <span className={`font-title text-2xl font-semibold text-light-on-primary ${EFFECT}`}>
                {c.nombre}
              </span>
            );
            const logoClass =
              'group flex min-h-32 h-full items-center justify-center px-gutter-sm py-gutter-lg sm:px-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary';

            return (
              <li key={c.n} className="min-w-0">
                {c.href ? (
                  <Link to={c.href} className={logoClass}>
                    {marca}
                  </Link>
                ) : (
                  <span className={logoClass}>{marca}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}