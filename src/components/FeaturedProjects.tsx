import { Link } from 'react-router-dom';
import type { getProyectosDestacados } from '../data/proyectosDestacados';

interface FeaturedProjectsProps {
  proyectos: ReturnType<typeof getProyectosDestacados>;
  tag?: string;
  titulo?: string;
  descripcion?: string;
  botonLabel?: string;
  rutaPortafolio: string;
  coberturaLabel?: string;
  cobertura?: string;
}

export function FeaturedProjects({
  proyectos,
  tag,
  titulo,
  descripcion,
  botonLabel,
  rutaPortafolio,
  coberturaLabel = 'COBERTURA OPERATIVA DIRECTA',
  cobertura,
}: FeaturedProjectsProps) {
  if (proyectos.length === 0) return null;

  const [destacado, ...resto] = proyectos;
  const mostrarRefDestacado =
    Boolean(destacado.badge) && destacado.badge?.trim().toUpperCase() !== 'DESTACADO';

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant text-light-on-surface"
    >
      {/* Cuadrícula isométrica sutil de fondo */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-30"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="projects-iso-grid"
            width="64"
            height="37"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 64 18.5 L 32 37 L 0 18.5 Z"
              fill="none"
              stroke="#28547C"
              strokeOpacity="0.18"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#projects-iso-grid)" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg md:px-10 py-section lg:py-24">
        {/* Encabezado de sección */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg pb-10 border-b border-light-outline-variant items-end">
          <span
            className="hidden lg:block absolute left-0 -bottom-2.5 font-mono text-[12px] leading-none text-light-secondary select-none"
            aria-hidden="true"
          >
            +
          </span>

          <div className="lg:col-span-6">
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
              <h2 className="font-title font-semibold text-headline-lg-mobile lg:text-headline-lg leading-snug tracking-tight text-light-on-surface text-balance mt-gutter-sm">
                {titulo}
              </h2>
            )}
          </div>

          <div
            className={`lg:col-span-6 flex flex-col sm:flex-row sm:items-end gap-gutter-md ${
              descripcion ? 'sm:justify-between' : 'sm:justify-end'
            }`}
          >
            {descripcion && (
              <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-on-surface-variant max-w-lg text-pretty">
                {descripcion}
              </p>
            )}

            <Link
              to={rutaPortafolio}
              className="group relative inline-flex items-center gap-gutter-sm font-mono text-[12px] font-medium tracking-wider text-light-secondary hover:text-light-primary uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface"
            >
              <span>{botonLabel ?? 'Ver portafolio completo'}</span>
              <span
                className="transition-transform group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Proyecto destacado en formato asimétrico abierto */}
        <article
          className={`py-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center ${
            resto.length > 0 || cobertura ? 'border-b border-light-outline-variant' : ''
          }`}
        >
          <div className="lg:col-span-7 group">
            <Link
              to={destacado.to}
              aria-label={destacado.titulo}
              className="relative block p-1.5 pr-3 pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface"
            >
              <div
                className="absolute inset-0 top-2 left-2 translate-x-1 translate-y-1 bg-light-secondary/25"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-light-secondary z-10"
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute bottom-1 right-1 w-3.5 h-3.5 border-b border-r border-light-secondary z-10"
                aria-hidden="true"
              />

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-light-primary">
                {destacado.imagen ? (
                  <img
                    src={destacado.imagen}
                    alt={destacado.imagenAlt || destacado.titulo}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-img transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <span className="w-full h-full flex items-center justify-center bg-light-surface-container-low">
                    <span
                      className="material-symbols-outlined text-[40px] text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      image
                    </span>
                  </span>
                )}
              </div>
            </Link>

            <p className="font-mono text-[10px] tracking-widest text-light-on-surface-variant uppercase pt-gutter-sm pl-1.5">
              {destacado.titulo}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-light-outline-variant">
              <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary uppercase">
                DESTACADO
              </span>
              {destacado.coordenadas && (
                <span className="font-mono text-[11px] tracking-wider text-light-on-surface-variant uppercase tabular-nums">
                  {destacado.coordenadas}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title font-semibold text-title-lg leading-snug text-light-on-surface text-balance">
                {destacado.titulo}
              </h3>

              {destacado.subtitulo && (
                <p className="font-body text-[13px] font-medium text-light-secondary text-balance">
                  {destacado.subtitulo}
                </p>
              )}
            </div>

            <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
              {destacado.descripcion}
            </p>

            {/* Ficha técnica con líneas 1px usando los campos disponibles */}
            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant font-mono text-[11px]">
              {destacado.categoria && (
                <div className="py-2.5 flex items-center justify-between gap-gutter-md">
                  <span className="text-light-on-surface-variant uppercase">DISCIPLINA</span>
                  <span className="text-light-on-surface font-medium text-right uppercase">
                    {destacado.categoria}
                  </span>
                </div>
              )}

              {mostrarRefDestacado && (
                <div className="py-2.5 flex items-center justify-between gap-gutter-md">
                  <span className="text-light-on-surface-variant uppercase">REFERENCIA</span>
                  <span className="text-light-secondary font-medium text-right uppercase">
                    {destacado.badge}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-gutter-xs">
              <Link
                to={destacado.to}
                className="group/link relative inline-flex items-center gap-gutter-sm font-label text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-state-change after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface"
              >
                <span>{destacado.linkLabel}</span>
                <span
                  className="font-mono text-[15px] transition-transform group-hover/link:translate-x-1 motion-reduce:group-hover/link:translate-x-0"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </div>
        </article>

        {/* Índice tipográfico para el resto de proyectos con atenuación de filas hermanas */}
        {resto.length > 0 && (
          <div className="group/index divide-y divide-light-outline-variant border-b border-light-outline-variant">
            {resto.map((p: (typeof proyectos)[number], idx: number) => {
              const lamina = String(idx + 2).padStart(2, '0');

              return (
                <Link
                  key={p.n}
                  to={p.to}
                  aria-label={`${p.titulo} — ${p.linkLabel}`}
                  className="group/row py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-gutter-xl items-center px-gutter-sm -mx-gutter-sm border-l-2 border-transparent hover:border-light-secondary hover:bg-light-surface-container-low/70 transition-[opacity,background-color,border-color] duration-200 lg:group-hover/index:opacity-55 lg:hover:!opacity-100 focus-visible:!opacity-100 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-inset"
                >
                  <div className="lg:col-span-2 flex flex-wrap items-center gap-x-3 gap-y-gutter-xs">
                    <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary uppercase tabular-nums">
                      LÁM. {lamina}
                    </span>
                    <span className="font-mono text-[11px] text-light-on-surface-variant uppercase">
                      {p.categoria}
                    </span>
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
                    <h4 className="font-title font-semibold text-title-md leading-snug text-light-on-surface group-hover/row:text-light-secondary transition-colors duration-state-change">
                      {p.titulo}
                    </h4>
                    {(p.subtitulo || p.badge) && (
                      <span className="font-mono text-[11px] text-light-primary uppercase">
                        {p.subtitulo || p.badge}
                      </span>
                    )}
                  </div>

                  <p className="lg:col-span-4 font-body text-[13px] leading-relaxed text-light-on-surface-variant line-clamp-3">
                    {p.descripcion}
                  </p>

                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-gutter-md">
                    <div className="w-24 aspect-[16/9] overflow-hidden bg-light-primary shrink-0">
                      {p.imagen ? (
                        <img
                          src={p.imagen}
                          alt={p.imagenAlt || p.titulo}
                          loading="lazy"
                          className="w-full h-full object-cover editorial-img transition-transform duration-500 group-hover/row:scale-105 motion-reduce:group-hover/row:scale-100"
                        />
                      ) : (
                        <span className="w-full h-full flex items-center justify-center bg-light-surface-container-low">
                          <span
                            className="material-symbols-outlined text-[20px] text-light-on-surface-variant"
                            aria-hidden="true"
                          >
                            image
                          </span>
                        </span>
                      )}
                    </div>

                    <span
                      className="font-mono text-[16px] text-light-secondary transition-transform group-hover/row:translate-x-1 motion-reduce:group-hover/row:translate-x-0"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Franja opcional de cobertura operativa */}
        {cobertura && (
          <div className="pt-gutter-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-gutter-md">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 bg-light-primary inline-block shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium tracking-widest text-light-primary uppercase">
                {coberturaLabel}
              </span>
            </div>
            <p className="font-mono text-[11px] font-medium tracking-wider text-light-on-surface uppercase">
              {cobertura}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}