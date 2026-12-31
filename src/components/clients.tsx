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

/** Da a todos los logos un área visual similar, pero con límites responsivos para móvil. */
function ClientLogo({ src, alt }: { src: string; alt: string }) {
  const [ratio, setRatio] = useState(3);
  // Área objetivo más equilibrada y con un tope menor en caso de logos muy anchos
  const height = Math.min(Math.sqrt(10000 / ratio), 80, 240 / ratio);

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      onLoad={(event) => {
        const { naturalWidth, naturalHeight } = event.currentTarget;
        if (naturalWidth && naturalHeight) {
          setRatio(naturalWidth / naturalHeight);
        }
      }}
      style={{
        // En móvil se limita el ancho a 160px / alto a 56px; en desktop sube al cálculo normal
        width: `min(100%, ${height * ratio}px)`,
        height: 'auto',
      }}
      className={`max-h-14 max-w-[160px] sm:max-h-20 sm:max-w-[220px] md:max-h-24 md:max-w-[260px] object-contain brightness-0 invert opacity-85 group-hover:opacity-100 group-focus-visible:opacity-100 ${EFFECT}`}
    />
  );
}

function ClientCard({
  cliente,
  isDuplicate,
}: {
  cliente: ClienteItem;
  isDuplicate?: boolean;
}) {
  const marca = cliente.logo ? (
    <ClientLogo src={cliente.logo} alt={cliente.nombre} />
  ) : (
    <span
      className={`font-title text-xl sm:text-2xl md:text-3xl font-semibold whitespace-nowrap text-light-on-primary ${EFFECT}`}
    >
      {cliente.nombre}
    </span>
  );

  // Menos padding y altura mínima en móvil para que quepan bien en pantalla
  const logoClass =
    'group flex min-h-20 sm:min-h-28 md:min-h-32 h-full items-center justify-center px-4 py-4 sm:px-gutter-lg md:px-gutter-xl sm:py-gutter-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary focus-visible:ring-offset-2 focus-visible:ring-offset-light-primary';

  return cliente.href ? (
    <Link
      to={cliente.href}
      tabIndex={isDuplicate ? -1 : undefined}
      className={logoClass}
    >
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
        style={{
          // Difuminado más corto en móvil usando mask-image (sin cortes de color)
          maskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="clients-marquee-track flex w-max items-center">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              role="list"
              aria-hidden={dupIndex === 1 || undefined}
              className="flex shrink-0 items-center gap-4 sm:gap-gutter-lg md:gap-gutter-xl pr-4 sm:pr-gutter-lg md:pr-gutter-xl"
            >
              {clientes.map((c) => (
                <li
                  key={`${dupIndex}-${c.nombre}`}
                  className="flex shrink-0 items-center gap-4 sm:gap-gutter-lg md:gap-gutter-xl"
                >
                  <ClientCard cliente={c} isDuplicate={dupIndex === 1} />
                  <span aria-hidden="true" className="h-5 sm:h-6 w-px bg-white/15" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}