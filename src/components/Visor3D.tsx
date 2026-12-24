import { useCallback, useEffect, useRef, useState } from 'react';

export type ModelId = 'ladera' | 'patio' | 'industrial' | 'pabellon';

// Nombres de los modelos; el título capturado en Sanity los sustituye
export const MODEL_NAMES: Record<ModelId, string> = {
  ladera: 'Terreno en ladera',
  patio: 'Terreno plano',
  industrial: 'Nave industrial',
  pabellon: 'Esquina irregular',
};
export const MODEL_IDS = Object.keys(MODEL_NAMES) as ModelId[];

const TERRAIN: Record<ModelId, (x: number, z: number) => number> = {
  ladera: (x, z) => 0.3 * Math.sin(x * 0.65 + 0.4) + 0.16 * z,
  patio: (x, z) => 0.04 * Math.sin(x * 0.6) + 0.03 * z,
  industrial: (x, z) => 0.1 * Math.sin(x * 0.9) + 0.07 * Math.cos(z * 0.8),
  pabellon: (x, z) => 0.15 * Math.cos(x * 0.55) + 0.12 * Math.sin(z * 0.7),
};

// x, z, ancho, fondo, alto, índice del volumen sobre el que se apoya
type Volume = [number, number, number, number, number, number?];
const VOLUMES: Record<ModelId, Volume[]> = {
  ladera: [[0, 0, 1.5, 1.05, 0.42], [0.2, -0.1, 1.15, 0.8, 0.38, 0]],
  patio: [[-0.7, 0, 0.65, 1.65, 0.4], [0.7, 0, 0.65, 1.65, 0.4], [0, -0.62, 0.7, 0.5, 0.5]],
  industrial: [[-0.6, 0, 1.4, 1.2, 0.6], [0.75, 0.25, 0.9, 0.85, 0.9]],
  pabellon: [[-0.45, -0.25, 1.1, 0.9, 0.45], [0.6, 0.45, 0.8, 0.8, 0.8]],
};

const VIEWS = [
  { id: 'iso', label: 'Isométrica', yaw: 0.66, pitch: 0.55 },
  { id: 'top', label: 'Planta', yaw: 0, pitch: 1.5 },
  { id: 'elev', label: 'Alzado', yaw: 0, pitch: 0.1 },
];

const LAYERS = [
  { id: 'terrain', label: 'Terreno' },
  { id: 'volumes', label: 'Volumetría' },
  { id: 'stakes', label: 'Vértices' },
] as const;

interface Props {
  model: ModelId;
  onModelChange: (model: ModelId) => void;
  names: Record<ModelId, string>;
  coordinates?: string;
  details: { label: string; value?: string }[];
}

type Point = { x: number; y: number; d: number };

export function Visor3D({ model, onModelChange, names, coordinates, details }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const camera = useRef({ yaw: 0.66, pitch: 0.55, zoom: 1 });
  const last = useRef<{ x: number; y: number } | null>(null);
  const [layers, setLayers] = useState({ terrain: true, volumes: true, stakes: true });
  const [view, setView] = useState('iso');
  const [spinning, setSpinning] = useState(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const { width: w, height: h } = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const { yaw, pitch, zoom } = camera.current;
    const height = TERRAIN[model];
    const project = (x: number, y: number, z: number): Point => {
      const x1 = x * Math.cos(yaw) - z * Math.sin(yaw);
      const z1 = x * Math.sin(yaw) + z * Math.cos(yaw);
      const up = y * Math.cos(pitch) + z1 * Math.sin(pitch);
      const d = z1 * Math.cos(pitch) - y * Math.sin(pitch);
      const s = (Math.min(w / 6.4, h / 4.6) * zoom * 6) / (6 + d * 0.4);
      return { x: w / 2 + x1 * s, y: h * 0.52 - up * s, d };
    };
    const depth = (pts: Point[]) => pts.reduce((sum, p) => sum + p.d, 0) / pts.length;
    const shape = (pts: Point[], fill: string, stroke: string, width = 1) => {
      ctx.beginPath();
      pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    if (layers.terrain) {
      const n = 16;
      const at = (i: number) => -2.4 + (i * 4.8) / n;
      const cells = [];
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => [at(a), at(b)]);
          const pts = corners.map(([x, z]) => project(x, height(x, z), z));
          const level = height(corners[0][0], corners[0][1]);
          cells.push({ pts, level });
        }
      }
      cells
        .sort((a, b) => depth(b.pts) - depth(a.pts))
        .forEach(({ pts, level }) =>
          shape(pts, `hsl(214 42% ${Math.round(27 + level * 24)}%)`, 'rgba(190,210,235,0.22)')
        );
    }

    if (layers.volumes) {
      const boxes: { x: number; z: number; w: number; d: number; base: number; top: number; foot: number }[] = [];
      VOLUMES[model].forEach(([x, z, bw, bd, bh, on]) => {
        const ground = [-1, 0, 1].flatMap((i) =>
          [-1, 0, 1].map((j) => height(x + (i * bw) / 2, z + (j * bd) / 2))
        );
        const base = on === undefined ? Math.max(...ground) : boxes[on].top;
        const foot = on === undefined ? Math.min(...ground) : base;
        boxes.push({ x, z, w: bw, d: bd, base, top: base + bh, foot });
      });

      const centre = (b: (typeof boxes)[number]) => project(b.x, b.base, b.z).d;
      const overlap = (a: (typeof boxes)[number], b: (typeof boxes)[number]) =>
        Math.abs(a.x - b.x) * 2 < a.w + b.w && Math.abs(a.z - b.z) * 2 < a.d + b.d;

      const prism = (b: (typeof boxes)[number], y0: number, y1: number, tones: string[], floor: boolean) => {
        const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [
          b.x + (i * b.w) / 2,
          b.z + (j * b.d) / 2,
        ]);
        const sides = corners.map(([x, z], i) => {
          const [x2, z2] = corners[(i + 1) % 4];
          return {
            pts: [project(x, y0, z), project(x2, y0, z2), project(x2, y1, z2), project(x, y1, z)],
            tone: tones[i % 2],
            band: floor ? [project(x, (y0 + y1) / 2, z), project(x2, (y0 + y1) / 2, z2)] : null,
          };
        });
        const lid = { pts: corners.map(([x, z]) => project(x, y1, z)), tone: tones[2], band: null };
        [...sides, lid]
          .sort((a, c) => depth(c.pts) - depth(a.pts))
          .forEach((face) => {
            shape(face.pts, face.tone, '#0f1f38', 1.2);
            if (face.band) shape(face.band, 'transparent', 'rgba(22,43,73,0.45)', 2);
          });
      };

      boxes
        .slice()
        .sort((a, b) => (overlap(a, b) ? a.base - b.base : centre(b) - centre(a)))
        .forEach((b) => {
          if (b.base - b.foot > 0.02) prism(b, b.foot, b.base, ['#8a6a43', '#735836', '#9e7b4f'], false);
          prism(b, b.base, b.top, ['#e8edf4', '#c3cede', '#f8fafc'], true);
        });
    }

    if (layers.stakes) {
      [[-2.4, -2.4], [2.4, -2.4], [2.4, 2.4], [-2.4, 2.4]].forEach(([x, z], i) => {
        const a = project(x, height(x, z), z);
        const b = project(x, height(x, z) + 0.32, z);
        shape([a, b], 'transparent', '#d9b27c', 2);
        ctx.fillStyle = '#d9b27c';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '12px monospace';
        ctx.fillText(`V${i + 1}`, b.x + 7, b.y - 4);
      });
    }
  }, [model, layers]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    draw();
    return () => observer.disconnect();
  }, [draw]);

  useEffect(() => {
    if (!spinning) return;
    let frame = 0;
    const tick = () => {
      camera.current.yaw += 0.004;
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [spinning, draw]);

  const rotate = (dx: number, dy: number) => {
    const c = camera.current;
    c.yaw += dx;
    c.pitch = Math.min(1.5, Math.max(0.1, c.pitch + dy));
    setView('');
    draw();
  };
  const zoomBy = (delta: number) => {
    camera.current.zoom = Math.min(1.8, Math.max(0.6, camera.current.zoom + delta));
    draw();
  };
  const goTo = (v: (typeof VIEWS)[number]) => {
    camera.current = { yaw: v.yaw, pitch: v.pitch, zoom: 1 };
    setSpinning(false);
    setView(v.id);
    draw();
  };

  const chip = (on: boolean) =>
    `rounded border px-gutter-md py-gutter-xs font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container ${
      on
        ? 'border-light-on-primary bg-light-on-primary text-light-primary'
        : 'border-light-on-primary/25 text-light-on-primary hover:border-light-on-primary'
    }`;
  const rows = details.filter((row) => row.value);

  return (
    <section className="bg-light-primary text-light-on-primary">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex gap-gutter-sm overflow-x-auto py-gutter-xs" aria-label="Tipología">
          {MODEL_IDS.map((id) => (
            <button key={id} type="button" aria-pressed={model === id} onClick={() => onModelChange(id)} className={chip(model === id)}>
              {names[id]}
            </button>
          ))}
        </div>

        <div className="relative rounded-md border border-light-on-primary/20 overflow-hidden">
          <canvas
            ref={canvasRef}
            tabIndex={0}
            role="img"
            aria-label={`Modelo 3D: ${names[model]}. Usa las flechas para girar.`}
            className="block w-full h-[60vh] min-h-[360px] max-h-[680px] touch-none cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2"
            onPointerDown={(e) => {
              setSpinning(false);
              last.current = { x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!last.current) return;
              rotate((e.clientX - last.current.x) * 0.008, (e.clientY - last.current.y) * 0.008);
              last.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
            onKeyDown={(e) => {
              const moves: Record<string, [number, number]> = {
                ArrowLeft: [-0.12, 0],
                ArrowRight: [0.12, 0],
                ArrowUp: [0, -0.1],
                ArrowDown: [0, 0.1],
              };
              if (!moves[e.key]) return;
              e.preventDefault();
              rotate(...moves[e.key]);
            }}
          />

          <div className="absolute top-gutter-md right-gutter-md flex flex-col gap-gutter-xs">
            <button type="button" aria-label="Acercar" onClick={() => zoomBy(0.15)} className={chip(false)}>+</button>
            <button type="button" aria-label="Alejar" onClick={() => zoomBy(-0.15)} className={chip(false)}>−</button>
          </div>

          {rows.length > 0 && (
            <dl className="lg:absolute lg:top-gutter-md lg:left-gutter-md lg:w-64 glass-dark lg:rounded p-gutter-md flex flex-col gap-gutter-sm">
              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="font-body text-body-sm text-light-on-primary/70">{row.label}</dt>
                  <dd className="font-label text-label-lg">{row.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="flex flex-wrap justify-between gap-gutter-md">
          <div className="flex flex-wrap gap-gutter-xs">
            {VIEWS.map((v) => (
              <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => goTo(v)} className={chip(view === v.id)}>
                {v.label}
              </button>
            ))}
            <button type="button" aria-pressed={spinning} onClick={() => setSpinning((s) => !s)} className={chip(spinning)}>
              Girar solo
            </button>
          </div>
          <div className="flex flex-wrap gap-gutter-xs">
            {LAYERS.map((layer) => (
              <button
                key={layer.id}
                type="button"
                aria-pressed={layers[layer.id]}
                onClick={() => setLayers((prev) => ({ ...prev, [layer.id]: !prev[layer.id] }))}
                className={chip(layers[layer.id])}
              >
                {layer.label}
              </button>
            ))}
          </div>
        </div>
        {coordinates && <p className="font-mono text-mono-sm text-light-on-primary/70">{coordinates}</p>}
      </div>
    </section>
  );
}