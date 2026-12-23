import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { chip } from './visorComun';

const VIEWS = [
  { label: 'Isométrica', yaw: 0.66, pitch: 0.55 },
  { label: 'Planta', yaw: 0, pitch: 1.5 },
  { label: 'Alzado', yaw: 0, pitch: 0.1 },
];

const plain = () => new THREE.MeshStandardMaterial({ color: '#e8edf4', flatShading: true, side: THREE.DoubleSide });

async function load(url: string, ext: string): Promise<THREE.Object3D> {
  if (ext === 'stl') return new THREE.Mesh(await new STLLoader().loadAsync(url), plain());
  if (ext === 'obj') {
    const object = await new OBJLoader().loadAsync(url);
    object.traverse((o) => {
      if (o instanceof THREE.Mesh) o.material = plain();
    });
    return object;
  }
  const draco = new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
  try {
    const gltf = await new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder).loadAsync(url);
    return gltf.scene;
  } finally {
    draco.dispose();
  }
}

function dispose(root: THREE.Object3D) {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    mesh.geometry?.dispose();
    [mesh.material].flat().forEach((m) => {
      if (!m) return;
      Object.values(m).forEach((v) => v instanceof THREE.Texture && v.dispose());
      m.dispose();
    });
  });
}

interface Stage {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  grid: THREE.GridHelper;
  stakes: THREE.Group;
  model: THREE.Group;
  distance: number;
  render: () => void;
}

export function ModeloReal({ url, ext, name }: { url: string; ext: string; name: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const [object, setObject] = useState<THREE.Object3D | null>(null);
  const [status, setStatus] = useState('Cargando modelo…');
  const [zUp, setZUp] = useState(ext === 'stl');
  const [size, setSize] = useState('');
  const [spinning, setSpinning] = useState(false);
  const [layers, setLayers] = useState({ Cuadrícula: true, Modelo: true, Vértices: true });

  // Escena: se crea una sola vez
  useEffect(() => {
    const host = hostRef.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setStatus('Este navegador no pudo iniciar WebGL.');
      return;
    }
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.domElement.style.cssText = 'width:100%;height:100%;touch-action:none';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
    const sun = new THREE.DirectionalLight('#ffffff', 1.8);
    sun.position.set(3, 6, 4);
    const grid = new THREE.GridHelper(6, 12, '#bed2eb', '#4a6a99');
    const stakes = new THREE.Group();
    const model = new THREE.Group();
    scene.add(new THREE.HemisphereLight('#ffffff', '#4a5a75', 1.6), sun, grid, stakes, model);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 2 - 1.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.1;
    const render = () => renderer.render(scene, camera);
    controls.addEventListener('change', render);
    controls.addEventListener('start', () => setSpinning(false));
    // La rueda desplaza la página, como en el visor original
    const wheel = (e: Event) => e.stopPropagation();
    host.addEventListener('wheel', wheel, { capture: true });

    const observer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      render();
    });
    observer.observe(host);
    stage.current = { scene, camera, controls, grid, stakes, model, distance: 10, render };

    return () => {
      observer.disconnect();
      host.removeEventListener('wheel', wheel, { capture: true });
      controls.dispose();
      dispose(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      stage.current = null;
    };
  }, []);

  // Descarga del archivo
  useEffect(() => {
    let cancelled = false;
    load(url, ext).then(
      (result) => {
        if (cancelled) return dispose(result);
        setObject(result);
        setStatus('');
      },
      () => !cancelled && setStatus('No se pudo abrir el archivo. Exporta un GLB, STL u OBJ e inténtalo de nuevo.')
    );
    return () => {
      cancelled = true;
    };
  }, [url, ext]);

  const goTo = (yaw: number, pitch: number, distance = stage.current?.distance ?? 10) => {
    const s = stage.current;
    if (!s) return;
    s.camera.position.setFromSphericalCoords(distance, Math.PI / 2 - pitch, yaw).add(s.controls.target);
    s.controls.update();
    s.render();
  };

  // Centra, apoya sobre la cuadrícula y escala cualquier modelo al mismo tamaño
  useEffect(() => {
    const s = stage.current;
    if (!s || !object) return;
    s.model.clear();
    s.model.scale.setScalar(1);
    s.model.position.set(0, 0, 0);
    s.model.rotation.set(zUp ? -Math.PI / 2 : 0, 0, 0);
    s.model.add(object);
    s.model.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(s.model);
    const dim = box.getSize(new THREE.Vector3());
    const largest = Math.max(dim.x, dim.y, dim.z);
    if (!(largest > 0)) {
      setStatus('El archivo no contiene geometría visible.');
      return;
    }
    const k = 4 / largest;
    const centre = box.getCenter(new THREE.Vector3());
    s.model.scale.setScalar(k);
    s.model.position.set(-centre.x * k, -box.min.y * k, -centre.z * k);
    const n = (v: number) => v.toLocaleString('es-MX', { maximumFractionDigits: 2 });
    setSize(`${n(dim.x)} × ${n(dim.z)} × ${n(dim.y)}`);

    dispose(s.stakes);
    s.stakes.clear();
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j]) => {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06), new THREE.MeshBasicMaterial({ color: '#d9b27c' }));
      dot.position.set((i * dim.x * k) / 2, 0, (j * dim.z * k) / 2);
      s.stakes.add(dot);
    });

    const radius = (dim.length() * k) / 2;
    s.distance = radius / Math.sin((35 * Math.PI) / 360) / Math.min(1, s.camera.aspect);
    s.controls.minDistance = s.distance / 1.8;
    s.controls.maxDistance = s.distance / 0.6;
    s.controls.target.set(0, (dim.y * k) / 2, 0);
    goTo(0.66, 0.55);
  }, [object, zUp]);

  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    s.grid.visible = layers.Cuadrícula;
    s.model.visible = layers.Modelo;
    s.stakes.visible = layers.Vértices;
    s.render();
  }, [layers, object]);

  useEffect(() => {
    const s = stage.current;
    if (!s || !spinning) return;
    let frame = 0;
    s.controls.autoRotate = true;
    const tick = () => {
      s.controls.update();
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(frame);
      s.controls.autoRotate = false;
    };
  }, [spinning]);

  const orbit = (dYaw: number, dPitch: number, factor = 1) => {
    const s = stage.current;
    if (!s) return;
    const { controls } = s;
    const pitch = Math.PI / 2 - controls.getPolarAngle() + dPitch;
    const distance = Math.min(controls.maxDistance, Math.max(controls.minDistance, controls.getDistance() * factor));
    goTo(controls.getAzimuthalAngle() + dYaw, Math.min(1.5, Math.max(0.1, pitch)), distance);
  };

  return (
    <>
      <div className="relative rounded-md border border-light-on-primary/20 overflow-hidden">
        <div
          ref={hostRef}
          tabIndex={0}
          role="img"
          aria-label={`Modelo 3D: ${name}. Usa las flechas para girar.`}
          className="w-full h-[60vh] min-h-[360px] max-h-[680px] cursor-grab active:cursor-grabbing focus-visible:outline focus-visible:outline-2"
          onKeyDown={(e) => {
            const moves: Record<string, [number, number]> = {
              ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.1], ArrowDown: [0, 0.1],
            };
            if (!moves[e.key]) return;
            e.preventDefault();
            orbit(...moves[e.key]);
          }}
        />
        {status && (
          <p role="status" className="absolute inset-0 grid place-items-center p-gutter-lg text-center font-body text-body-sm pointer-events-none">
            {status}
          </p>
        )}
        <div className="absolute top-gutter-md right-gutter-md flex flex-col gap-gutter-xs">
          <button type="button" aria-label="Acercar" onClick={() => orbit(0, 0, 0.85)} className={chip(false)}>+</button>
          <button type="button" aria-label="Alejar" onClick={() => orbit(0, 0, 1.18)} className={chip(false)}>−</button>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-gutter-md">
        <div className="flex flex-wrap gap-gutter-xs">
          {VIEWS.map((v) => (
            <button key={v.label} type="button" className={chip(false)} onClick={() => { setSpinning(false); goTo(v.yaw, v.pitch); }}>
              {v.label}
            </button>
          ))}
          <button type="button" aria-pressed={spinning} onClick={() => setSpinning((on) => !on)} className={chip(spinning)}>
            Girar solo
          </button>
          <button type="button" aria-pressed={zUp} onClick={() => setZUp((on) => !on)} className={chip(zUp)}>
            Eje Z arriba
          </button>
        </div>
        <div className="flex flex-wrap gap-gutter-xs">
          {(Object.keys(layers) as (keyof typeof layers)[]).map((id) => (
            <button key={id} type="button" aria-pressed={layers[id]} className={chip(layers[id])} onClick={() => setLayers((prev) => ({ ...prev, [id]: !prev[id] }))}>
              {id}
            </button>
          ))}
        </div>
      </div>
      {size && (
        <p className="font-mono text-mono-sm text-light-on-primary/70">
          {name}: {size} (ancho × fondo × alto, en unidades del archivo)
        </p>
      )}
    </>
  );
}