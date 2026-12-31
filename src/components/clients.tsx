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
  const height = Math.min(Math.sqrt(12500 / ratio), 96, 300 / ratio);

  return (
    <img
      src={src}
      alt={alt}
      onLoad={(event) => {
        const { naturalWidth, naturalHeight } = event.currentTarget;
        if (naturalWidth && naturalHeight) setRatio(naturalWidth / naturalHeight);
      }}
      style={{ width: height * ratio, height }}
      className={`max-w-full object-contain brightness-0 invert opacity-85 group-hover:opacity-100 group-focus-visible:opacity-100 ${EFFECT}`}
    />
  );
}

function ClientCard({ cliente }: { cliente: ClienteItem }) {
  const marca = cliente.logo ? (
    <ClientLogo src={cliente.logo} alt={cliente.nombre} />
  ) : (
    <span
      className={`font-title text-2xl md:text-3xl font-semibold whitespace-nowrap text-light-on-primary ${EFFECT}`}
    >
      {cliente.nombre}
    </span>
  );

  const logoClass =
    'group flex min-h-32 h-full items-center justify-center px-gutter-xl py-gutter-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary';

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
  tag = 'Alianzas y Clientes',
  titulo = 'Empresas que confían en nosotros',
  nota,
  id = 'clientes',
}: ClientsCarouselProps) {
  if (clientes.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className="relative border-b border-light-on-primary/15 bg-light-primary py-section overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #172840 0%, #1B3350 100%)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-gutter-sm px-gutter-lg">
        {tag && (
          <div className="inline-flex items-center gap-2.5">
            <span aria-hidden="true" className="h-1 w-4 bg-light-secondary" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-qc-crimson-light">
              {tag}
            </span>
            <span aria-hidden="true" className="h-1 w-4 bg-light-secondary" />
          </div>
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
        className="relative mt-gutter-lg w-full overflow-hidden border-y border-white/10 bg-black/10 py-2"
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
                <li key={`${dupIndex}-${c.n}`} className="flex shrink-0 items-center gap-gutter-lg sm:gap-gutter-xl">
                  <ClientCard cliente={c} />
                  <span aria-hidden="true" className="h-6 w-px bg-white/15" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
