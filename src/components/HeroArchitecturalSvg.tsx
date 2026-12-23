import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Fondo interactivo 3D para el Hero de HomePage.
 * Reemplaza el SVG estático por la maqueta arquitectónica blanca de Casa Ladera
 * con dibujo progresivo en 4 fases (curvas de nivel, aristas, volúmenes y detalles),
 * encuadre desplazado a la derecha en escritorio para proteger la legibilidad del texto
 * y limpieza completa de recursos WebGL al desmontar.
 */
export function HeroArchitecturalBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Detecta el color de fondo real de la sección (bg-light-surface) para fundir la malla de oclusión
    const parentBg = container.parentElement
      ? window.getComputedStyle(container.parentElement).backgroundColor
      : '';
    const cBg = new THREE.Color('#ffffff');
    if (parentBg && parentBg !== 'rgba(0, 0, 0, 0)' && parentBg !== 'transparent') {
      try {
        cBg.setStyle(parentBg);
      } catch {
        cBg.set('#ffffff');
      }
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      // Fallback silencioso si WebGL no está disponible en el dispositivo
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.localClippingEnabled = true;
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = cBg.clone();

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 120);

    /* ============================================================================
     * 1. TERRENO NATURAL CONTINUO (Sin excavación: la casa se adapta a la pendiente)
     * ============================================================================ */
    function altura(x: number, z: number): number {
      let h = 5.4 * Math.exp(-(((x + 4.8) * (x + 4.8)) / 56 + ((z + 2.6) * (z + 2.6)) / 36));
      h += 1.45 * Math.exp(-(((x + 8.5) * (x + 8.5)) + ((z - 2.2) * (z - 2.2))) / 24);
      h += 1.15 * Math.exp(-(((x - 5.2) * (x - 5.2)) + ((z + 6.2) * (z + 6.2))) / 22);
      h += 0.08 * Math.sin(x * 0.75 + z * 0.45) * Math.cos(z * 0.65 - 0.5);

      const corteFrontal = 1 / (1 + Math.exp(-(z - 1.75) / 0.55));
      const zonaCasa = Math.exp(-((x - 0.2) * (x - 0.2)) / 26);
      h *= 1 - 0.26 * corteFrontal * (0.45 + 0.55 * zonaCasa);

      const descenso = 1 / (1 + Math.exp(-(x * 0.28 + z * 0.22 - 2.4)));
      h *= 1 - 0.26 * descenso;
      return Math.max(0.05, h);
    }

    function maxAlturaHuella(x0: number, x1: number, z0: number, z1: number): number {
      let maxH = -Infinity;
      const pasos = 10;
      for (let ix = 0; ix <= pasos; ix++) {
        const x = x0 + (x1 - x0) * (ix / pasos);
        for (let iz = 0; iz <= pasos; iz++) {
          const z = z0 + (z1 - z0) * (iz / pasos);
          const h = altura(x, z);
          if (h > maxH) maxH = h;
        }
      }
      return maxH;
    }

    function minAlturaHuella(x0: number, x1: number, z0: number, z1: number): number {
      let minH = Infinity;
      const pasos = 10;
      for (let ix = 0; ix <= pasos; ix++) {
        const x = x0 + (x1 - x0) * (ix / pasos);
        for (let iz = 0; iz <= pasos; iz++) {
          const z = z0 + (z1 - z0) * (iz / pasos);
          const h = altura(x, z);
          if (h < minH) minH = h;
        }
      }
      return minH;
    }

    // Muestreo de alturas para Marching Squares
    const N = 144;
    const TAM = 26;
    const S = TAM / N;
    const M = TAM / 2;
    let maxV = 0;
    const vals = new Float32Array((N + 1) * (N + 1));

    for (let i = 0; i <= N; i++) {
      for (let j = 0; j <= N; j++) {
        const vv = altura(-M + j * S, -M + i * S);
        vals[i * (N + 1) + j] = vv;
        if (vv > maxV) maxV = vv;
      }
    }

    // Malla de oclusión del color del fondo
    const tg = new THREE.PlaneGeometry(TAM, TAM, N, N);
    tg.rotateX(-Math.PI / 2);
    const tp = tg.attributes.position;
    for (let v = 0; v < tp.count; v++) {
      tp.setY(v, altura(tp.getX(v), tp.getZ(v)));
    }
    tg.computeVertexNormals();
    const terreno = new THREE.Mesh(
      tg,
      new THREE.MeshBasicMaterial({
        color: cBg,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      })
    );
    scene.add(terreno);

    /* ============================================================================
     * 2. CURVAS DE NIVEL CONTINUAS (Marching Squares)
     * ============================================================================ */
    const TABLA: number[][][] = [
      [], [[3, 0]], [[0, 1]], [[3, 1]], [[1, 2]], [[3, 0], [1, 2]], [[0, 2]], [[3, 2]],
      [[3, 2]], [[0, 2]], [[0, 1], [2, 3]], [[1, 2]], [[3, 1]], [[0, 1]], [[3, 0]], [],
    ];

    interface SegNivel {
      p: [number, number];
      q: [number, number];
      ang: number;
    }

    function segmentos(nivel: number): SegNivel[] {
      const out: SegNivel[] = [];
      for (let ii = 0; ii < N; ii++) {
        for (let jj = 0; jj < N; jj++) {
          const a = vals[ii * (N + 1) + jj];
          const b = vals[ii * (N + 1) + jj + 1];
          const d = vals[(ii + 1) * (N + 1) + jj];
          const c = vals[(ii + 1) * (N + 1) + jj + 1];
          const idx = (a > nivel ? 1 : 0) | (b > nivel ? 2 : 0) | (c > nivel ? 4 : 0) | (d > nivel ? 8 : 0);
          const casos = TABLA[idx];
          if (!casos.length) continue;

          const x0 = -M + jj * S;
          const z0 = -M + ii * S;
          const x1 = x0 + S;
          const z1 = z0 + S;

          const pt = (e: number): [number, number] => {
            if (e === 0) return [x0 + ((nivel - a) / (b - a)) * S, z0];
            if (e === 1) return [x1, z0 + ((nivel - b) / (c - b)) * S];
            if (e === 2) return [x0 + ((nivel - d) / (c - d)) * S, z1];
            return [x0, z0 + ((nivel - a) / (d - a)) * S];
          };

          for (let s = 0; s < casos.length; s++) {
            const p = pt(casos[s][0]);
            const q = pt(casos[s][1]);
            const mx = (p[0] + q[0]) * 0.5;
            const mz = (p[1] + q[1]) * 0.5;
            out.push({ p, q, ang: Math.atan2(mz + 2.6, mx + 4.8) });
          }
        }
      }
      out.sort((m, n) => m.ang - n.ang);
      return out;
    }

    interface NivelAnim {
      geo: THREE.BufferGeometry;
      n: number;
      delay: number;
      dur: number;
    }

    const niveles: NivelAnim[] = [];
    let cantidad = 0;
    const cMaestra = new THREE.Color(0x4a4a4a);
    const cSecundaria = new THREE.Color(0xc4c4c4);

    for (let nv = 0.25; nv < maxV - 0.12; nv += 0.2) {
      const segs = segmentos(nv);
      if (!segs.length) continue;

      const pos = new Float32Array(segs.length * 6);
      const col = new Float32Array(segs.length * 6);
      const maestra = cantidad % 4 === 0;
      const baseCol = maestra ? cMaestra : cSecundaria;

      for (let k = 0; k < segs.length; k++) {
        const pts: [number, number][] = [segs[k].p, segs[k].q];
        for (let e = 0; e < 2; e++) {
          const o = k * 6 + e * 3;
          const r = Math.hypot(pts[e][0] + 0.6, pts[e][1] + 0.4);
          const f = 1 - Math.min(Math.max((r - 7.8) / 4.8, 0), 1);
          pos[o] = pts[e][0];
          pos[o + 1] = nv + 0.032;
          pos[o + 2] = pts[e][1];
          col[o] = cBg.r + (baseCol.r - cBg.r) * f;
          col[o + 1] = cBg.g + (baseCol.g - cBg.g) * f;
          col[o + 2] = cBg.b + (baseCol.b - cBg.b) * f;
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      geo.setDrawRange(0, 0);
      scene.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ vertexColors: true })));

      niveles.push({ geo, n: segs.length, delay: 0, dur: 1.5 });
      cantidad++;
    }

    for (let ni = 0; ni < niveles.length; ni++) {
      const frac = niveles.length > 1 ? ni / (niveles.length - 1) : 0;
      niveles[ni].delay = 0.2 + frac * 2.1;
    }

    /* ============================================================================
     * 3. ARQUITECTURA ADAPTADA AL TERRENO NATURAL (Estilo dibujo técnico sin sombras 3D)
     * ============================================================================ */
    const yUpper = maxAlturaHuella(-3.65, -1.55, -2.55, -0.70) + 0.08;
    const yPostCent = maxAlturaHuella(-1.60, 0.35, -2.60, -0.90) + 0.08;
    const yMain = maxAlturaHuella(-2.55, 0.55, -1.05, 1.38) + 0.08;
    const yRight = maxAlturaHuella(0.45, 2.72, -2.12, 0.18) + 0.08;
    let yPoolDeck = maxAlturaHuella(-0.35, 3.92, 0.15, 2.52) + 0.08;
    let yLower = maxAlturaHuella(0.45, 2.45, 2.52, 3.62) + 0.08;

    yPoolDeck = Math.min(yPoolDeck, yMain - 0.25);
    yPoolDeck = Math.max(yPoolDeck, maxAlturaHuella(-0.35, 3.92, 0.15, 2.52) + 0.08);
    yLower = Math.max(yLower, maxAlturaHuella(-1.26, 3.62, 2.15, 3.62) + 0.08);

    const yBaseCim = minAlturaHuella(-3.7, 4.0, -2.7, 3.7) - 1.5;
    const Y_BAJO = yBaseCim;
    const Y_ALTO = Math.max(yUpper + 2.05, yRight + 2.65);

    const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), Y_BAJO - 0.05);
    const casa = new THREE.Group();
    scene.add(casa);

    const BLANCO = 0xffffff;
    const ESTUCO = 0xffffff;
    const PIEDRA = 0xffffff;
    const MARCO = 0xffffff;

    // Tinta arquitectónica principal y trazo fino secundario
    const matLinea = new THREE.LineBasicMaterial({ color: 0x1a1a1a });
    const matLineaSuave = new THREE.LineBasicMaterial({ color: 0x9a9a9a });

    // Velos planos mínimos (sin brillo ni sombreado 3D) para lectura de dibujo
    const matInterior = new THREE.MeshBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const matInteriorCalido = new THREE.MeshBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const matCristal = new THREE.MeshBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const matBarandal = new THREE.MeshBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const matAgua = new THREE.MeshBasicMaterial({
      color: 0x1a1a1a,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });

    interface Seg3D {
      ax: number; ay: number; az: number;
      bx: number; by: number; bz: number;
      yMid: number; xMid: number;
    }

    const segmentosCasa: Seg3D[] = [];
    const segmentosSuaves: Seg3D[] = [];

    function agregarAristasCaja(
      x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, suave: boolean
    ) {
      const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
      const edges = new THREE.EdgesGeometry(geo);
      const posAttr = edges.attributes.position;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      const cz = (z0 + z1) / 2;
      const destino = suave ? segmentosSuaves : segmentosCasa;

      for (let s = 0; s < posAttr.count; s += 2) {
        const ax = posAttr.getX(s) + cx;
        const ay = posAttr.getY(s) + cy;
        const az = posAttr.getZ(s) + cz;
        const bx = posAttr.getX(s + 1) + cx;
        const by = posAttr.getY(s + 1) + cy;
        const bz = posAttr.getZ(s + 1) + cz;
        destino.push({ ax, ay, az, bx, by, bz, yMid: (ay + by) * 0.5, xMid: (ax + bx) * 0.5 });
      }
      geo.dispose();
      edges.dispose();
    }

    function agregarSegmento(
      ax: number, ay: number, az: number, bx: number, by: number, bz: number, suave: boolean
    ) {
      const destino = suave ? segmentosSuaves : segmentosCasa;
      destino.push({ ax, ay, az, bx, by, bz, yMid: (ay + by) * 0.5, xMid: (ax + bx) * 0.5 });
    }

    // Material plano del color del papel: oculta líneas traseras sin generar sombreado ni textura 3D
    const matOclusion = new THREE.MeshBasicMaterial({
      color: cBg,
      clippingPlanes: [clip],
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });

    function bloque(
      x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, _color: number, suaveArista: boolean
    ) {
      const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
      const mesh = new THREE.Mesh(geo, matOclusion);
      mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      casa.add(mesh);
      agregarAristasCaja(x0, x1, y0, y1, z0, z1, suaveArista);
      return mesh;
    }

    function cubiertaConPretil(
      x0: number, x1: number, y: number, z0: number, z1: number, voladizo = 0.08, altoPretil = 0.12
    ) {
      const v = voladizo;
      const p = altoPretil;
      bloque(x0 - v, x1 + v, y - 0.08, y, z0 - v, z1 + v, BLANCO, false);
      const t = 0.07;
      bloque(x0 - v, x1 + v, y, y + p, z1 + v - t, z1 + v, BLANCO, true);
      bloque(x0 - v, x1 + v, y, y + p, z0 - v, z0 - v + t, BLANCO, true);
      bloque(x0 - v, x0 - v + t, y, y + p, z0 - v + t, z1 + v - t, BLANCO, true);
      bloque(x1 + v - t, x1 + v, y, y + p, z0 - v + t, z1 + v - t, BLANCO, true);
    }

    function ventanalFrontal(
      x0: number, x1: number, y0: number, y1: number, zCara: number,
      paneles: number, iluminado: boolean, conAntepecho: boolean
    ) {
      const prof = 0.14;
      const w = x1 - x0;
      const h = y1 - y0;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;

      const fondo = new THREE.Mesh(
        new THREE.PlaneGeometry(w - 0.04, h - 0.04),
        iluminado ? matInteriorCalido : matInterior
      );
      fondo.position.set(cx, cy, zCara - prof + 0.01);
      casa.add(fondo);

      const vidrio = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.03, h - 0.03), matCristal);
      vidrio.position.set(cx, cy, zCara - 0.03);
      casa.add(vidrio);

      bloque(x0 - 0.03, x1 + 0.03, y1, y1 + 0.05, zCara - prof, zCara + 0.02, BLANCO, true);
      bloque(x0 - 0.04, x0, y0, y1, zCara - prof, zCara + 0.01, MARCO, true);
      bloque(x1, x1 + 0.04, y0, y1, zCara - prof, zCara + 0.01, MARCO, true);

      if (conAntepecho) {
        bloque(x0 - 0.04, x1 + 0.04, y0 - 0.05, y0, zCara - prof, zCara + 0.04, BLANCO, false);
      } else {
        bloque(x0, x1, y0, y0 + 0.03, zCara - 0.06, zCara + 0.01, MARCO, true);
      }

      agregarSegmento(x0, y0, zCara + 0.005, x1, y0, zCara + 0.005, false);
      agregarSegmento(x0, y1, zCara + 0.005, x1, y1, zCara + 0.005, false);
      agregarSegmento(x0, y0, zCara + 0.005, x0, y1, zCara + 0.005, false);
      agregarSegmento(x1, y0, zCara + 0.005, x1, y1, zCara + 0.005, false);
      agregarSegmento(x0, y1 - 0.04, zCara - 0.01, x1, y1 - 0.04, zCara - 0.01, true);

      for (let p = 1; p < paneles; p++) {
        const px = x0 + (p / paneles) * w;
        bloque(px - 0.018, px + 0.018, y0, y1, zCara - 0.05, zCara, MARCO, true);
        agregarSegmento(px, y0, zCara + 0.004, px, y1, zCara + 0.004, false);
      }

      // Trazos diagonales sutiles de dibujo técnico para indicar cristal
      const diagW = Math.min(w * 0.22, 0.24);
      const diagH = Math.min(h * 0.28, 0.26);
      agregarSegmento(x0 + 0.08, y1 - 0.08, zCara + 0.006, x0 + 0.08 + diagW, y1 - 0.08 - diagH, zCara + 0.006, true);
      if (paneles >= 2) {
        agregarSegmento(x0 + 0.16, y1 - 0.08, zCara + 0.006, x0 + 0.16 + diagW * 0.7, y1 - 0.08 - diagH * 0.7, zCara + 0.006, true);
      }
    }

    function ventanalLateral(
      xCara: number, y0: number, y1: number, z0: number, z1: number,
      paneles: number, iluminado: boolean, signo = 1
    ) {
      const w = z1 - z0;
      const h = y1 - y0;
      const cy = (y0 + y1) / 2;
      const cz = (z0 + z1) / 2;

      const fondo = new THREE.Mesh(
        new THREE.PlaneGeometry(w - 0.04, h - 0.04),
        iluminado ? matInteriorCalido : matInterior
      );
      fondo.rotation.y = (signo * Math.PI) / 2;
      fondo.position.set(xCara - signo * 0.1, cy, cz);
      casa.add(fondo);

      const vidrio = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.03, h - 0.03), matCristal);
      vidrio.rotation.y = (signo * Math.PI) / 2;
      vidrio.position.set(xCara - signo * 0.025, cy, cz);
      casa.add(vidrio);

      agregarSegmento(xCara + signo * 0.005, y0, z0, xCara + signo * 0.005, y0, z1, false);
      agregarSegmento(xCara + signo * 0.005, y1, z0, xCara + signo * 0.005, y1, z1, false);
      agregarSegmento(xCara + signo * 0.005, y0, z0, xCara + signo * 0.005, y1, z0, false);
      agregarSegmento(xCara + signo * 0.005, y0, z1, xCara + signo * 0.005, y1, z1, false);

      for (let p = 1; p < paneles; p++) {
        const pz = z0 + (p / paneles) * w;
        agregarSegmento(xCara + signo * 0.005, y0, pz, xCara + signo * 0.005, y1, pz, false);
      }
    }

    function barandalVidrio(x0: number, x1: number, y: number, z: number) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 0.44), matBarandal);
      panel.position.set((x0 + x1) / 2, y + 0.22, z);
      casa.add(panel);
      bloque(x0, x1, y + 0.43, y + 0.46, z - 0.018, z + 0.018, BLANCO, false);
      agregarSegmento(x0, y, z, x0, y + 0.45, z, false);
      agregarSegmento(x1, y, z, x1, y + 0.45, z, false);
      agregarSegmento((x0 + x1) / 2, y, z, (x0 + x1) / 2, y + 0.45, z, true);
    }

    function despiecePavimento(x0: number, x1: number, y: number, z0: number, z1: number, paso = 0.48) {
      for (let x = x0 + paso; x < x1 - 0.05; x += paso) {
        agregarSegmento(x, y + 0.004, z0 + 0.02, x, y + 0.004, z1 - 0.02, true);
      }
      for (let z = z0 + paso; z < z1 - 0.05; z += paso) {
        agregarSegmento(x0 + 0.02, y + 0.004, z, x1 - 0.02, y + 0.004, z, true);
      }
    }

    function pergola(
      x0: number, x1: number, yBase: number, yTecho: number, z0: number, z1: number, numListones = 12
    ) {
      bloque(x0, x1, yTecho, yTecho + 0.09, z1 - 0.09, z1, BLANCO, false);
      bloque(x0, x0 + 0.09, yTecho, yTecho + 0.09, z0, z1, BLANCO, false);
      bloque(x1 - 0.09, x1, yTecho, yTecho + 0.09, z0, z1, BLANCO, false);
      bloque(x0 + 0.02, x0 + 0.1, yBase, yTecho, z1 - 0.1, z1 - 0.02, BLANCO, false);
      bloque(x1 - 0.1, x1 - 0.02, yBase, yTecho, z1 - 0.1, z1 - 0.02, BLANCO, false);
      if (x1 - x0 > 2.1) {
        const xm = (x0 + x1) / 2;
        bloque(xm - 0.04, xm + 0.04, yBase, yTecho, z1 - 0.1, z1 - 0.02, BLANCO, false);
      }
      for (let li = 1; li < numListones; li++) {
        const lx = x0 + (li / numListones) * (x1 - x0);
        bloque(lx - 0.015, lx + 0.015, yTecho + 0.02, yTecho + 0.08, z0, z1 - 0.04, BLANCO, true);
      }
    }

    // 1. Ala superior posterior izquierda
    bloque(-3.65, -1.55, yBaseCim, yUpper + 0.88, -2.55, -0.7, PIEDRA, false);
    bloque(-3.45, -1.75, yUpper + 0.88, yUpper + 1.82, -2.35, -0.92, ESTUCO, false);
    cubiertaConPretil(-3.45, -1.75, yUpper + 1.82, -2.35, -0.92, 0.07, 0.1);
    ventanalFrontal(-2.65, -1.78, yUpper + 0.96, yUpper + 1.72, -0.92, 2, true, false);
    ventanalLateral(-1.75, yUpper + 0.96, yUpper + 1.72, -1.72, -0.95, 2, true, 1);
    ventanalFrontal(-3.28, -2.85, yUpper + 1.02, yUpper + 1.72, -0.92, 1, false, true);
    for (let cx = -3.4; cx <= -2.72; cx += 0.09) {
      agregarSegmento(cx, yUpper + 0.06, -0.69, cx, yUpper + 0.84, -0.69, true);
    }

    // Cuerpo posterior central
    bloque(-1.6, 0.35, yBaseCim, yPostCent + 1.48, -2.6, -0.9, PIEDRA, false);
    cubiertaConPretil(-1.6, 0.35, yPostCent + 1.48, -2.6, -0.9, 0.06, 0.1);
    ventanalFrontal(-1.15, -0.15, yPostCent + 0.62, yPostCent + 1.34, -0.9, 2, true, true);

    // 2. Pabellón central blanco + pérgolas
    bloque(-2.55, 0.55, yBaseCim, yMain, -1.05, 1.38, PIEDRA, false);
    bloque(-2.45, 0.48, yMain, yMain + 1.28, -0.98, 0.45, BLANCO, false);
    cubiertaConPretil(-2.45, 0.48, yMain + 1.28, -0.98, 0.45, 0.1, 0.11);
    ventanalFrontal(-2.22, 0.28, yMain + 0.02, yMain + 1.16, 0.45, 4, true, false);
    ventanalLateral(-2.45, yMain + 0.04, yMain + 1.14, -0.65, 0.25, 2, true, -1);
    pergola(-1.55, 1.38, yMain, yMain + 1.18, 0.45, 1.36, 18);
    pergola(-3.48, -2.45, yMain, yMain + 1.18, -0.78, 0.65, 9);
    despiecePavimento(-2.45, 0.5, yMain, 0.48, 1.36, 0.45);

    // 3. Bloque derecho de dos plantas + balcón de vidrio
    bloque(0.45, 2.72, yBaseCim, yRight + 2.38, -2.12, 0.18, PIEDRA, false);
    cubiertaConPretil(0.45, 2.72, yRight + 2.38, -2.12, 0.18, 0.09, 0.12);
    ventanalFrontal(0.68, 2.48, yRight + 0.02, yRight + 1.06, 0.18, 3, true, false);
    bloque(0.45, 2.72, yRight + 1.12, yRight + 1.2, 0.18, 0.72, BLANCO, false);
    barandalVidrio(0.5, 2.67, yRight + 1.2, 0.68);
    ventanalFrontal(0.68, 1.56, yRight + 1.24, yRight + 2.18, 0.18, 2, true, false);
    ventanalFrontal(1.74, 2.48, yRight + 1.24, yRight + 2.18, 0.18, 2, false, true);
    ventanalLateral(2.72, yRight + 1.28, yRight + 2.16, -1.45, -0.25, 2, true, 1);

    // 4. Basamento frontal, terraza y piscina infinita
    bloque(-0.32, 3.92, yBaseCim, yPoolDeck, 0.85, 2.52, PIEDRA, false);
    bloque(-0.28, 3.88, yPoolDeck, yPoolDeck + 0.1, 1.14, 1.26, BLANCO, false);
    bloque(-0.28, 3.88, yPoolDeck, yPoolDeck + 0.06, 2.4, 2.52, BLANCO, false);
    bloque(-0.28, -0.14, yPoolDeck, yPoolDeck + 0.1, 1.26, 2.4, BLANCO, false);
    bloque(3.74, 3.88, yPoolDeck, yPoolDeck + 0.1, 1.26, 2.4, BLANCO, false);
    bloque(-0.14, 0.18, yPoolDeck - 0.04, yPoolDeck + 0.05, 1.26, 1.78, ESTUCO, true);
    bloque(0.18, 0.44, yPoolDeck - 0.08, yPoolDeck + 0.02, 1.26, 1.78, ESTUCO, true);

    const geoAgua = new THREE.PlaneGeometry(3.88, 1.14);
    geoAgua.rotateX(-Math.PI / 2);
    const meshAgua = new THREE.Mesh(geoAgua, matAgua);
    meshAgua.position.set(1.8, yPoolDeck + 0.075, 1.83);
    casa.add(meshAgua);
    agregarSegmento(-0.14, yPoolDeck + 0.08, 1.26, 3.74, yPoolDeck + 0.08, 1.26, true);
    agregarSegmento(-0.14, yPoolDeck + 0.08, 2.4, 3.74, yPoolDeck + 0.08, 2.4, true);
    // Líneas finas de espejo de agua en estilo boceto
    agregarSegmento(0.55, yPoolDeck + 0.082, 1.62, 2.1, yPoolDeck + 0.082, 1.62, true);
    agregarSegmento(1.45, yPoolDeck + 0.082, 1.92, 3.15, yPoolDeck + 0.082, 1.92, true);
    agregarSegmento(2.2, yPoolDeck + 0.082, 2.16, 3.35, yPoolDeck + 0.082, 2.16, true);

    bloque(-0.35, 3.82, yBaseCim, yPoolDeck + 0.02, 0.15, 1.14, ESTUCO, true);
    despiecePavimento(-0.32, 3.78, yPoolDeck + 0.02, 0.18, 1.12, 0.52);

    if (yPoolDeck - yLower > 0.72) {
      ventanalFrontal(1.12, 1.82, yLower + 0.02, yPoolDeck - 0.14, 2.52, 2, true, false);
    }

    // 5. Muros de contención, patio inferior y escalinata dinámica
    const yTerIzq1 = Math.max(yMain - 0.04, maxAlturaHuella(-3.52, -1.25, 0.55, 1.48) + 0.08);
    const yTerIzq2 = maxAlturaHuella(-3.28, -1.52, 1.48, 2.1) + 0.12;
    bloque(-3.52, -1.25, yBaseCim, yTerIzq1, 0.55, 1.48, PIEDRA, false);
    bloque(-3.28, -1.52, yBaseCim, yTerIzq2, 1.48, 2.1, PIEDRA, false);
    bloque(2.05, 3.62, yBaseCim, yLower + 0.52, 2.52, 3.16, PIEDRA, false);
    bloque(0.45, 2.45, yBaseCim, yLower, 2.52, 3.62, ESTUCO, false);
    despiecePavimento(0.48, 2.42, yLower, 2.55, 3.58, 0.48);

    const desnivelEsc = Math.max(0.2, yPoolDeck + 0.02 - yLower);
    const numPel = Math.max(4, Math.min(8, Math.round(desnivelEsc / 0.18)));
    const pasoY = desnivelEsc / numPel;
    const pasoZ = 1.02 / numPel;
    bloque(-1.26, -1.16, yBaseCim, yPoolDeck + 0.06, 1.12, 2.16, BLANCO, false);
    bloque(-0.4, -0.3, yBaseCim, yPoolDeck + 0.06, 1.12, 2.16, BLANCO, false);
    for (let st = 0; st < numPel; st++) {
      const py = yLower + (st + 1) * pasoY;
      const pz = 2.14 - st * pasoZ;
      bloque(-1.16, -0.4, yBaseCim, py, pz - pasoZ, pz, BLANCO, true);
    }

    function crearLineasOrdenadas(lista: Seg3D[], material: THREE.LineBasicMaterial) {
      lista.sort((u, v) => {
        if (Math.abs(u.yMid - v.yMid) > 0.08) return u.yMid - v.yMid;
        return u.xMid - v.xMid;
      });
      const arr = new Float32Array(lista.length * 6);
      for (let idx = 0; idx < lista.length; idx++) {
        const o = idx * 6;
        arr[o] = lista[idx].ax;
        arr[o + 1] = lista[idx].ay;
        arr[o + 2] = lista[idx].az;
        arr[o + 3] = lista[idx].bx;
        arr[o + 4] = lista[idx].by;
        arr[o + 5] = lista[idx].bz;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      g.setDrawRange(0, 0);
      casa.add(new THREE.LineSegments(g, material));
      return { geo: g, total: lista.length };
    }

    const lineasPrincipales = crearLineasOrdenadas(segmentosCasa, matLinea);
    const lineasSecundarias = crearLineasOrdenadas(segmentosSuaves, matLineaSuave);

    /* ============================================================================
     * 5. ENCUADRE RESPONSIVO, PARALLAX SUAVE Y BUCLE DE ANIMACIÓN EN 4 FASES
     * ============================================================================ */
    const puntero = { x: 0, y: 0, sx: 0, sy: 0 };
    const handlePointerMove = (ev: PointerEvent) => {
      puntero.x = ev.clientX / window.innerWidth - 0.5;
      puntero.y = ev.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const suave = (t: number) => {
      const c = Math.min(Math.max(t, 0), 1);
      return c * c * (3 - 2 * c);
    };
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const objetivo = new THREE.Vector3(0.35, yMain + 0.3, 0.35);
    const inicio = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      const t = reducido ? 20 : (now - inicio) / 1000;

      // Fase 1 (0.2s – 3.8s): Curvas de nivel
      for (let i = 0; i < niveles.length; i++) {
        const nl = niveles[i];
        const p = suave((t - nl.delay) / nl.dur);
        nl.geo.setDrawRange(0, Math.floor(p * nl.n) * 2);
      }

      // Fase 2 (2.8s – 6.2s): Aristas arquitectónicas de abajo hacia arriba
      const pLineas = suave((t - 2.8) / 3.4);
      lineasPrincipales.geo.setDrawRange(0, Math.floor(pLineas * lineasPrincipales.total) * 2);
      const pSuaves = suave((t - 3.2) / 3.0);
      lineasSecundarias.geo.setDrawRange(0, Math.floor(pSuaves * lineasSecundarias.total) * 2);

      // Fase 3 (4.0s – 7.6s): Ascenso de máscaras de papel para ocultar líneas traseras
      const pSolido = suave((t - 4.0) / 3.6);
      clip.constant = lerp(Y_BAJO - 0.05, Y_ALTO + 0.1, pSolido);

      // Fase 4 (6.8s – 8.4s): Velos planos muy sutiles en cristales y agua
      const pDetalles = suave((t - 6.8) / 1.6);
      matInterior.opacity = 0.06 * pDetalles;
      matInteriorCalido.opacity = 0.045 * pDetalles;
      matCristal.opacity = 0.04 * pDetalles;
      matBarandal.opacity = 0.05 * pDetalles;
      matAgua.opacity = 0.055 * pDetalles;

      // Cámara editorial con barrido inicial y parallax sutil
      puntero.sx += (puntero.x - puntero.sx) * 0.04;
      puntero.sy += (puntero.y - puntero.sy) * 0.04;

      const intro = suave(t / 8.0);
      const baseAz = (reducido ? 0.52 : 0.52 + Math.sin(t * 0.1) * 0.18) + puntero.sx * 0.22;
      const baseEl = Math.min(Math.max(lerp(1.08, 0.35, intro) - puntero.sy * 0.08, 0.18), 1.3);
      const rad = lerp(22.0, 14.4, intro);

      camera.position.set(
        objetivo.x + rad * Math.cos(baseEl) * Math.sin(baseAz),
        objetivo.y + rad * Math.sin(baseEl),
        objetivo.z + rad * Math.cos(baseEl) * Math.cos(baseAz)
      );
      camera.lookAt(objetivo);

      renderer.render(scene, camera);
      if (!reducido) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const resize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;

      // Desplaza el dibujo hacia la derecha para dejar libre el área de texto del hero
      const offsetX = w >= 1024 ? -w * 0.25 : w >= 640 ? -w * 0.18 : 0;
      if (offsetX !== 0) {
        camera.setViewOffset(w, h, offsetX, 0, w, h);
      } else {
        camera.clearViewOffset();
      }
      camera.updateProjectionMatrix();

      if (reducido) renderFrame(inicio + 100000);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}

/**
 * Se mantiene vacía para conservar compatibilidad con el import de HomePage.tsx.
 */
export function HeroForegroundContours() {
  return null;
}

/**
 * Vista limpia con únicamente el terreno y la casa en 3D.
 */
export default function App() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-white">
      <HeroArchitecturalBackground />
    </div>
  );
}