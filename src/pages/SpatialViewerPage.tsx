import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { STITCH_IMAGES } from '../data/assets';
import { ROUTES } from '../data/navigation';

type ModelId = 'ladera' | 'patio' | 'industrial' | 'pabellon';
type CameraPreset = 'iso' | 'top' | 'elev';
type PlanTab = 'level-1' | 'level-2' | 'site-plan';

interface ModelMeta {
  label: string;
  area: string;
  contour: string;
  lod: string;
  coords: string;
}

const MODEL_CONFIGS: Record<ModelId, ModelMeta> = {
  ladera: {
    label: 'Residencia Escalonada en Ladera',
    area: 'Ladera 18%',
    contour: '3 medios niveles',
    lod: 'Muros de contención + voladizo',
    coords: 'PENDIENTE 18.0% · CURVAS 0.25 m · DESPLANTE EN TERRAZAS',
  },
  patio: {
    label: 'Casa Patio en Terreno Plano',
    area: 'Plano 1.5%',
    contour: 'Patio central + pérgola',
    lod: 'Losa de cimentación + claros amplios',
    coords: 'PENDIENTE 1.5% · CURVAS 0.20 m · ORIENTACIÓN SOLAR',
  },
  industrial: {
    label: 'Nave Modular y Patio Logístico',
    area: 'Macro-lote 2.4%',
    contour: 'Plataforma compensada',
    lod: 'Marcos rígidos + patio de maniobras',
    coords: 'PENDIENTE 2.4% · CURVAS 0.50 m · CORTE/RELLENO COMPENSADO',
  },
  pabellon: {
    label: 'Pabellón Mixto en Esquina Irregular',
    area: 'Esquina irregular',
    contour: 'Volúmenes girados',
    lod: 'Núcleo mixto + plaza de acceso',
    coords: 'POLIGONAL IRREGULAR · ALINEAMIENTO VIAL · FACHADA ACTIVA',
  },
};

const PLAN_TITLES: Record<PlanTab, string> = {
  'level-1': 'ESQUEMA DE IMPLANTACIÓN · ZONIFICACIÓN SOBRE TERRENO',
  'level-2': 'CORTE Y MEDIOS NIVELES · ADAPTACIÓN A DESNIVEL',
  'site-plan': 'CURVAS DE NIVEL Y DESPLANTE · POLIGONAL REAL',
};

const TYPOLOGY_CARDS: {
  id: ModelId;
  number: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    id: 'ladera',
    number: '01',
    badge: 'Terreno con Pendiente · 15–25%',
    title: 'Residencia Escalonada en Ladera',
    description:
      'Cuando las curvas de nivel muestran desniveles pronunciados, la casa se organiza en medios niveles y terrazas en voladizo que siguen la pendiente natural.',
    image: STITCH_IMAGES.vistaVerde,
    imageAlt: 'Residencia escalonada en ladera con terrazas en voladizo',
  },
  {
    id: 'patio',
    number: '02',
    badge: 'Terreno Urbano Plano · 0–3%',
    title: 'Casa Patio en Terreno Plano',
    description:
      'En lotes urbanos con colindancias cerradas y pendiente mínima, el levantamiento define la orientación solar óptima para abrir la vivienda hacia patios interiores.',
    image: STITCH_IMAGES.courtyardHouse,
    imageAlt: 'Casa patio contemporánea en terreno plano con pérgola y jardín central',
  },
  {
    id: 'industrial',
    number: '03',
    badge: 'Macro-Lote Industrial · Corte/Relleno',
    title: 'Nave Modular y Patio Logístico',
    description:
      'A partir de la altimetría del predio se equilibran volúmenes de corte y relleno para diseñar plataformas, andenes de carga y pendientes de escurrimiento pluvial.',
    image: STITCH_IMAGES.meridianCampus,
    imageAlt: 'Nave modular y edificio corporativo con patio logístico',
  },
  {
    id: 'pabellon',
    number: '04',
    badge: 'Poligonal Irregular · Esquina',
    title: 'Pabellón Mixto en Esquina Irregular',
    description:
      'Cuando la poligonal presenta ángulos cerrados o restricciones viales, la geometría del proyecto gira sus volúmenes para maximizar fachada útil y plazas de acceso.',
    image: STITCH_IMAGES.irregularPavilion,
    imageAlt: 'Pabellón arquitectónico de concreto y cristal en terreno en esquina irregular',
  },
];

function terrainHeight(model: ModelId, gx: number, gz: number): number {
  if (model === 'patio') return 0.04 * Math.sin(gx * 0.6) + 0.03 * gz;
  if (model === 'industrial') return 0.12 * Math.sin(gx * 0.9) + 0.08 * Math.cos(gz * 0.8);
  if (model === 'pabellon') return 0.18 * Math.cos(gx * 0.55) + 0.14 * Math.sin(gz * 0.7);
  return 0.42 * Math.sin(gx * 0.65 + 0.4) + 0.28 * gz * 0.35;
}

export function SpatialViewerPage() {
  const [searchParams] = useSearchParams();
  const initialParam = searchParams.get('project');
  const resolvedInitial: ModelId =
    initialParam === 'meridian'
      ? 'industrial'
      : initialParam === 'vista-verde'
        ? 'ladera'
        : initialParam && initialParam in MODEL_CONFIGS
          ? (initialParam as ModelId)
          : 'ladera';

  const [activeModel, setActiveModel] = useState<ModelId>(resolvedInitial);
  const [preset, setPreset] = useState<CameraPreset>('iso');
  const [planTab, setPlanTab] = useState<PlanTab>('level-1');
  const [showTerrain, setShowTerrain] = useState(true);
  const [showBim, setShowBim] = useState(true);
  const [showLidar, setShowLidar] = useState(true);
  const [showStakes, setShowStakes] = useState(true);
  const [anglesLabel, setAnglesLabel] = useState('GIRO 38° · INCLINACIÓN 28°');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const yawRef = useRef(0.66);
  const pitchRef = useRef(0.49);
  const zoomRef = useRef(1.0);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reqProj = searchParams.get('project');
    if (reqProj === 'meridian') setActiveModel('industrial');
    else if (reqProj === 'vista-verde') setActiveModel('ladera');
    else if (reqProj && reqProj in MODEL_CONFIGS) setActiveModel(reqProj as ModelId);
  }, [searchParams]);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.parentElement.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    const yaw = yawRef.current;
    const pitch = pitchRef.current;
    const zoom = zoomRef.current;

    ctx.clearRect(0, 0, w, h);

    const project = (x: number, y: number, z: number) => {
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const x1 = x * cy - z * sy;
      const z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      const scale = (Math.min(w, h) * 0.42 * zoom) / (4.2 + z2 * 0.18);
      return {
        x: w * 0.5 + x1 * scale,
        y: h * 0.54 - y2 * scale,
        z: z2,
      };
    };

    const drawBox = (
      cx: number,
      cy: number,
      cz: number,
      sx: number,
      sy: number,
      sz: number,
      stroke: string,
      fill: string
    ) => {
      const hx = sx / 2;
      const hz = sz / 2;
      const pts = [
        project(cx - hx, cy, cz - hz),
        project(cx + hx, cy, cz - hz),
        project(cx + hx, cy, cz + hz),
        project(cx - hx, cy, cz + hz),
        project(cx - hx, cy + sy, cz - hz),
        project(cx + hx, cy + sy, cz - hz),
        project(cx + hx, cy + sy, cz + hz),
        project(cx - hx, cy + sy, cz + hz),
      ];
      const faces = [
        [4, 5, 6, 7],
        [0, 1, 5, 4],
        [1, 2, 6, 5],
        [2, 3, 7, 6],
        [3, 0, 4, 7],
      ];
      faces.forEach((f) => {
        ctx.beginPath();
        ctx.moveTo(pts[f[0]].x, pts[f[0]].y);
        for (let i = 1; i < f.length; i++) ctx.lineTo(pts[f[i]].x, pts[f[i]].y);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });
    };

    if (showTerrain) {
      const steps = 10;
      const span = 2.4;
      ctx.strokeStyle = '#BCC9C5';
      ctx.lineWidth = 1;
      for (let i = -steps; i <= steps; i += 2) {
        ctx.beginPath();
        for (let j = -steps; j <= steps; j++) {
          const gx = (i / steps) * span;
          const gz = (j / steps) * span;
          const p = project(gx, terrainHeight(activeModel, gx, gz), gz);
          if (j === -steps) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        ctx.beginPath();
        for (let k = -steps; k <= steps; k++) {
          const gx2 = (k / steps) * span;
          const gz2 = (i / steps) * span;
          const p2 = project(gx2, terrainHeight(activeModel, gx2, gz2), gz2);
          if (k === -steps) ctx.moveTo(p2.x, p2.y);
          else ctx.lineTo(p2.x, p2.y);
        }
        ctx.stroke();
      }
    }

    if (showLidar) {
      ctx.fillStyle = 'rgba(28, 49, 79, 0.36)';
      for (let lx = -2.2; lx <= 2.2; lx += 0.35) {
        for (let lz = -2.2; lz <= 2.2; lz += 0.35) {
          const lp = project(lx, terrainHeight(activeModel, lx, lz) + 0.03, lz);
          ctx.fillRect(lp.x - 1, lp.y - 1, 2, 2);
        }
      }
    }

    if (showBim) {
      if (activeModel === 'industrial') {
        drawBox(-0.55, 0.1, 0, 1.5, 0.65, 1.2, '#162B49', 'rgba(28, 49, 79, 0.16)');
        drawBox(0.7, 0.1, 0.25, 0.95, 0.95, 0.85, '#162B49', 'rgba(28, 49, 79, 0.22)');
      } else if (activeModel === 'patio') {
        drawBox(-0.65, 0.05, 0, 0.72, 0.38, 1.65, '#162B49', 'rgba(28, 49, 79, 0.16)');
        drawBox(0.65, 0.05, 0, 0.72, 0.38, 1.65, '#162B49', 'rgba(28, 49, 79, 0.16)');
        drawBox(0, 0.05, -0.62, 1.35, 0.48, 0.52, '#785930', 'rgba(158, 123, 79, 0.16)');
      } else if (activeModel === 'pabellon') {
        drawBox(-0.35, 0.12, -0.2, 1.25, 0.45, 0.95, '#162B49', 'rgba(28, 49, 79, 0.18)');
        drawBox(0.45, 0.12, 0.35, 0.85, 0.78, 0.85, '#785930', 'rgba(158, 123, 79, 0.16)');
      } else {
        drawBox(0, 0.18, 0, 1.45, 0.42, 1.0, '#162B49', 'rgba(28, 49, 79, 0.16)');
        drawBox(0.25, 0.6, -0.1, 1.15, 0.38, 0.78, '#785930', 'rgba(158, 123, 79, 0.16)');
      }
    }

    if (showStakes) {
      const corners: [number, number][] = [
        [-2.1, -2.1],
        [2.1, -2.1],
        [2.1, 2.1],
        [-2.1, 2.1],
      ];
      corners.forEach(([cx, cz]) => {
        const baseY = terrainHeight(activeModel, cx, cz);
        const p0 = project(cx, baseY, cz);
        const p1 = project(cx, baseY + 0.38, cz);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.strokeStyle = '#785930';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#785930';
        ctx.fill();
      });
    }

    const yawDeg = Math.round((((yaw * 180) / Math.PI) % 360 + 360) % 360);
    const pitchDeg = Math.round((pitch * 180) / Math.PI);
    setAnglesLabel(`GIRO ${yawDeg}° · INCLINACIÓN ${pitchDeg}°`);
  }, [activeModel, showTerrain, showBim, showLidar, showStakes]);

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas || !canvas.parentElement) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(200, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderCanvas();
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [renderCanvas]);

  const applyPreset = (p: CameraPreset) => {
    setPreset(p);
    if (p === 'iso') {
      yawRef.current = 0.66;
      pitchRef.current = 0.49;
    } else if (p === 'top') {
      yawRef.current = 0;
      pitchRef.current = 1.45;
    } else {
      yawRef.current = 0;
      pitchRef.current = 0.14;
    }
    renderCanvas();
  };

  const activeMeta = MODEL_CONFIGS[activeModel];

  return (
    <Layout>
      {/* Header Band */}
      <section className="relative overflow-hidden bg-light-surface border-b border-light-outline-variant py-gutter-xl">
        <svg
          aria-hidden="true"
          viewBox="0 0 460 200"
          fill="none"
          className="pointer-events-none select-none absolute -top-4 -right-8 w-80 md:w-[440px] h-auto text-light-primary opacity-[0.06]"
        >
          <path d="M30 25C95 8 165 32 225 68C285 104 350 112 430 85" stroke="currentColor" strokeWidth="1.2" />
          <path d="M15 62C85 40 160 66 222 104C285 142 355 148 445 120" stroke="currentColor" strokeWidth="1" />
          <path d="M5 102C78 76 155 104 220 142C285 180 360 186 450 156" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Diseño Arquitectónico desde el Levantamiento Topográfico
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Explorador 3D de tipologías sobre terreno real
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Explora cómo un levantamiento topográfico preciso da origen a distintas soluciones
              arquitectónicas adaptadas a la pendiente, orientación solar y poligonal de cada predio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <label className="flex items-center gap-gutter-sm">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Tipología:
              </span>
              <select
                id="model-select"
                value={activeModel}
                onChange={(e) => setActiveModel(e.target.value as ModelId)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs font-label text-label-lg text-light-on-surface focus:border-light-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                {(Object.keys(MODEL_CONFIGS) as ModelId[]).map((key) => (
                  <option key={key} value={key}>
                    {MODEL_CONFIGS[key].label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      </section>

      {/* 3D Viewport & Controls */}
      <section className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant py-gutter-xl bg-[radial-gradient(ellipse_at_top_right,rgba(14,77,72,0.09),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(184,86,26,0.08),transparent_55%)]">
        <div className="relative max-w-7xl mx-auto px-gutter-lg md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Interactive 3D Canvas */}
          <div className="lg:col-span-8 flex flex-col rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm px-gutter-lg py-gutter-sm border-b border-light-outline-variant bg-light-surface-container-low">
              <div className="flex items-center gap-gutter-xs">
                {(
                  [
                    { id: 'iso', label: 'ISO' },
                    { id: 'top', label: 'PLANTA' },
                    { id: 'elev', label: 'ALZADO' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => applyPreset(item.id)}
                    className={`rounded border px-gutter-sm py-gutter-xs font-mono text-mono-sm transition-colors ${
                      preset === item.id
                        ? 'border-light-primary bg-light-primary text-light-on-primary'
                        : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  aria-label="Alejar"
                  onClick={() => {
                    zoomRef.current = Math.max(0.6, zoomRef.current - 0.15);
                    renderCanvas();
                  }}
                  className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    remove
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Acercar"
                  onClick={() => {
                    zoomRef.current = Math.min(1.8, zoomRef.current + 0.15);
                    renderCanvas();
                  }}
                  className="inline-flex items-center justify-center w-8 h-8 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    yawRef.current = 0.66;
                    pitchRef.current = 0.49;
                    zoomRef.current = 1.0;
                    setPreset('iso');
                    renderCanvas();
                  }}
                  className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-surface hover:border-light-primary"
                >
                  RESTABLECER
                </button>
              </div>
            </div>

            <div className="relative w-full aspect-[16/10] bg-light-surface cursor-grab active:cursor-grabbing">
              <canvas
                ref={canvasRef}
                className="w-full h-full block touch-none"
                onPointerDown={(e) => {
                  draggingRef.current = true;
                  lastPosRef.current = { x: e.clientX, y: e.clientY };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (!draggingRef.current) return;
                  yawRef.current += (e.clientX - lastPosRef.current.x) * 0.008;
                  pitchRef.current = Math.max(
                    0.12,
                    Math.min(1.45, pitchRef.current + (e.clientY - lastPosRef.current.y) * 0.008)
                  );
                  lastPosRef.current = { x: e.clientX, y: e.clientY };
                  renderCanvas();
                }}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerCancel={() => {
                  draggingRef.current = false;
                }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-gutter-sm border-t border-light-outline-variant bg-light-surface-container-lowest">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {activeMeta.coords}
              </span>
              <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                {anglesLabel}
              </span>
            </div>
          </div>

          {/* Layer Controls & Model Inspector */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-lg">
            <div className="glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-title-lg text-light-on-surface">
                Capas del estudio
              </h2>
              <div className="flex flex-col gap-gutter-sm">
                <label className="flex items-center justify-between gap-gutter-md cursor-pointer py-gutter-xs">
                  <span className="font-body text-body-md text-light-on-surface">
                    Malla y curvas de nivel
                  </span>
                  <input
                    type="checkbox"
                    checked={showTerrain}
                    onChange={(e) => setShowTerrain(e.target.checked)}
                    className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                </label>
                <label className="flex items-center justify-between gap-gutter-md cursor-pointer py-gutter-xs">
                  <span className="font-body text-body-md text-light-on-surface">
                    Volumetría arquitectónica
                  </span>
                  <input
                    type="checkbox"
                    checked={showBim}
                    onChange={(e) => setShowBim(e.target.checked)}
                    className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                  />
                </label>
                <label className="flex items-center justify-between gap-gutter-md cursor-pointer py-gutter-xs">
                  <span className="font-body text-body-md text-light-on-surface">
                    Nube de puntos del terreno
                  </span>
                  <input
                    type="checkbox"
                    checked={showLidar}
                    onChange={(e) => setShowLidar(e.target.checked)}
                    className="rounded border-light-outline text-light-secondary focus:ring-light-secondary"
                  />
                </label>
                <label className="flex items-center justify-between gap-gutter-md cursor-pointer py-gutter-xs">
                  <span className="font-body text-body-md text-light-on-surface">
                    Vértices de poligonal
                  </span>
                  <input
                    type="checkbox"
                    checked={showStakes}
                    onChange={(e) => setShowStakes(e.target.checked)}
                    className="rounded border-light-outline text-light-secondary focus:ring-light-secondary"
                  />
                </label>
              </div>
            </div>

            <div className="glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-light-primary uppercase">
                Respuesta del Diseño al Terreno
              </span>
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Condición topográfica
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface text-right">
                    {activeMeta.area}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Estrategia de desplante
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface text-right">
                    {activeMeta.contour}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-light-on-surface-variant">
                    Criterio estructural
                  </span>
                  <span className="font-mono text-mono-sm text-light-secondary text-right">
                    {activeMeta.lod}
                  </span>
                </div>
              </div>
              <Link
                to={ROUTES.quote}
                className="btn-cta-sheen inline-flex items-center justify-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-md py-gutter-sm font-label text-label-lg hover:bg-light-tertiary transition-colors duration-state-change"
              >
                <span>Cotizar diseño sobre mi terreno</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Adaptation from Topographic Survey */}
      <section data-reveal id="floor-plans" className="bg-light-surface border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Del Levantamiento al Anteproyecto
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                Cómo la topografía define el diseño arquitectónico
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Cada curva de nivel, árbol existente, colindancia y diferencia de altura se convierte
                en un criterio de diseño para aprovechar el terreno sin excavaciones innecesarias.
              </p>
            </div>

            <div role="tablist" aria-label="Vistas de estudio" className="flex flex-wrap items-center gap-gutter-xs">
              {(
                [
                  { id: 'level-1', label: 'PLANTA ADAPTADA' },
                  { id: 'level-2', label: 'MEDIOS NIVELES' },
                  { id: 'site-plan', label: 'CURVAS Y DESPLANTE' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={planTab === tab.id}
                  onClick={() => setPlanTab(tab.id)}
                  className={`whitespace-nowrap rounded border px-gutter-md py-gutter-xs font-mono text-mono-sm transition-colors duration-state-change ${
                    planTab === tab.id
                      ? 'border-light-primary bg-light-primary text-light-on-primary'
                      : 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                <span className="font-mono text-mono-sm text-light-primary uppercase">
                  {PLAN_TITLES[planTab]}
                </span>
                <span className="font-mono text-mono-sm text-light-secondary tabular-nums">
                  ESCALA 1:100
                </span>
              </div>

              {planTab === 'level-1' && (
                <svg viewBox="0 0 640 380" fill="none" className="w-full h-auto text-light-primary">
                  <path d="M60 30V350M240 30V350M420 30V350M580 30V350M30 70H610M30 210H610M30 310H610" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4" opacity="0.35" />
                  <circle cx="60" cy="22" r="10" stroke="currentColor" strokeWidth="1" /><text x="56" y="26" fill="currentColor" fontSize="10" fontFamily="monospace">A</text>
                  <circle cx="240" cy="22" r="10" stroke="currentColor" strokeWidth="1" /><text x="236" y="26" fill="currentColor" fontSize="10" fontFamily="monospace">B</text>
                  <circle cx="420" cy="22" r="10" stroke="currentColor" strokeWidth="1" /><text x="416" y="26" fill="currentColor" fontSize="10" fontFamily="monospace">C</text>
                  <circle cx="580" cy="22" r="10" stroke="currentColor" strokeWidth="1" /><text x="576" y="26" fill="currentColor" fontSize="10" fontFamily="monospace">D</text>
                  <rect x="60" y="70" width="520" height="240" stroke="currentColor" strokeWidth="3" fill="rgba(248,250,248,0.85)" />
                  <path d="M240 70V210H60M420 70V310M240 210V310" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M420 185H580" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="240" y="310" width="340" height="36" stroke="#9E7B4F" strokeWidth="1.4" strokeDasharray="5 3" />
                  <text x="95" y="138" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">ACCESO Y COCHERA</text>
                  <text x="108" y="156" fill="#414847" fontSize="10" fontFamily="monospace">COTA DE CALLE ±0.00 m</text>
                  <text x="275" y="138" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">ESTANCIA PANORÁMICA</text>
                  <text x="295" y="156" fill="#414847" fontSize="10" fontFamily="monospace">ORIENTACIÓN SUR-ESTE</text>
                  <text x="452" y="128" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">PATIO INTERIOR</text>
                  <text x="468" y="146" fill="#414847" fontSize="10" fontFamily="monospace">VENTILACIÓN CRUZADA</text>
                  <text x="112" y="262" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">VESTÍBULO</text>
                  <text x="298" y="262" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">ESTUDIO</text>
                  <text x="455" y="252" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">ZONA PRIVADA</text>
                  <text x="335" y="332" fill="#785930" fontSize="10" fontFamily="monospace">TERRAZA EN VOLADIZO HACIA LA PENDIENTE</text>
                </svg>
              )}

              {planTab === 'level-2' && (
                <svg viewBox="0 0 640 380" fill="none" className="w-full h-auto text-light-primary">
                  <path d="M60 30V350M240 30V350M420 30V350M580 30V350M30 70H610M30 210H610M30 310H610" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 4" opacity="0.35" />
                  <rect x="120" y="70" width="460" height="210" stroke="currentColor" strokeWidth="3" fill="rgba(248,250,248,0.85)" />
                  <path d="M320 70V280M450 70V210H320" stroke="currentColor" strokeWidth="1.8" />
                  <rect x="120" y="280" width="200" height="45" stroke="#9E7B4F" strokeWidth="1.4" strokeDasharray="5 3" />
                  <text x="150" y="170" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">VOLUMEN ESCALONADO</text>
                  <text x="175" y="188" fill="#414847" fontSize="10" fontFamily="monospace">DESPLANTE +3.40 m</text>
                  <text x="345" y="138" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">DOBLE ALTURA</text>
                  <text x="475" y="138" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">MÓDULO MIRADOR</text>
                  <text x="405" y="250" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">NÚCLEO HÚMEDO</text>
                  <text x="148" y="306" fill="#785930" fontSize="10" fontFamily="monospace">AZOTEA VERDE / TERRAZA (+3.40 m)</text>
                </svg>
              )}

              {planTab === 'site-plan' && (
                <svg viewBox="0 0 640 380" fill="none" className="w-full h-auto text-light-primary">
                  <polygon points="70,50 560,40 590,320 90,340" stroke="currentColor" strokeWidth="2" fill="rgba(248,250,248,0.85)" />
                  <polygon points="105,85 525,78 548,288 122,302" stroke="#9E7B4F" strokeWidth="1.2" strokeDasharray="5 4" />
                  <path d="M50 110C180 85 350 135 600 95" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
                  <path d="M50 175C190 148 360 198 600 158" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
                  <path d="M50 245C200 218 370 268 600 228" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
                  <rect x="170" y="125" width="290" height="135" stroke="currentColor" strokeWidth="2.5" fill="rgba(14,77,72,0.12)" />
                  <text x="208" y="192" fill="currentColor" fontSize="12" fontWeight="600" fontFamily="sans-serif">HUELLA DE DESPLANTE ADAPTADA</text>
                  <text x="125" y="72" fill="#785930" fontSize="10" fontFamily="monospace">RESTRICCIÓN DE ALINEAMIENTO Y CURVAS DE NIVEL</text>
                </svg>
              )}
            </div>

            <div className="lg:col-span-4 glass-light rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary uppercase">
                Variables que Leemos del Terreno
              </span>
              <dl className="flex flex-col divide-y divide-light-outline-variant">
                <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">Pendientes y taludes</dt>
                  <dd className="font-mono text-mono-sm text-light-primary text-right">Escalonamiento o terrazas</dd>
                </div>
                <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">Poligonal irregular</dt>
                  <dd className="font-mono text-mono-sm text-light-primary text-right">Ejes y patios de ajuste</dd>
                </div>
                <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">Arbolado y escurrimientos</dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface text-right">Desplante sin tala ni inundación</dd>
                </div>
                <div className="py-gutter-sm flex items-center justify-between gap-gutter-md">
                  <dt className="font-body text-body-sm text-light-on-surface-variant">Norte real y vistas</dt>
                  <dd className="font-mono text-mono-sm text-light-on-surface text-right">Asoleamiento y fachadas</dd>
                </div>
              </dl>
              <Link
                to={ROUTES.serviceDetail('topografico-arquitectonico')}
                className="inline-flex items-center justify-center gap-gutter-sm rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-gutter-md py-gutter-sm font-label text-label-lg hover:border-light-primary transition-colors duration-state-change"
              >
                <span>Ver servicio topográfico + diseño</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Design Variety Cards */}
      <section data-reveal id="design-variety" className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-secondary uppercase">
              Variedad de Soluciones Arquitectónicas
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Diseños arquitectónicos que nacen del levantamiento
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Según la forma, pendiente y entorno que revela el levantamiento topográfico,
              desarrollamos tipologías residenciales, comerciales o industriales hechas a la medida
              del sitio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {TYPOLOGY_CARDS.map((card) => (
              <article
                key={card.id}
                className="group flex flex-col gap-gutter-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-gutter-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-light-surface-container-low">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="w-full h-full object-cover editorial-img"
                  />
                  <span className="absolute bottom-gutter-sm left-gutter-sm glass-dark rounded px-gutter-sm py-gutter-xs font-mono text-mono-sm text-light-on-primary uppercase">
                    {card.badge}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs pt-gutter-xs flex-1">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {card.title}
                    </h3>
                    <span className="font-mono text-mono-sm text-light-secondary">{card.number}</span>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                    {card.description}
                  </p>
                  <div className="pt-gutter-sm mt-auto flex items-center justify-between gap-gutter-sm border-t border-light-outline-variant">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveModel(card.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:text-light-secondary transition-colors"
                    >
                      <span>Cargar en visor 3D</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        view_in_ar
                      </span>
                    </button>
                    <Link
                      to={ROUTES.quote}
                      className="font-label text-label-md text-light-secondary hover:underline underline-offset-4"
                    >
                      Cotizar similar →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Band */}
      <section
        data-reveal
        id="topo-to-design"
        className="bg-light-primary text-light-on-primary py-section-md bg-[radial-gradient(circle_at_15%_20%,rgba(184,86,26,0.22),transparent_48%),radial-gradient(circle_at_85%_80%,rgba(210,236,232,0.12),transparent_52%)]"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-on-primary/20">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <span className="font-mono text-mono-sm text-light-secondary-container uppercase">
                Proceso de Diseño desde Sitio Real
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                Diseñamos la arquitectura a partir de lo que mide tu terreno
              </h2>
            </div>
            <Link
              to={ROUTES.quote}
              className="btn-cta-sheen shrink-0 whitespace-nowrap inline-flex items-center gap-gutter-sm rounded bg-light-secondary text-light-on-secondary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-tertiary transition-colors duration-state-change"
            >
              <span>Cotizar levantamiento + diseño</span>
            </Link>
          </div>

          <div className="glass-dark rounded-lg p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary-container">
                01 · LECTURA DEL SITIO
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                Curvas y poligonal exacta
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/85 text-pretty">
                El diseño inicia con linderos reales, elevaciones y elementos existentes para evitar
                sorpresas en obra.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary-container">
                02 · ADAPTACIÓN
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                Desplante inteligente
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/85 text-pretty">
                Aprovechamos pendientes naturales para terrazas, sótanos o plataformas con menor
                costo de terracerías.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary-container">
                03 · VOLUMETRÍA 3D
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                Opciones arquitectónicas
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/85 text-pretty">
                Exploramos variantes de distribución, asoleamiento y fachada directamente sobre el
                modelo del terreno.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs border-l-2 border-light-secondary-container pl-gutter-md">
              <span className="font-mono text-mono-sm text-light-secondary-container">
                04 · EJECUCIÓN
              </span>
              <h3 className="font-headline text-title-md text-light-on-primary">
                De la pantalla al trazo
              </h3>
              <p className="font-body text-body-sm text-light-on-primary/85 text-pretty">
                Las coordenadas del proyecto regresan al campo para trazar ejes y niveles con
                precisión milimétrica.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
