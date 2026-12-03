'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export interface HeroMotionFrame {
  revealProgress: number;
  scrollPx: number;
}

interface NvMountainSceneProps {
  backContainerRef: React.RefObject<HTMLDivElement | null>;
  frontContainerRef: React.RefObject<HTMLDivElement | null>;
  onReady?: () => void;
  onRevealComplete?: () => void;
  onMotionFrame?: (frame: HeroMotionFrame) => void;
}

function createSeededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Curva ease-out con velocidad inicial activa: la montaña ya baja en movimiento desde el primer frame */
function easeOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

interface RidgeDef {
  ax: number;
  az: number;
  ah: number;
  bx: number;
  bz: number;
  bh: number;
  slopeX: number;
  slopeZ: number;
}

function evalRidge(x: number, z: number, r: RidgeDef): number {
  const dx = r.bx - r.ax;
  const dz = r.bz - r.az;
  const lenSq = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - r.ax) * dx + (z - r.az) * dz) / lenSq));
  const px = r.ax + dx * t;
  const pz = r.az + dz * t;
  const spineH = r.ah + (r.bh - r.ah) * t;

  const ex = (x - px) * r.slopeX;
  const ez = (z - pz) * r.slopeZ;
  return Math.max(0, spineH - Math.sqrt(ex * ex + ez * ez));
}

/** Cordillera low-poly "Nv" cohesionada a todo el ancho de la pantalla */
const FRONT_RIDGES: RidgeDef[] = [
  // Silueta principal "Nv" cohesionada
  { ax: -13.2, az: 2.1, ah: 0.35, bx: -5.1, bz: -0.35, bh: 6.75, slopeX: 1.04, slopeZ: 1.38 },
  { ax: -5.1, az: -0.35, ah: 6.75, bx: -1.1, bz: 0.55, bh: 2.05, slopeX: 1.15, slopeZ: 1.45 },
  { ax: -1.1, az: 0.55, ah: 2.05, bx: 1.65, bz: -0.2, bh: 4.55, slopeX: 1.15, slopeZ: 1.45 },
  { ax: 1.65, az: -0.2, ah: 4.55, bx: 4.05, bz: 0.65, bh: 1.75, slopeX: 1.18, slopeZ: 1.48 },
  { ax: 4.05, az: 0.65, ah: 1.75, bx: 8.35, bz: -0.85, bh: 7.65, slopeX: 1.05, slopeZ: 1.38 },
  { ax: 8.35, az: -0.85, ah: 7.65, bx: 15.8, bz: 1.5, bh: 1.4, slopeX: 0.95, slopeZ: 1.3 },

  // Contrafuertes frontales esculpidos para volumen arquitectónico real
  { ax: -5.1, az: -0.35, ah: 6.1, bx: -6.9, bz: 3.5, bh: 0.55, slopeX: 1.24, slopeZ: 1.18 },
  { ax: -5.1, az: -0.35, ah: 5.4, bx: -3.25, bz: 3.6, bh: 0.85, slopeX: 1.32, slopeZ: 1.18 },
  { ax: 1.65, az: -0.2, ah: 4.2, bx: 0.75, bz: 3.3, bh: 0.65, slopeX: 1.32, slopeZ: 1.18 },
  { ax: 1.65, az: -0.2, ah: 3.9, bx: 2.9, bz: 3.0, bh: 0.55, slopeX: 1.38, slopeZ: 1.22 },
  { ax: 8.35, az: -0.85, ah: 6.9, bx: 6.45, bz: 3.55, bh: 0.8, slopeX: 1.18, slopeZ: 1.14 },
  { ax: 8.35, az: -0.85, ah: 6.3, bx: 10.8, bz: 3.5, bh: 0.7, slopeX: 1.14, slopeZ: 1.14 },

  // Estribaciones laterales para cubrir 100% del ancho de pantalla
  { ax: -28.0, az: -1.6, ah: 2.2, bx: -16.0, bz: -0.9, bh: 4.1, slopeX: 0.76, slopeZ: 1.05 },
  { ax: -16.0, az: -0.9, ah: 4.1, bx: -11.2, bz: 1.2, bh: 1.9, slopeX: 0.9, slopeZ: 1.15 },
  { ax: 15.0, az: -0.9, ah: 4.0, bx: 28.0, bz: -1.8, bh: 2.3, slopeX: 0.76, slopeZ: 1.05 },
];

/**
 * Segunda cordillera 3D lejana (z ≈ -28.5, más de 2.2× la distancia de la frontal).
 * Se renderiza en su propio plano detrás del texto con tono más claro y movimiento más lento.
 */
const DISTANT_BACK_RIDGES: RidgeDef[] = [
  // Macizo lejano izquierdo con silueta alpina amplia
  { ax: -56.0, az: -29.6, ah: 5.4, bx: -32.0, bz: -28.4, bh: 13.0, slopeX: 0.38, slopeZ: 0.66 },
  { ax: -32.0, az: -28.4, ah: 13.0, bx: -20.5, bz: -29.4, bh: 8.8, slopeX: 0.44, slopeZ: 0.7 },
  // Cumbre centro-izquierda asomando suave detrás del texto
  { ax: -20.5, az: -29.4, ah: 8.8, bx: -12.0, bz: -27.8, bh: 12.2, slopeX: 0.44, slopeZ: 0.68 },
  { ax: -12.0, az: -27.8, ah: 12.2, bx: -1.8, bz: -29.2, bh: 7.8, slopeX: 0.46, slopeZ: 0.7 },
  // Cumbre centro-derecha en lontananza detrás de "la estrategia sí." y el subtítulo
  { ax: -1.8, az: -29.2, ah: 7.8, bx: 8.0, bz: -27.6, bh: 13.0, slopeX: 0.44, slopeZ: 0.68 },
  { ax: 8.0, az: -27.6, ah: 13.0, bx: 18.8, bz: -29.2, bh: 8.6, slopeX: 0.45, slopeZ: 0.7 },
  // Macizo lejano derecho
  { ax: 18.8, az: -29.2, ah: 8.6, bx: 31.0, bz: -28.0, bh: 14.4, slopeX: 0.38, slopeZ: 0.66 },
  { ax: 31.0, az: -28.0, ah: 14.4, bx: 56.0, bz: -29.8, bh: 5.2, slopeX: 0.36, slopeZ: 0.64 },

  // Contrafuertes frontales suaves para volumen alpino 3D continuo hasta la base (sin acantilados)
  { ax: -32.0, az: -28.4, ah: 11.4, bx: -26.5, bz: -16.0, bh: 1.6, slopeX: 0.56, slopeZ: 0.64 },
  { ax: -12.0, az: -27.8, ah: 10.8, bx: -15.5, bz: -16.0, bh: 1.4, slopeX: 0.58, slopeZ: 0.66 },
  { ax: 8.0, az: -27.6, ah: 11.6, bx: 3.5, bz: -15.5, bh: 1.6, slopeX: 0.56, slopeZ: 0.64 },
  { ax: 31.0, az: -28.0, ah: 12.6, bx: 25.0, bz: -15.5, bh: 1.8, slopeX: 0.54, slopeZ: 0.64 },
];

function sampleHeight(x: number, z: number, ridges: RidgeDef[] = FRONT_RIDGES): number {
  let h = 0;
  for (let i = 0; i < ridges.length; i++) {
    const val = evalRidge(x, z, ridges[i]);
    if (val > h) h = val;
  }
  const frontSmooth = z > 4.6 ? Math.max(0, 1 - (z - 4.6) / 4.6) : 1;
  const micro =
    (Math.sin(x * 0.72 + z * 0.58) * 0.11 + Math.cos(x * 1.32 - z * 0.88) * 0.07) *
    frontSmooth *
    (0.25 + Math.min(1, h / 3.8) * 0.75);
  return Math.max(0, h + micro);
}

/**
 * Construye una cordillera low-poly unificada configurable para primer plano y planos de fondo 3D.
 */
function buildMountainRangeMesh(
  rand: () => number,
  options?: {
    ridges?: RidgeDef[];
    width?: number;
    depth?: number;
    segX?: number;
    segZ?: number;
    zOffset?: number;
    frontSkirtDrop?: number;
    valleyHex?: string;
    midHex?: string;
    summitHex?: string;
    maxPeak?: number;
  }
): THREE.BufferGeometry {
  const ridges = options?.ridges ?? FRONT_RIDGES;
  const width = options?.width ?? 60;
  const depth = options?.depth ?? 26;
  const segX = options?.segX ?? 116;
  const segZ = options?.segZ ?? 52;
  const zOffset = options?.zOffset ?? 2.0;
  const frontSkirtDrop = options?.frontSkirtDrop ?? 18.0;
  const valleyHex = options?.valleyHex ?? '#dce4ef';
  const midHex = options?.midHex ?? '#eff3f9';
  const summitHex = options?.summitHex ?? '#ffffff';
  const maxPeak = options?.maxPeak ?? 7.4;

  const cols = segX + 1;
  const rows = segZ + 1;
  const stepX = width / segX;
  const stepZ = depth / segZ;

  // Hombro frontal redondeado continuo (arco cuarto-elíptico sin corte horizontal brusco)
  const skirtRows =
    frontSkirtDrop > 8 ? Math.min(18, Math.floor(segZ * 0.34)) : Math.min(6, Math.floor(segZ * 0.2));
  const skirtStart = rows - 1 - skirtRows;
  const zSkirtStart = -depth / 2 + skirtStart * stepZ + zOffset;
  const skirtRadiusZ = skirtRows * stepZ;

  const grid: Array<[number, number, number]> = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let x = -width / 2 + c * stepX;
      let z = -depth / 2 + r * stepZ + zOffset;

      const isEdge = r === 0 || r === rows - 1 || c === 0 || c === cols - 1;
      if (!isEdge) {
        x += (rand() - 0.5) * stepX * 0.52;
        if (r < skirtStart) {
          z += (rand() - 0.5) * stepZ * 0.52;
        }
      }

      let y = sampleHeight(x, z, ridges);
      if (r === 0) {
        y = Math.min(y, -4.2);
      } else if (r === 1) {
        y = y * 0.45 - 1.2;
      }

      if (r >= skirtStart && skirtRows > 0) {
        const rawU = (r - skirtStart) / skirtRows;
        // Ondulación orgánica sutil para evitar cualquier línea recta horizontal en la caída
        const wave =
          (Math.sin(x * 0.23) * 0.045 + Math.cos(x * 0.49 + 0.9) * 0.025) *
          Math.sin(rawU * Math.PI);
        const jitterU = !isEdge ? ((rand() - 0.5) * 0.42) / skirtRows : 0;
        const u = Math.max(0, Math.min(1, rawU + wave + jitterU));
        const theta = u * (Math.PI * 0.5);

        const baseH = sampleHeight(x, zSkirtStart, ridges);
        z = zSkirtStart + Math.sin(theta) * skirtRadiusZ;
        const relief =
          (Math.sin(x * 0.42 + theta * 2.2) * 0.22 + Math.cos(x * 0.85 - theta * 1.8) * 0.12) *
          Math.sin(u * Math.PI);
        y = baseH * Math.cos(theta) - frontSkirtDrop * (1 - Math.cos(theta)) + relief;
      }

      grid.push([x, y, z]);
    }
  }

  const positions: number[] = [];
  const colors: number[] = [];
  const cValley = new THREE.Color(valleyHex);
  const cMid = new THREE.Color(midHex);
  const cSummit = new THREE.Color(summitHex);
  const tmp = new THREE.Color();

  const pushTri = (
    a: [number, number, number],
    b: [number, number, number],
    c: [number, number, number]
  ) => {
    const facetTone = (rand() - 0.5) * 0.018;
    for (const v of [a, b, c]) {
      positions.push(v[0], v[1], v[2]);
      const hNorm = Math.max(0, Math.min(1, v[1] / maxPeak));
      if (hNorm > 0.42) {
        tmp.lerpColors(cMid, cSummit, (hNorm - 0.42) / 0.58);
      } else {
        tmp.lerpColors(cValley, cMid, hNorm / 0.42);
      }
      const frontLift = Math.max(0, Math.min(1, (v[2] - 4.8) / 7.5));
      tmp.lerp(cSummit, frontLift * 0.55);

      colors.push(
        Math.min(1, Math.max(0, tmp.r + facetTone)),
        Math.min(1, Math.max(0, tmp.g + facetTone)),
        Math.min(1, Math.max(0, tmp.b + facetTone))
      );
    }
  };

  for (let r = 0; r < segZ; r++) {
    for (let c = 0; c < segX; c++) {
      const i00 = r * cols + c;
      const i10 = i00 + 1;
      const i01 = (r + 1) * cols + c;
      const i11 = i01 + 1;

      const v00 = grid[i00];
      const v10 = grid[i10];
      const v01 = grid[i01];
      const v11 = grid[i11];

      if (Math.abs(v00[1] - v11[1]) <= Math.abs(v10[1] - v01[1])) {
        pushTri(v00, v01, v11);
        pushTri(v00, v11, v10);
      } else {
        pushTri(v00, v01, v10);
        pushTri(v10, v01, v11);
      }
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  return geom;
}

/** Escalador estilizado orgánico (100% CapsuleGeometry + SphereGeometry, cero bloques voxel) */
function buildStylizedClimber(): { group: THREE.Group; handsLocalPos: THREE.Vector3 } {
  const group = new THREE.Group();

  const jacketMat = new THREE.MeshStandardMaterial({ color: '#1b64f2', roughness: 0.42, metalness: 0.06 });
  const packMat = new THREE.MeshStandardMaterial({ color: '#1550c4', roughness: 0.48, metalness: 0.08 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: '#1f2937', roughness: 0.68, metalness: 0.04 });
  const gearDarkMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.55, metalness: 0.1 });
  const skinMat = new THREE.MeshStandardMaterial({ color: '#e6c6ad', roughness: 0.65 });
  const helmetMat = new THREE.MeshStandardMaterial({ color: '#1b64f2', roughness: 0.32, metalness: 0.1 });

  const add = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
    scale: [number, number, number] = [1, 1, 1]
  ) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };

  add(new THREE.CapsuleGeometry(0.082, 0.22, 8, 14), jacketMat, [0.02, 0.38, 0], [0, 0, -0.52]);
  add(new THREE.SphereGeometry(0.078, 12, 10), pantsMat, [-0.05, 0.24, 0], [0, 0, 0], [1.05, 0.85, 0.95]);
  add(new THREE.CapsuleGeometry(0.068, 0.18, 8, 12), packMat, [-0.11, 0.45, 0], [0, 0, -0.52], [0.95, 1, 1.12]);
  add(new THREE.SphereGeometry(0.055, 10, 8), jacketMat, [-0.16, 0.54, 0], [0, 0, 0], [1.1, 0.72, 1.05]);
  add(new THREE.SphereGeometry(0.068, 14, 12), skinMat, [0.16, 0.58, 0]);
  add(
    new THREE.SphereGeometry(0.074, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
    helmetMat,
    [0.15, 0.6, 0],
    [0, 0, -0.35]
  );

  // Brazos sujetando firmemente la cuerda hacia la cumbre
  add(new THREE.CapsuleGeometry(0.03, 0.14, 6, 10), jacketMat, [0.16, 0.51, 0.065], [0.18, 0, -1.02]);
  add(new THREE.CapsuleGeometry(0.026, 0.14, 6, 10), jacketMat, [0.28, 0.6, 0.035], [0.12, 0, -0.82]);
  add(new THREE.SphereGeometry(0.03, 10, 8), gearDarkMat, [0.35, 0.67, 0.015]);

  add(new THREE.CapsuleGeometry(0.03, 0.14, 6, 10), jacketMat, [0.13, 0.47, -0.065], [-0.18, 0, -0.96]);
  add(new THREE.CapsuleGeometry(0.026, 0.14, 6, 10), jacketMat, [0.24, 0.56, -0.03], [-0.12, 0, -0.78]);
  add(new THREE.SphereGeometry(0.03, 10, 8), gearDarkMat, [0.3, 0.62, -0.01]);

  // Piernas en postura de ascenso real
  add(new THREE.CapsuleGeometry(0.042, 0.16, 6, 10), pantsMat, [0.05, 0.21, 0.052], [0, 0, -1.08]);
  add(new THREE.CapsuleGeometry(0.034, 0.16, 6, 10), pantsMat, [0.14, 0.12, 0.052], [0, 0, 0.12]);
  add(new THREE.CapsuleGeometry(0.032, 0.06, 6, 10), gearDarkMat, [0.17, 0.02, 0.052], [0, 0, Math.PI / 2 - 0.18]);

  add(new THREE.CapsuleGeometry(0.042, 0.17, 6, 10), pantsMat, [-0.12, 0.12, -0.048], [0, 0, -0.45]);
  add(new THREE.CapsuleGeometry(0.034, 0.17, 6, 10), pantsMat, [-0.19, -0.03, -0.048], [0, 0, -0.22]);
  add(new THREE.CapsuleGeometry(0.032, 0.06, 6, 10), gearDarkMat, [-0.18, -0.13, -0.048], [0, 0, Math.PI / 2 - 0.3]);

  return { group, handsLocalPos: new THREE.Vector3(0.325, 0.645, 0.0) };
}

/** Anclaje metálico minimalista + banderín geométrico #1B64F2 clavado en la cumbre */
function buildSummitAnchor(): {
  group: THREE.Group;
  ringLocalPos: THREE.Vector3;
  flagMesh: THREE.Mesh;
} {
  const group = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.78, roughness: 0.26 });
  const collarMat = new THREE.MeshStandardMaterial({ color: '#64748b', metalness: 0.82, roughness: 0.22 });
  const flagMat = new THREE.MeshStandardMaterial({
    color: '#1b64f2',
    emissive: '#1b64f2',
    emissiveIntensity: 0.24,
    roughness: 0.35,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.62, 12), steelMat);
  stake.position.set(0, 0.18, 0);
  stake.castShadow = true;
  group.add(stake);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.05, 0.06, 12), collarMat);
  collar.position.set(0, 0.01, 0);
  collar.castShadow = true;
  group.add(collar);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.012, 10, 20), collarMat);
  ring.position.set(-0.032, 0.16, 0);
  ring.rotation.y = Math.PI / 2;
  ring.castShadow = true;
  group.add(ring);

  const flagShape = new THREE.Shape();
  flagShape.moveTo(0, 0);
  flagShape.lineTo(0.42, -0.1);
  flagShape.lineTo(0, -0.22);
  flagShape.closePath();

  const flagMesh = new THREE.Mesh(new THREE.ShapeGeometry(flagShape), flagMat);
  flagMesh.position.set(0.014, 0.48, 0);
  flagMesh.castShadow = true;
  group.add(flagMesh);

  return { group, ringLocalPos: new THREE.Vector3(-0.055, 0.16, 0), flagMesh };
}

export function NvMountainScene({
  backContainerRef,
  frontContainerRef,
  onReady,
  onRevealComplete,
  onMotionFrame,
}: NvMountainSceneProps) {
  const onReadyRef = useRef(onReady);
  const onRevealCompleteRef = useRef(onRevealComplete);
  const onMotionFrameRef = useRef(onMotionFrame);

  useEffect(() => {
    onReadyRef.current = onReady;
    onRevealCompleteRef.current = onRevealComplete;
    onMotionFrameRef.current = onMotionFrame;
  }, [onReady, onRevealComplete, onMotionFrame]);

  useEffect(() => {
    const backContainer = backContainerRef.current;
    const frontContainer = frontContainerRef.current;
    if (!backContainer || !frontContainer) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rand = createSeededRandom(773419);

    const width = Math.max(frontContainer.clientWidth, 1);
    const height = Math.max(frontContainer.clientHeight, 1);

    // Escena 1 (z-5, DETRÁS del texto): Segunda cordillera lejana 3D en atmósfera clara
    const backScene = new THREE.Scene();
    backScene.fog = new THREE.Fog('#fafcff', 24, 76);
    const backCamera = new THREE.PerspectiveCamera(33, width / height, 0.5, 190);

    // Escena 2 (z-20, DELANTE del texto): Cordillera frontal "Nv" + escalador + bandera
    const frontScene = new THREE.Scene();
    frontScene.fog = new THREE.Fog('#edf1f7', 34, 78);
    const frontCamera = new THREE.PerspectiveCamera(33, width / height, 0.5, 140);

    let backRenderer: THREE.WebGLRenderer;
    let frontRenderer: THREE.WebGLRenderer;
    try {
      backRenderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      try {
        frontRenderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch (err) {
        backRenderer.dispose();
        throw err;
      }
    } catch {
      onReadyRef.current?.();
      onRevealCompleteRef.current?.();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const setupCanvas = (r: THREE.WebGLRenderer, host: HTMLDivElement, shadows: boolean) => {
      r.setPixelRatio(dpr);
      r.setSize(width, height, false);
      r.setClearColor(0x000000, 0);
      r.shadowMap.enabled = shadows;
      if (shadows) r.shadowMap.type = THREE.PCFShadowMap;
      r.toneMapping = THREE.ACESFilmicToneMapping;
      r.toneMappingExposure = 1.05;
      r.outputColorSpace = THREE.SRGBColorSpace;
      r.domElement.style.width = '100%';
      r.domElement.style.height = '100%';
      r.domElement.style.display = 'block';
      host.appendChild(r.domElement);
    };

    setupCanvas(backRenderer, backContainer, false);
    setupCanvas(frontRenderer, frontContainer, true);

    // Iluminación atmosférica luminosa para la cordillera lejana (tono claramente más claro y suave)
    const backHemiLight = new THREE.HemisphereLight('#ffffff', '#eaf0f8', 2.05);
    backHemiLight.position.set(0, 36, 0);
    backScene.add(backHemiLight);

    const backKeyLight = new THREE.DirectionalLight('#ffffff', 1.45);
    backKeyLight.position.set(-24, 20, 14);
    backScene.add(backKeyLight);

    const backRimLight = new THREE.DirectionalLight('#eff6ff', 0.85);
    backRimLight.position.set(22, 16, -24);
    backScene.add(backRimLight);

    // Iluminación de estudio de 3 puntos con contraste escultórico para la montaña frontal
    const hemiLight = new THREE.HemisphereLight('#ffffff', '#94a3b8', 0.92);
    hemiLight.position.set(0, 26, 8);
    frontScene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#ffffff', 2.45);
    keyLight.position.set(-20, 17, 14);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 75;
    keyLight.shadow.camera.left = -28;
    keyLight.shadow.camera.right = 28;
    keyLight.shadow.camera.top = 20;
    keyLight.shadow.camera.bottom = -16;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.radius = 3.2;
    frontScene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#bfdbfe', 1.2);
    rimLight.position.set(18, 12, -16);
    frontScene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#e2e8f0', 0.48);
    fillLight.position.set(12, 6, 18);
    frontScene.add(fillLight);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // === CAPA TRASERA 3D (detrás del texto, z ≈ -28.5): Segunda cordillera lejana y clara con ladera continua ===
    const randBack = createSeededRandom(551209);
    const backMountainGroup = new THREE.Group();
    backScene.add(backMountainGroup);

    const backGeom = buildMountainRangeMesh(randBack, {
      ridges: DISTANT_BACK_RIDGES,
      width: 128,
      depth: 36,
      segX: 98,
      segZ: 30,
      zOffset: -21.0,
      frontSkirtDrop: 4.5,
      valleyHex: '#edf2f8',
      midHex: '#f6f8fc',
      summitHex: '#ffffff',
      maxPeak: 14.4,
    });
    const backMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0,
      flatShading: true,
    });
    geometriesToDispose.push(backGeom);
    materialsToDispose.push(backMat);
    const backMesh = new THREE.Mesh(backGeom, backMat);
    backMountainGroup.add(backMesh);

    // === CAPA FRONTAL 3D (delante del texto, z ≈ +2.0): Cordillera "Nv" + escalador + cuerda ===
    const frontMountainGroup = new THREE.Group();
    frontScene.add(frontMountainGroup);

    const frontGeom = buildMountainRangeMesh(rand);
    const frontMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.74,
      metalness: 0.03,
      flatShading: true,
    });
    geometriesToDispose.push(frontGeom);
    materialsToDispose.push(frontMat);

    const frontMesh = new THREE.Mesh(frontGeom, frontMat);
    frontMesh.castShadow = true;
    frontMesh.receiveShadow = true;
    frontMountainGroup.add(frontMesh);

    const ridgeEdges = new THREE.EdgesGeometry(frontGeom, 24);
    const ridgeEdgeMat = new THREE.LineBasicMaterial({
      color: '#cbd5e1',
      transparent: true,
      opacity: 0.2,
    });
    geometriesToDispose.push(ridgeEdges);
    materialsToDispose.push(ridgeEdgeMat);
    frontMountainGroup.add(new THREE.LineSegments(ridgeEdges, ridgeEdgeMat));

    // Raycaster exacto sobre la cordillera para anclaje, escalador y cuerda
    frontMesh.updateMatrixWorld(true);
    const raycaster = new THREE.Raycaster();
    const downDir = new THREE.Vector3(0, -1, 0);

    const sampleExactFront = (x: number, z: number): THREE.Vector3 => {
      raycaster.set(new THREE.Vector3(x, 22, z), downDir);
      const hits = raycaster.intersectObject(frontMesh, false);
      if (hits.length > 0) return hits[0].point.clone();
      return new THREE.Vector3(x, sampleHeight(x, z), z);
    };

    const fPos = frontGeom.attributes.position;
    let summitX = -5.1;
    let summitY = sampleHeight(-5.1, -0.35);
    let summitZ = -0.35;
    let bestPeakY = -Infinity;
    for (let i = 0; i < fPos.count; i++) {
      const vx = fPos.getX(i);
      const vy = fPos.getY(i);
      const vz = fPos.getZ(i);
      if (Math.hypot(vx + 5.1, vz + 0.35) < 0.95 && vy > bestPeakY) {
        bestPeakY = vy;
        summitX = vx;
        summitY = vy;
        summitZ = vz;
      }
    }

    const { group: anchorGroup, ringLocalPos, flagMesh } = buildSummitAnchor();
    anchorGroup.position.set(summitX, summitY, summitZ);
    anchorGroup.rotation.set(0, -0.15, -0.06);
    frontMountainGroup.add(anchorGroup);
    anchorGroup.updateMatrixWorld(true);
    const anchorRingPos = ringLocalPos.clone().applyMatrix4(anchorGroup.matrixWorld);

    const climberX = -7.25;
    const climberZ = 0.58;
    const climberHit = sampleExactFront(climberX, climberZ);

    const { group: climberGroup, handsLocalPos } = buildStylizedClimber();
    climberGroup.position.set(climberHit.x, climberHit.y + 0.08, climberHit.z + 0.04);
    climberGroup.rotation.set(0.06, -0.28, -0.08);
    climberGroup.scale.setScalar(0.64);
    frontMountainGroup.add(climberGroup);
    climberGroup.updateMatrixWorld(true);
    const handsPos = handsLocalPos.clone().applyMatrix4(climberGroup.matrixWorld);

    const ropeMat = new THREE.MeshStandardMaterial({
      color: '#1b64f2',
      emissive: '#1b64f2',
      emissiveIntensity: 0.25,
      roughness: 0.32,
      metalness: 0.08,
    });
    materialsToDispose.push(ropeMat);

    const midTaut = anchorRingPos.clone().lerp(handsPos, 0.5);
    const midHit = sampleExactFront(midTaut.x, midTaut.z);
    midTaut.y = Math.max(midTaut.y - 0.02, midHit.y + 0.06);

    const tautGeom = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([anchorRingPos, midTaut, handsPos]),
      36,
      0.02,
      8,
      false
    );
    geometriesToDispose.push(tautGeom);
    const tautRope = new THREE.Mesh(tautGeom, ropeMat);
    tautRope.castShadow = true;
    frontMountainGroup.add(tautRope);

    const slackPoints: THREE.Vector3[] = [handsPos.clone()];
    const hipHit = sampleExactFront(climberX - 0.38, climberZ + 0.16);
    slackPoints.push(new THREE.Vector3(hipHit.x, hipHit.y + 0.08, hipHit.z + 0.02));
    for (let i = 1; i <= 24; i++) {
      const t = i / 24;
      const sx = THREE.MathUtils.lerp(climberX - 0.55, -15.4, t);
      const sway = Math.sin(t * Math.PI * 1.35) * 0.54;
      const sz = THREE.MathUtils.lerp(climberZ + 0.22, 4.0, t) + sway;
      const hit = sampleExactFront(sx, sz);
      slackPoints.push(new THREE.Vector3(hit.x, hit.y + 0.026, hit.z + 0.015));
    }
    const slackGeom = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(slackPoints), 96, 0.019, 8, false);
    geometriesToDispose.push(slackGeom);
    const slackRope = new THREE.Mesh(slackGeom, ropeMat);
    slackRope.castShadow = true;
    frontMountainGroup.add(slackRope);

    // Encuadre responsivo + descenso lento inicial desde arriba (sin bajar al hacer scroll)
    const settledTarget = new THREE.Vector3(0.45, 2.35, -0.8);
    let settledCamX = 0.45;
    let settledCamY = 5.25;
    let settledCamZ = 24.0;
    let settledFrontX = -0.6;
    let settledFrontY = -3.65;
    let settledBackY = -5.8;
    let startLiftY = 15.2;
    let backLiftY = 4.2;
    let startZoomZ = -6.8;

    const updateFraming = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      frontCamera.aspect = aspect;
      backCamera.aspect = aspect;

      if (aspect < 0.72) {
        frontCamera.fov = 47;
        backCamera.fov = 47;
        settledCamX = -1.0;
        settledCamY = 5.35;
        settledCamZ = 34.8;
        settledFrontX = 0.95;
        settledFrontY = -6.05;
        settledBackY = -4.2;
        settledTarget.set(-1.0, 2.0, -0.8);
        startLiftY = 18.2;
        backLiftY = 5.0;
        startZoomZ = -7.8;
      } else if (aspect < 1.25) {
        frontCamera.fov = 35;
        backCamera.fov = 35;
        settledCamX = 0.4;
        settledCamY = 5.35;
        settledCamZ = 25.4;
        settledFrontX = -0.55;
        settledFrontY = -3.85;
        settledBackY = -5.4;
        settledTarget.set(0.4, 2.25, -0.8);
        startLiftY = 14.8;
        backLiftY = 4.0;
        startZoomZ = -6.5;
      } else {
        frontCamera.fov = 33;
        backCamera.fov = 33;
        settledCamX = 0.45;
        settledCamY = 5.25;
        settledCamZ = 24.0;
        settledFrontX = -0.6;
        settledFrontY = -3.65;
        settledBackY = -5.8;
        settledTarget.set(0.45, 2.35, -0.8);
        startLiftY = 15.2;
        backLiftY = 4.2;
        startZoomZ = -6.8;
      }
      frontCamera.updateProjectionMatrix();
      backCamera.updateProjectionMatrix();
    };

    updateFraming(width, height);

    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;
    let scrollPx = Math.min(
      Math.max(window.scrollY, 0),
      Math.max(frontContainer.clientHeight, 680)
    );
    let smoothScrollPx = scrollPx;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(frontContainer.clientHeight, window.innerHeight, 680);
      scrollPx = Math.min(Math.max(window.scrollY, 0), maxScroll);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const applyReducedMotionPose = () => {
      frontMountainGroup.position.set(settledFrontX, settledFrontY, 0);
      backMountainGroup.position.set(0, settledBackY, 0);

      frontCamera.position.set(settledCamX, settledCamY, settledCamZ);
      frontCamera.lookAt(settledTarget);

      backCamera.position.set(settledCamX, settledCamY, settledCamZ);
      backCamera.lookAt(settledTarget);

      backRenderer.render(backScene, backCamera);
      frontRenderer.render(frontScene, frontCamera);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        backRenderer.setSize(w, h, false);
        frontRenderer.setSize(w, h, false);
        updateFraming(w, h);
        if (prefersReducedMotion) {
          applyReducedMotionPose();
        }
      }
    });
    resizeObserver.observe(frontContainer);

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(frontContainer);

    const REVEAL_DURATION_MS = 3100;
    let revealStartedAt = 0;
    let revealDoneNotified = false;

    const renderSceneAt = (nowMs: number) => {
      const elapsedSinceReveal = revealStartedAt ? Math.max(0, nowMs - revealStartedAt) : 0;
      const elapsedSec = elapsedSinceReveal / 1000;

      const rawT = prefersReducedMotion
        ? 1
        : Math.max(0, Math.min(1, elapsedSinceReveal / REVEAL_DURATION_MS));
      const revealProgress = easeOutCubic(rawT);
      const remaining = 1 - revealProgress;

      if (!revealDoneNotified && revealProgress >= 0.72) {
        revealDoneNotified = true;
        onRevealCompleteRef.current?.();
      }

      smoothX += (pointerX - smoothX) * 0.045;
      smoothY += (pointerY - smoothY) * 0.045;
      smoothScrollPx += (scrollPx - smoothScrollPx) * 0.16;

      const idleX = prefersReducedMotion ? 0 : Math.sin(elapsedSec * 0.3) * 0.22;
      const idleY = prefersReducedMotion ? 0 : Math.cos(elapsedSec * 0.24) * 0.06;

      // 1. Cordillera frontal (z-20, delante del texto): descenso lento inicial desde arriba, fija al scrollear
      frontMountainGroup.position.set(
        settledFrontX,
        settledFrontY + remaining * startLiftY,
        0
      );

      frontCamera.position.x = settledCamX + (smoothX * 1.45 + idleX) * revealProgress;
      frontCamera.position.y =
        settledCamY - (smoothY * 0.42 + idleY) * revealProgress + remaining * 1.3;
      frontCamera.position.z = settledCamZ + remaining * startZoomZ;
      frontCamera.lookAt(
        settledTarget.x + smoothX * 0.32 * revealProgress,
        settledTarget.y + remaining * 1.25,
        settledTarget.z
      );

      // 2. Segunda cordillera lejana (z-5, detrás del texto): ~4–5× más lenta en descenso y paralaje
      backMountainGroup.position.set(0, settledBackY + remaining * backLiftY, 0);

      // Traslación paralela suave para conservar el mismo sentido del paralaje pero mucho más lento por distancia
      const backPanX = (smoothX * 0.34 + idleX * 0.26) * revealProgress;
      const backPanY = (smoothY * 0.1 + idleY * 0.24) * revealProgress;
      backCamera.position.x = settledCamX + backPanX;
      backCamera.position.y = settledCamY - backPanY + remaining * 0.32;
      backCamera.position.z = settledCamZ + remaining * (startZoomZ * 0.25);
      backCamera.lookAt(
        settledTarget.x + backPanX,
        settledTarget.y - backPanY * 0.4 + remaining * 0.3,
        settledTarget.z
      );

      if (!prefersReducedMotion) {
        flagMesh.rotation.y = Math.sin(elapsedSec * 3.0) * 0.16;
      }

      // Sincroniza en el mismo frame RAF la salida del texto y el paralaje al scroll (1 : 1.3 : 1.5)
      onMotionFrameRef.current?.({
        revealProgress,
        scrollPx: prefersReducedMotion ? 0 : smoothScrollPx,
      });

      backRenderer.render(backScene, backCamera);
      frontRenderer.render(frontScene, frontCamera);
    };

    // Precompilar shaders y renderizar frame 0 con ambas escenas listas antes de mostrar la página
    frontMountainGroup.position.set(
      settledFrontX,
      settledFrontY + (prefersReducedMotion ? 0 : startLiftY),
      0
    );
    backMountainGroup.position.set(
      0,
      settledBackY + (prefersReducedMotion ? 0 : backLiftY),
      0
    );
    frontCamera.position.set(
      settledCamX,
      settledCamY + (prefersReducedMotion ? 0 : 1.3),
      settledCamZ + (prefersReducedMotion ? 0 : startZoomZ)
    );
    frontCamera.lookAt(
      settledTarget.x,
      settledTarget.y + (prefersReducedMotion ? 0 : 1.25),
      settledTarget.z
    );
    backCamera.position.set(
      settledCamX,
      settledCamY + (prefersReducedMotion ? 0 : 0.32),
      settledCamZ + (prefersReducedMotion ? 0 : startZoomZ * 0.25)
    );
    backCamera.lookAt(
      settledTarget.x,
      settledTarget.y + (prefersReducedMotion ? 0 : 0.3),
      settledTarget.z
    );
    backRenderer.compile(backScene, backCamera);
    frontRenderer.compile(frontScene, frontCamera);
    backRenderer.render(backScene, backCamera);
    frontRenderer.render(frontScene, frontCamera);

    let rafId = 0;
    let readyRevealFrameId = 0;
    const readyFrameId = window.requestAnimationFrame((firstTs) => {
      revealStartedAt = firstTs;
      renderSceneAt(firstTs);

      if (prefersReducedMotion) {
        onReadyRef.current?.();
        revealDoneNotified = true;
        onRevealCompleteRef.current?.();
        return;
      }

      // Esperar 1 frame adicional garantiza que el compositor GPU ya pintó ambos canvas 3D
      // antes de desvanecer la pantalla de carga (evita cualquier destello de 1 frame).
      readyRevealFrameId = window.requestAnimationFrame((secondTs) => {
        renderSceneAt(secondTs);
        onReadyRef.current?.();

        const loop = (ts: number) => {
          rafId = window.requestAnimationFrame(loop);
          if (!isVisible) return;
          renderSceneAt(ts);
        };
        rafId = window.requestAnimationFrame(loop);
      });
    });

    return () => {
      window.cancelAnimationFrame(readyFrameId);
      window.cancelAnimationFrame(readyRevealFrameId);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();

      const disposeTree = (root: THREE.Object3D) => {
        root.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
      };
      disposeTree(climberGroup);
      disposeTree(anchorGroup);
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      backRenderer.dispose();
      frontRenderer.dispose();
      if (backRenderer.domElement.parentNode === backContainer) {
        backContainer.removeChild(backRenderer.domElement);
      }
      if (frontRenderer.domElement.parentNode === frontContainer) {
        frontContainer.removeChild(frontRenderer.domElement);
      }
    };
  }, [backContainerRef, frontContainerRef]);

  return null;
}
