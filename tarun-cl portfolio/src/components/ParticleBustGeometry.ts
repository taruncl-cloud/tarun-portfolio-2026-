import * as THREE from 'three';
import { ColorTheme } from '../types/portfolio';

export interface ModelData {
  positions: Float32Array;
  colors: Float32Array;
  originalPositions: Float32Array;
  randomWeights: Float32Array;
  pointCount: number;
}

/**
 * AXON MANIFOLD — ABSTRACT 3D ORGANIC FLUID SCULPTURE
 * Recreates the visual aesthetic of the reference image:
 * A massive, flowing, curved, wave-like organic 3D particle structure
 * featuring sweeping hollow loops, undulating fluid folds, and cavernous negative space.
 * 
 * 100% procedural differential geometry. Zero human forms, zero facial features.
 * Composed of diamond-white & silver particles with subtle violet and golden highlights,
 * framed against a deep cosmic void with scattered tiny starlight points.
 */
export function generateParticleBust(count: number = 36000, theme: ColorTheme = 'violet-gold'): ModelData {
  return generateAxonManifold(count, theme);
}

export function generateAxonManifold(count: number = 36000, theme: ColorTheme = 'violet-gold'): ModelData {
  const positions = new Float32Array(count * 3);
  const originalPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const randomWeights = new Float32Array(count);
  const palette = getThemePalette(theme);

  let pIdx = 0;

  // Multi-tier particle budget
  const outerManifoldCount = Math.floor(count * 0.52); // Sweeping outer fluid loop & shell
  const innerFoldsCount = Math.floor(count * 0.26);    // Internal organic folds & cavernous tunnel
  const crestRimCount = Math.floor(count * 0.16);      // Brilliant, dense diamond-white starlight rims
  const starfieldCount = count - outerManifoldCount - innerFoldsCount - crestRimCount; // Deep cosmic starlight

  const addPoint = (x: number, y: number, z: number, jitter: number = 0.015, isCrest: boolean = false, isStar: boolean = false) => {
    const px = x + (Math.random() - 0.5) * jitter;
    const py = y + (Math.random() - 0.5) * jitter;
    const pz = z + (Math.random() - 0.5) * jitter;

    positions[pIdx] = px;
    positions[pIdx + 1] = py;
    positions[pIdx + 2] = pz;

    originalPositions[pIdx] = px;
    originalPositions[pIdx + 1] = py;
    originalPositions[pIdx + 2] = pz;

    const col = calculateAxonColor(px, py, pz, palette, isCrest, isStar);
    colors[pIdx] = col.r;
    colors[pIdx + 1] = col.g;
    colors[pIdx + 2] = col.b;

    randomWeights[pIdx / 3] = Math.random() * 0.8 + 0.2;
    pIdx += 3;
  };

  // TIER 1: THE GRAND SWEEPING MANIFOLD (Large Curved Loop & Undulating Fluid Shell)
  for (let i = 0; i < outerManifoldCount; i++) {
    const t = (i / outerManifoldCount) * Math.PI * 2;

    // Organic 3D parametric spline trajectory
    // Sweeps wide: high arch across the top, down the right, swoops under the bottom,
    // leaving a grand open hollow in the center-left.
    const cx = 2.25 * Math.cos(t) + 0.65 * Math.cos(2 * t) - 0.35 * Math.sin(3 * t) + 0.35;
    const cy = 1.75 * Math.sin(t) - 0.55 * Math.sin(2 * t) + 0.22 * Math.cos(3 * t) + 0.25;
    const cz = 1.15 * Math.sin(2 * t) + 0.65 * Math.cos(t) * Math.sin(t);

    // Tangent derivative
    const tx = -2.25 * Math.sin(t) - 1.30 * Math.sin(2 * t) - 1.05 * Math.cos(3 * t);
    const ty = 1.75 * Math.cos(t) - 1.10 * Math.cos(2 * t) - 0.66 * Math.sin(3 * t);
    const tz = 2.30 * Math.cos(2 * t) + 0.65 * Math.cos(2 * t);
    const tLen = Math.hypot(tx, ty, tz) || 1;
    const nTx = tx / tLen, nTy = ty / tLen, nTz = tz / tLen;

    // Normal vector perpendicular to tangent
    const arbX = 0, arbY = 0, arbZ = 1;
    let nx = nTy * arbZ - nTz * arbY;
    let ny = nTz * arbX - nTx * arbZ;
    let nz = nTx * arbY - nTy * arbX;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    nx /= nLen; ny /= nLen; nz /= nLen;

    // Binormal vector
    const bx = nTy * nz - nTz * ny;
    const by = nTz * nx - nTx * nz;
    const bz = nTx * ny - nTy * nx;

    // Lateral sweep across the fluid ribbon
    const rawU = Math.random() * 2 - 1;
    // Edge clustering: dense at crests
    const u = Math.sign(rawU) * Math.pow(Math.abs(rawU), 0.85);

    // Dynamic ribbon width (flaring wide along upper arch and right flank)
    const width = 1.25 + 0.55 * Math.sin(2 * t) + 0.35 * Math.cos(3 * t + 0.8);

    // Multi-frequency harmonic wave undulations (fluid creases and flowing folds)
    const fluidWave =
      Math.sin(3.5 * t + 2.8 * u) * 0.38 +
      Math.cos(6.0 * t - 1.5 * u) * 0.22 +
      Math.sin(8.5 * t + u) * 0.12;

    // Caustic layer thickness: thin high-density sheet
    const thickness = (Math.pow(Math.random(), 2.5) - 0.5) * 0.22;

    const px = cx + (nx * u * width) + (bx * (fluidWave + thickness));
    const py = cy + (ny * u * width) + (by * (fluidWave + thickness));
    const pz = cz + (nz * u * width) + (bz * (fluidWave + thickness));

    addPoint(px, py, pz, 0.014);
  }

  // TIER 2: INNER ORGANIC FOLDS & CAVERNOUS FLUID TUNNEL
  for (let i = 0; i < innerFoldsCount; i++) {
    const t = (i / innerFoldsCount) * Math.PI * 2;

    // An interior organic ribbon curling into the central cavity from the right
    const icx = 1.35 * Math.cos(t) + 0.45 * Math.cos(3 * t + 1.2) + 0.55;
    const icy = 0.95 * Math.sin(t) - 0.35 * Math.cos(2 * t) - 0.15;
    const icz = 0.85 * Math.cos(2 * t) + 0.45 * Math.sin(t);

    const phi = Math.random() * Math.PI * 2;
    const rTube = 0.45 + 0.25 * Math.sin(3 * t) + (Math.random() - 0.5) * 0.18;

    const px = icx + Math.cos(phi) * rTube * 1.1;
    const py = icy + Math.sin(phi) * rTube * 0.85;
    const pz = icz + Math.sin(phi * 2 + t) * 0.35;

    addPoint(px, py, pz, 0.016);
  }

  // TIER 3: LUMINESCENT STARLIGHT CREST RIDGES (Crisp, dense, brilliant white rims)
  for (let i = 0; i < crestRimCount; i++) {
    const t = (i / crestRimCount) * Math.PI * 2;
    const cx = 2.25 * Math.cos(t) + 0.65 * Math.cos(2 * t) - 0.35 * Math.sin(3 * t) + 0.35;
    const cy = 1.75 * Math.sin(t) - 0.55 * Math.sin(2 * t) + 0.22 * Math.cos(3 * t) + 0.25;
    const cz = 1.15 * Math.sin(2 * t) + 0.65 * Math.cos(t) * Math.sin(t);

    const width = 1.25 + 0.55 * Math.sin(2 * t) + 0.35 * Math.cos(3 * t + 0.8);
    // Outer rim edge (-1 or +1)
    const edgeSign = (i % 2 === 0) ? 1 : -1;
    const edgeOffset = edgeSign * (width * 0.98);

    const fluidWave = Math.sin(3.5 * t + 2.8 * edgeSign) * 0.38 + Math.cos(6.0 * t) * 0.22;

    const px = cx + edgeOffset * 0.92;
    const py = cy + fluidWave * 1.05;
    const pz = cz + edgeOffset * 0.35 + fluidWave * 0.6;

    addPoint(px, py, pz, 0.008, true, false);
  }

  // TIER 4: DEEP COSMIC STARFIELD (Scattered tiny stars in the black void)
  for (let i = 0; i < starfieldCount; i++) {
    // Broad 3D volume behind and around the sculpture
    const sx = (Math.random() - 0.5) * 9.5;
    const sy = (Math.random() - 0.5) * 7.5;
    const sz = -1.2 - Math.random() * 3.8;
    addPoint(sx, sy, sz, 0.03, false, true);
  }

  return {
    positions,
    colors,
    originalPositions,
    randomWeights,
    pointCount: count,
  };
}

/**
 * PRISM LATTICE — ABSTRACT QUANTUM CRYSTALLINE MATRIX
 * Faceted 3D geometric crystal lattice with flowing particle ribs,
 * nested geometric manifolds, and radiant starlight vertices.
 * Replaces any humanoid/skull concept with 100% abstract digital art.
 */
export function generateCyberSkull(count: number = 28000, theme: ColorTheme = 'obsidian-white'): ModelData {
  return generatePrismLattice(count, theme);
}

export function generatePrismLattice(count: number = 28000, theme: ColorTheme = 'obsidian-white'): ModelData {
  const positions = new Float32Array(count * 3);
  const originalPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const randomWeights = new Float32Array(count);
  const palette = getThemePalette(theme);

  let pIdx = 0;

  for (let i = 0; i < count; i++) {
    let x = 0, y = 0, z = 0;
    const r = Math.random();

    if (r < 0.45) {
      // Primary icosahedral lattice cage with flowing particle struts
      const t = (i / (count * 0.45)) * Math.PI * 16;
      const phi = (i / (count * 0.45)) * Math.PI;
      const rad = 1.65 + 0.35 * Math.sin(5 * t) * Math.cos(3 * phi);

      x = rad * Math.sin(phi) * Math.cos(t);
      y = rad * Math.cos(phi) * 1.1 + 0.2;
      z = rad * Math.sin(phi) * Math.sin(t);
    } else if (r < 0.78) {
      // Nested concentric octahedral diamond shells
      const u = Math.random() * 2 - 1;
      const v = Math.random() * 2 - 1;
      const w = Math.sign(Math.random() - 0.5) * (1.0 - Math.abs(u) - Math.abs(v));
      const s = 1.35 + (Math.random() - 0.5) * 0.2;

      x = u * s * 1.4;
      y = w * s * 1.3 + 0.2;
      z = v * s * 1.4;
    } else {
      // Radiating quantum energy filaments
      const angle = Math.random() * Math.PI * 2;
      const elevation = (Math.random() - 0.5) * Math.PI;
      const dist = 0.4 + Math.pow(Math.random(), 0.6) * 1.8;

      x = Math.cos(elevation) * Math.cos(angle) * dist;
      y = Math.sin(elevation) * dist + 0.2;
      z = Math.cos(elevation) * Math.sin(angle) * dist;
    }

    const jitter = (Math.random() - 0.5) * 0.015;
    x += jitter; y += jitter; z += jitter;

    positions[pIdx] = x;
    positions[pIdx + 1] = y;
    positions[pIdx + 2] = z;

    originalPositions[pIdx] = x;
    originalPositions[pIdx + 1] = y;
    originalPositions[pIdx + 2] = z;

    const col = calculateAxonColor(x, y, z, palette, r > 0.88, false);
    colors[pIdx] = col.r;
    colors[pIdx + 1] = col.g;
    colors[pIdx + 2] = col.b;

    randomWeights[i] = Math.random() * 0.8 + 0.2;
    pIdx += 3;
  }

  return { positions, colors, originalPositions, randomWeights, pointCount: count };
}

/**
 * NEURAL GEODE — HARMONIC TOPOLOGICAL TORUS MANIFOLD
 * Interlocking phyllotaxis particle ribbon with fluid advection streams.
 */
export function generateNeuralGeode(count: number = 30000, theme: ColorTheme = 'cyber-cyan'): ModelData {
  const positions = new Float32Array(count * 3);
  const originalPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const randomWeights = new Float32Array(count);
  const palette = getThemePalette(theme);

  let pIdx = 0;
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 36;
    const p = 3, q = 8;
    const r = 1.55 + 0.45 * Math.cos(q * t);

    let x = r * Math.cos(p * t);
    let y = 0.95 * Math.sin(q * t) + 0.3;
    let z = r * Math.sin(p * t);

    // Harmonically structured ribbon width
    const dispersion = (Math.pow(Math.random(), 1.8) - 0.5) * 0.35;
    x += dispersion * Math.cos(t);
    y += dispersion * 0.8;
    z += dispersion * Math.sin(t);

    positions[pIdx] = x;
    positions[pIdx + 1] = y;
    positions[pIdx + 2] = z;

    originalPositions[pIdx] = x;
    originalPositions[pIdx + 1] = y;
    originalPositions[pIdx + 2] = z;

    const isHighlight = (i % 7 === 0);
    const col = calculateAxonColor(x, y, z, palette, isHighlight, false);
    colors[pIdx] = col.r;
    colors[pIdx + 1] = col.g;
    colors[pIdx + 2] = col.b;

    randomWeights[i] = Math.random() * 0.9 + 0.1;
    pIdx += 3;
  }

  return { positions, colors, originalPositions, randomWeights, pointCount: count };
}

/**
 * KINETIC GYRO-ORB — MULTI-AXIS ORBITAL CORE
 * Concentric interlocking gyroscope particle rings with stream trails.
 */
export function generateKineticCore(count: number = 26000, theme: ColorTheme = 'solar-amber'): ModelData {
  const positions = new Float32Array(count * 3);
  const originalPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const randomWeights = new Float32Array(count);
  const palette = getThemePalette(theme);

  let pIdx = 0;
  for (let i = 0; i < count; i++) {
    const ring = i % 4;
    const angle = Math.random() * Math.PI * 2;
    const rad = 1.55 + (Math.random() - 0.5) * 0.22;
    const thickness = (Math.random() - 0.5) * 0.25;

    let x = 0, y = 0.2, z = 0;

    if (ring === 0) {
      x = Math.cos(angle) * rad;
      y += Math.sin(angle) * rad;
      z = thickness;
    } else if (ring === 1) {
      x = Math.cos(angle) * rad;
      y += thickness;
      z = Math.sin(angle) * rad;
    } else if (ring === 2) {
      x = thickness;
      y += Math.cos(angle) * rad;
      z = Math.sin(angle) * rad;
    } else {
      // 45-degree tilted precession orbit
      const rot = Math.PI / 4;
      const rx = Math.cos(angle) * (rad * 0.9);
      const ry = Math.sin(angle) * (rad * 0.9);
      x = rx * Math.cos(rot) - thickness * Math.sin(rot);
      y += ry;
      z = rx * Math.sin(rot) + thickness * Math.cos(rot);
    }

    positions[pIdx] = x;
    positions[pIdx + 1] = y;
    positions[pIdx + 2] = z;

    originalPositions[pIdx] = x;
    originalPositions[pIdx + 1] = y;
    originalPositions[pIdx + 2] = z;

    const isHighlight = (i % 6 === 0);
    const col = calculateAxonColor(x, y, z, palette, isHighlight, false);
    colors[pIdx] = col.r;
    colors[pIdx + 1] = col.g;
    colors[pIdx + 2] = col.b;

    randomWeights[i] = Math.random() * 0.9 + 0.1;
    pIdx += 3;
  }

  return { positions, colors, originalPositions, randomWeights, pointCount: count };
}

interface Palette {
  diamond: THREE.Color;    // Brilliant pure white highlight
  silver: THREE.Color;     // Lustrous platinum / silver-white
  purple: THREE.Color;     // Cosmic violet / ethereal lilac
  gold: THREE.Color;       // Warm golden starlight
  deepSpace: THREE.Color;  // Deep celestial undertone
}

function getThemePalette(theme: ColorTheme): Palette {
  switch (theme) {
    case 'violet-gold':
      // Exact palette from user's reference image:
      // Diamond white & silver starlight with ethereal violet and warm gold accents
      return {
        diamond: new THREE.Color('#ffffff'),
        silver: new THREE.Color('#f1f5f9'),
        purple: new THREE.Color('#c084fc'),
        gold: new THREE.Color('#fbbf24'),
        deepSpace: new THREE.Color('#818cf8'),
      };
    case 'cyber-cyan':
      return {
        diamond: new THREE.Color('#ffffff'),
        silver: new THREE.Color('#e0f2fe'),
        purple: new THREE.Color('#38bdf8'),
        gold: new THREE.Color('#34d399'),
        deepSpace: new THREE.Color('#0284c7'),
      };
    case 'acid-emerald':
      return {
        diamond: new THREE.Color('#ffffff'),
        silver: new THREE.Color('#f0fdf4'),
        purple: new THREE.Color('#4ade80'),
        gold: new THREE.Color('#a3e635'),
        deepSpace: new THREE.Color('#16a34a'),
      };
    case 'solar-amber':
      return {
        diamond: new THREE.Color('#ffffff'),
        silver: new THREE.Color('#fffbeb'),
        purple: new THREE.Color('#fb923c'),
        gold: new THREE.Color('#f59e0b'),
        deepSpace: new THREE.Color('#dc2626'),
      };
    case 'obsidian-white':
    default:
      return {
        diamond: new THREE.Color('#ffffff'),
        silver: new THREE.Color('#f8fafc'),
        purple: new THREE.Color('#cbd5e1'),
        gold: new THREE.Color('#94a3b8'),
        deepSpace: new THREE.Color('#64748b'),
      };
  }
}

/**
 * Calculates particle color with fine diamond-white & silver sheen,
 * subtle cosmic purple, and golden starlight reflections matching the reference image.
 */
function calculateAxonColor(
  x: number,
  y: number,
  z: number,
  palette: Palette,
  isCrest: boolean = false,
  isStar: boolean = false
): THREE.Color {
  const result = new THREE.Color();

  if (isStar) {
    // Deep cosmic background stars: soft diamond-white and faint ethereal violet
    const starHue = Math.random();
    if (starHue > 0.7) {
      result.copy(palette.diamond).multiplyScalar(0.75);
    } else if (starHue > 0.4) {
      result.lerpColors(palette.silver, palette.purple, 0.45).multiplyScalar(0.65);
    } else {
      result.lerpColors(palette.silver, palette.gold, 0.35).multiplyScalar(0.55);
    }
    return result;
  }

  if (isCrest) {
    // Brilliant rim / crest points: intense diamond-white starlight
    result.copy(palette.diamond);
    // Subtle violet edge reflection
    if (x > 1.2 || y > 1.2) {
      result.lerp(palette.purple, 0.18);
    } else if (y < -0.4) {
      result.lerp(palette.gold, 0.22);
    }
    return result;
  }

  // Fluid body coloring:
  // Base is gleaming silver-white
  result.copy(palette.silver);

  // Height and curvature-based light reflections:
  // Upper arch & right descent catch ethereal purple luminescence
  if (y > 0.6 || x > 1.4) {
    const purpleFactor = Math.min(0.65, Math.max(0, (y - 0.4) * 0.35 + (x > 1.0 ? 0.25 : 0)));
    result.lerp(palette.purple, purpleFactor);
  }

  // Lower sweep & interior folds catch warm golden reflections
  if (y < 0.2 || (z > 0.6 && y < 0.8)) {
    const goldFactor = Math.min(0.60, Math.max(0, (0.4 - y) * 0.45 + (z > 0.6 ? 0.2 : 0)));
    result.lerp(palette.gold, goldFactor);
  }

  // Deep cavernous interiors take on deep celestial tone
  if (z < -0.4 && Math.abs(x) < 1.4) {
    result.lerp(palette.deepSpace, 0.40);
  }

  // Subtle sparkle jitter: some points gleam pure diamond
  if (Math.sin(x * 12.0 + y * 9.0 + z * 15.0) > 0.75) {
    result.lerp(palette.diamond, 0.65);
  }

  return result;
}
