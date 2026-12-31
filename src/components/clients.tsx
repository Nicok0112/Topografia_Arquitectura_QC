import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { ClienteItem } from '../data/clients';

interface ClientsCarouselProps {
  clientes: ClienteItem[];
  tag?: string;
  titulo?: string;
  nota?: string;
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
      className={`max-w-full object-contain ${EFFECT}`}
    />
  );
}

function ClientCard({ cliente }: { cliente: ClienteItem }) {
  const marca = cliente.logo ? (
    <span className="inline-flex items-center justify-center rounded-sm bg-white/95 px-5 py-3 shadow-sm">
      <ClientLogo src={cliente.logo} alt={cliente.nombre} />
    </span>
  ) : (
    <span
      className={`font-title text-xl md:text-2xl font-semibold whitespace-nowrap text-light-on-primary ${EFFECT}`}
    >
      {cliente.nombre}
    </span>
  );

  const logoClass =
    'group flex min-h-24 h-full items-center justify-center px-gutter-lg py-gutter-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary';

  return cliente.href ? (
    <Link to={cliente.href} className={logoClass}>
      {marca}
    </Link>
  ) : (
    <span className={logoClass}>{marca}</span>
  );
}

export function ClientsCarousel({
  clientes,
  tag,
  titulo = 'Empresas que confían en nosotros',
  nota,
  id = 'clientes',
}: ClientsCarouselProps) {
  if (clientes.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="border-b border-light-on-primary/15 bg-light-primary py-section overflow-hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-gutter-sm px-gutter-lg">
        {tag && (
          <span className="font-mono text-mono-sm uppercase tracking-wider text-light-on-primary/70">
            {tag}
          </span>
        )}
        <h2
          id={`${id}-titulo`}
          className="text-center font-display text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance"
        >
          {titulo}
        </h2>
        {nota && (
          <p className="max-w-2xl text-center font-body text-body-md text-light-on-primary/80 text-pretty">
            {nota}
          </p>
        )}
      </div>

      <div
        className="relative mt-gutter-lg w-full overflow-hidden"
        role="region"
        aria-roledescription="carrusel"
        aria-label={titulo}
      >
        {/* Degradados laterales para suavizar los bordes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-light-primary to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-light-primary to-transparent"
        />

        <div className="clients-marquee-track flex w-max items-center">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              role="list"
              aria-hidden={dupIndex === 1 || undefined}
              className="flex shrink-0 items-center gap-gutter-lg sm:gap-gutter-xl pr-gutter-lg sm:pr-gutter-xl"
            >
              {clientes.map((c) => (
                <li key={`${dupIndex}-${c.n}`} className="shrink-0">
                  <ClientCard cliente={c} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
