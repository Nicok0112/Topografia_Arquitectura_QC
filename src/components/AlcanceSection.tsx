import type { InicioCMS } from '../pages/HomePage';
import { TopographicBackdrop } from './TopographicBackdrop';

type ClientType = 'commercial' | 'residential';

interface AlcanceSectionProps {
  cms?: InicioCMS;
  onSelect: (client: ClientType) => void;
}

export function AlcanceSection({ cms, onSelect }: AlcanceSectionProps) {
  const audienciasTag =
    cms?.audienciasTag?.replace(/^\s*0[12]\s*\/\s*/, '').trim() || 'Alcance a la medida';
  const tracks = [
    {
      client: 'commercial' as ClientType,
      tag: cms?.track1Tag ?? 'Para empresas',
      titulo: cms?.track1Titulo ?? 'Industrial, Comercial e Infraestructura',
      subtitulo:
        cms?.track1Subtitulo ??
        'Constructoras, desarrolladores, parques industriales y municipios',
      descripcion:
        cms?.track1Descripcion ??
        'Levantamientos de infraestructura y urbanización, diseño de espacios comerciales e industriales, patios de maniobras con cálculo de cortes y rellenos, redes As-Built de tubería PEAD (gas natural) y supervisión de topografía en obra.',
      cta: cms?.track1Cta ?? 'Solicitar propuesta comercial',
    },
    {
      client: 'residential' as ClientType,
      tag: cms?.track2Tag ?? 'Para particulares',
      titulo: cms?.track2Titulo ?? 'Residencial y Lotes Privados',
      subtitulo:
        cms?.track2Subtitulo ?? 'Propietarios, arquitectos, inversionistas y familias',
      descripcion:
        cms?.track2Descripcion ??
        'Diseño arquitectónico residencial a la medida, proyectos ejecutivos, deslinde y rectificación de terrenos con mojoneras, lotificaciones y planos de inmuebles listos para construir, remodelar o escriturar.',
      cta: cms?.track2Cta ?? 'Cotizar mi terreno o inmueble',
    },
  ];

  return (
    <section
      id="audiences"
      className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <TopographicBackdrop />
      <div className="relative z-10 max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-4 h-1 bg-light-secondary" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-widest text-light-secondary uppercase">
              {audienciasTag}
            </span>
          </div>

          <h2 className="border-l-[3px] border-light-secondary pl-gutter-md font-title font-semibold text-headline-lg-mobile sm:text-headline-md lg:text-headline-lg leading-snug tracking-tight text-light-on-surface text-balance">
            {cms?.audienciasTitulo ??
              'La misma precisión técnica para grandes desarrollos y propiedades privadas'}
          </h2>

          <p className="font-body text-[14px] sm:text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
            {cms?.audienciasDescripcion ??
              'Un error de centímetros en el terreno cuesta tiempo y dinero en obra. Adaptamos nuestra metodología y equipo al tamaño de tu proyecto para que construyas, regularices o escritures con total certeza.'}
          </p>
        </div>

        <div className="lg:col-span-8 relative grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-light-outline-variant">
          <span
            className="hidden md:block absolute left-1/2 -top-2.5 -translate-x-1/2 font-mono text-[12px] leading-none text-light-secondary select-none"
            aria-hidden="true"
          >
            +
          </span>

          {tracks.map((t) => (
            <article
              key={t.client}
              className="flex flex-col justify-between gap-7 py-gutter-xl first:pt-0 last:pb-0 md:py-0 md:px-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-baseline gap-gutter-md">
                  <span className="font-mono text-[11px] font-medium tracking-widest text-light-on-surface uppercase">
                    {t.tag}
                  </span>
                </div>
                <h3 className="pt-gutter-sm font-title font-semibold text-title-lg leading-snug tracking-tight text-light-on-surface">
                  {t.titulo}
                </h3>
                <p className="font-body text-[13px] leading-snug font-medium text-light-primary">
                  {t.subtitulo}
                </p>
                <p className="pt-gutter-xs font-body text-[14px] leading-relaxed text-light-on-surface-variant">
                  {t.descripcion}
                </p>
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => onSelect(t.client)}
                  className="group inline-flex items-center gap-gutter-sm text-left font-body text-[14px] font-semibold text-light-secondary hover:text-light-tertiary transition-colors"
                >
                  <span>{t.cta}</span>
                  <span
                    className="font-mono text-[15px] transition-transform motion-safe:group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Escalímetro decorativo */}
      <div
        className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex items-end justify-between gap-gutter-md"
        aria-hidden="true"
      >
        <div className="w-48 sm:w-80 h-2 text-light-primary/50 bg-[repeating-linear-gradient(90deg,currentColor_0_1px,transparent_1px_8px)]" />
        <span className="pb-gutter-xs font-mono text-[9px] tracking-widest text-light-primary uppercase">
          Esc. gráfica 1:100 · Registro topográfico
        </span>
      </div>
    </section>
  );
}