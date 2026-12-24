import { MEXICO_STATES } from '../data/mexicoStates';

const CENTRO_VIEWBOX = '424 340 78 66';
const [cx, cy, cw, ch] = CENTRO_VIEWBOX.split(' ').map(Number);

interface Props {
  states: { name: string; central: boolean }[];
  active: string | null;
  onActive: (name: string | null) => void;
}

export function MapaCobertura({ states, active, onActive }: Props) {
  const covered = new Map(states.map((s) => [s.name, s.central]));

  const paths = (strokeWidth: number) =>
    (Object.entries(MEXICO_STATES) as [string, string][]).map(([name, d]) => {
      const central = covered.get(name);
      const isCovered = central !== undefined;
      const fill = !isCovered
        ? 'fill-light-primary/5'
        : active === name || central
          ? 'fill-light-secondary'
          : 'fill-light-primary';

      return (
        <path
          key={name}
          d={d}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          role={isCovered ? 'button' : undefined}
          tabIndex={isCovered ? 0 : undefined}
          aria-label={isCovered ? `${name}, zona con cobertura` : undefined}
          className={`${fill} ${
            isCovered
              ? 'stroke-light-surface cursor-pointer focus-visible:outline-none focus-visible:stroke-light-on-surface'
              : 'stroke-light-primary/30'
          } transition-colors motion-reduce:transition-none`}
          onPointerEnter={() => isCovered && onActive(name)}
          onPointerLeave={() => onActive(null)}
          onClick={() => isCovered && onActive(name)}
          onFocus={() => isCovered && onActive(name)}
          onBlur={() => isCovered && onActive(null)}
          onKeyDown={(event) => {
            if (isCovered && (event.key === 'Enter' || event.key === ' ')) {
              event.preventDefault();
              onActive(name);
            }
          }}
        >
          <title>{isCovered ? `${name} (con cobertura)` : name}</title>
        </path>
      );
    });

  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 800 520"
        className="w-full h-auto"
        role="group"
        aria-label={`Mapa de México con cobertura en ${states.length} estados`}
      >
        {paths(0.8)}
        {/* Recuadro que marca la zona ampliada */}
        <rect x={cx} y={cy} width={cw} height={ch} fill="none" strokeWidth="1.2"
          className="stroke-light-on-surface pointer-events-none" />
        <line x1={cx + cw} y1={cy} x2="540" y2="190" strokeDasharray="4 4"
          className="stroke-light-on-surface/40" />
        {/* Acercamiento al centro: CDMX, Tlaxcala y Morelos son muy pequeños */}
        <svg x="540" y="10" width="250" height="180" viewBox={CENTRO_VIEWBOX}
          preserveAspectRatio="xMidYMid slice">
          {paths(0.3)}
        </svg>
        <rect x="540" y="10" width="250" height="180" fill="none"
          className="stroke-light-on-surface" />
      </svg>
      <figcaption
        className="min-h-6 pt-gutter-sm font-body text-body-sm text-light-on-surface"
        aria-live="polite"
      >
        {active ?? 'Pasa el cursor o toca un estado para identificarlo.'}
      </figcaption>
    </figure>
  );
}