import { Link } from 'react-router-dom';
import type { getProyectosDestacados } from '../data/proyectosDestacados';
 
interface FeaturedProjectsProps {
  proyectos: ReturnType<typeof getProyectosDestacados>;
  tag?: string;
  titulo?: string;
  botonLabel?: string;
  rutaPortafolio: string;
}
 
export function FeaturedProjects({
  proyectos,
  tag,
  titulo,
  botonLabel,
  rutaPortafolio,
}: FeaturedProjectsProps) {
  if (proyectos.length === 0) return null;
 
  return (
    <section
      id="projects"
      className="bg-light-surface border-b border-light-outline-variant py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              {tag}
            </span>
 
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {titulo}
            </h2>
          </div>
 
          <Link
            to={rutaPortafolio}
            className="group inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:text-light-secondary transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {botonLabel ?? 'Ver portafolio completo'}
            </span>
 
            <span
              className="material-symbols-outlined text-title-md arrow-shift"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>
 
        <div className="flex flex-col gap-section-sm">
          {proyectos.map((p, idx) => (
            <article
              key={p.n}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
            >
              {/* Siempre se dibuja, para conservar la alternancia */}
              <Link
                to={p.to}
                aria-label={p.titulo}
                className={`lg:col-span-7 relative aspect-[16/9] w-full bg-light-surface-container-low overflow-hidden rounded-sm border border-light-outline-variant block ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                {p.imagen ? (
                  <img
                    src={p.imagen}
                    alt={p.imagenAlt || p.titulo}
                    loading="lazy"
                    className="w-full h-full object-cover editorial-img"
                  />
                ) : (
                  <span className="w-full h-full flex items-center justify-center">
                    <span
                      className="material-symbols-outlined text-display-md text-light-on-surface-variant"
                      aria-hidden="true"
                    >
                      image
                    </span>
                  </span>
                )}
 
                {p.coordenadas && (
                  <span className="absolute top-gutter-md right-gutter-md font-mono text-mono-sm text-light-on-primary bg-light-primary/80 px-gutter-sm py-0.5 rounded-sm tabular-nums">
                    {p.coordenadas}
                  </span>
                )}
 
                {p.badge && (
                  <span className="absolute bottom-gutter-md left-gutter-md bg-light-primary/90 rounded px-gutter-md py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                    {p.badge}
                  </span>
                )}
              </Link>
 
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  {p.categoria}
                </span>
 
                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {p.titulo}
                </h3>
 
                <p className="font-body text-body-sm text-light-secondary text-balance">
                  {p.subtitulo}
                </p>
 
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {p.descripcion}
                </p>
 
                <Link
                  to={p.to}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                >
                  <span>{p.linkLabel}</span>
 
                  <span
                    className="material-symbols-outlined text-title-md arrow-shift"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
 