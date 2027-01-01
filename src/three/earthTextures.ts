import * as THREE from 'three';

export interface EarthTextureBundle {
  albedoMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  cloudMap: THREE.CanvasTexture;
  dispose: () => void;
}

// Simplified equirectangular continent outlines [lon, lat] for authentic planetary silhouette
// Purely procedural rendering — zero external asset fetches or 404 risk.
const CONTINENT_POLYGONS: Array<Array<[number, number]>> = [
  // North America
  [
    [-168, 66], [-160, 71], [-138, 70], [-125, 71], [-108, 71], [-94, 70],
    [-82, 65], [-77, 58], [-64, 59], [-55, 52], [-66, 44], [-75, 36],
    [-81, 25], [-84, 30], [-96, 28], [-97, 21], [-87, 21], [-83, 10],
    [-78, 8], [-82, 8], [-92, 15], [-105, 19], [-112, 24], [-117, 32],
    [-124, 41], [-125, 49], [-136, 57], [-149, 61], [-161, 56], [-166, 61],
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-22, 70], [-18, 80], [-36, 83], [-58, 81], [-70, 76], [-56, 68],
  ],
  // South America
  [
    [-78, 9], [-68, 11], [-58, 7], [-50, 0], [-35, -6], [-39, -18],
    [-44, -23], [-53, -34], [-62, -41], [-67, -54], [-73, -53], [-75, -43],
    [-71, -30], [-71, -18], [-81, -5], [-79, 2],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [3, 51], [8, 54], [10, 58],
    [5, 61], [12, 67], [22, 70], [31, 69], [33, 60], [27, 54], [21, 55],
    [29, 46], [26, 40], [20, 38], [16, 41], [12, 44], [6, 43], [1, 41], [-5, 36],
  ],
  // UK & Ireland
  [
    [-6, 50], [1, 51], [1, 55], [-3, 58], [-6, 57], [-5, 53],
  ],
  // Iceland
  [
    [-23, 64], [-14, 64], [-14, 66], [-23, 66],
  ],
  // Africa
  [
    [-17, 15], [-16, 22], [-10, 32], [-5, 36], [10, 37], [12, 33], [24, 32],
    [32, 31], [35, 25], [43, 12], [51, 12], [44, 1], [40, -11], [35, -25],
    [26, -34], [18, -34], [14, -22], [11, -6], [8, 4], [-1, 5], [-10, 6], [-15, 11],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -14], [47, -13], [44, -20],
  ],
  // Asia
  [
    [27, 41], [40, 42], [42, 47], [52, 48], [60, 58], [68, 69], [86, 73],
    [108, 75], [134, 71], [162, 68], [176, 65], [162, 59], [156, 51],
    [142, 53], [135, 44], [127, 37], [121, 31], [120, 23], [109, 20],
    [108, 12], [103, 2], [99, 9], [95, 17], [88, 22], [80, 14], [77, 8],
    [72, 21], [66, 25], [56, 26], [51, 22], [45, 13], [38, 20], [34, 31], [36, 36],
  ],
  // Japan
  [
    [130, 31], [135, 34], [141, 36], [145, 43], [141, 44], [139, 39], [131, 33],
  ],
  // Indonesia / Maritime SE Asia
  [
    [96, 4], [105, -6], [115, -8], [117, -4], [109, 1], [102, 2],
  ],
  [
    [118, 2], [126, 2], [125, -5], [119, -5],
  ],
  [
    [131, -2], [142, -5], [149, -10], [141, -9], [132, -5],
  ],
  // Philippines
  [
    [120, 18], [123, 18], [126, 9], [122, 7], [120, 14],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [149, -20],
    [153, -28], [150, -37], [141, -38], [132, -32], [124, -34], [115, -34], [113, -26],
  ],
  // New Zealand
  [
    [168, -46], [174, -41], [178, -37], [175, -35], [172, -41], [167, -44],
  ],
  // Antarctica
  [
    [-180, -72], [-150, -75], [-120, -73], [-90, -72], [-60, -64], [-40, -74],
    [0, -70], [40, -68], [80, -67], [120, -67], [160, -71], [180, -74],
    [180, -90], [-180, -90],
  ],
];

// Artistic global population-light hubs for subtle night-side glow
// Purely aesthetic planetary realism (NOT company offices or branches).
const ARTISTIC_CITY_CLUSTERS: Array<[number, number, number]> = [
  [-74, 40.7, 26], [-87.6, 41.8, 22], [-118.2, 34.0, 22], [-99.1, 19.4, 18],
  [-46.6, -23.5, 22], [-58.4, -34.6, 16], [-0.1, 51.5, 26], [2.3, 48.8, 24],
  [12.5, 41.9, 20], [13.4, 52.5, 22], [37.6, 55.7, 20], [31.2, 30.0, 22],
  [3.4, 6.5, 16], [28.0, -26.2, 16], [55.3, 25.2, 20], [72.8, 19.0, 26],
  [77.2, 28.6, 28], [85.3, 27.7, 16], [88.3, 22.5, 20], [100.5, 13.7, 18],
  [103.8, 1.3, 18], [106.8, -6.2, 16], [116.4, 39.9, 28], [121.5, 31.2, 30],
  [114.2, 22.3, 24], [127.0, 37.5, 22], [139.7, 35.7, 28], [151.2, -33.9, 16],
];

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function project(lon: number, lat: number, w: number, h: number): [number, number] {
  return [((lon + 180) / 360) * w, ((90 - lat) / 180) * h];
}

function drawPolygons(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  fillStyle: string | CanvasGradient,
  strokeStyle?: string,
  lineWidth = 1
) {
  for (const poly of CONTINENT_POLYGONS) {
    ctx.beginPath();
    poly.forEach(([lon, lat], i) => {
      const [x, y] = project(lon, lat, w, h);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }
}

export function createEarthTextureBundle(
  maxAnisotropy: number,
  lowCost = false
): EarthTextureBundle {
  const width = lowCost ? 1024 : 2048;
  const height = lowCost ? 512 : 1024;
  const rand = seededRandom(202701);

  // 1. Albedo Canvas
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = width;
  albedoCanvas.height = height;
  const actx = albedoCanvas.getContext('2d')!;

  const oceanGrad = actx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0.0, '#10213d');
  oceanGrad.addColorStop(0.18, '#081b3b');
  oceanGrad.addColorStop(0.5, '#07224d');
  oceanGrad.addColorStop(0.82, '#081b3b');
  oceanGrad.addColorStop(1.0, '#10213d');
  actx.fillStyle = oceanGrad;
  actx.fillRect(0, 0, width, height);

  // Subtle oceanic bathymetry variation
  for (let i = 0; i < (lowCost ? 45 : 90); i++) {
    const cx = rand() * width;
    const cy = rand() * height;
    const rx = (0.04 + rand() * 0.1) * width;
    const ry = rx * (0.35 + rand() * 0.45);
    const rg = actx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    rg.addColorStop(0, i % 2 === 0 ? 'rgba(30, 82, 158, 0.14)' : 'rgba(2, 10, 28, 0.22)');
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    actx.save();
    actx.translate(cx, cy);
    actx.scale(1, ry / rx);
    actx.fillStyle = rg;
    actx.beginPath();
    actx.arc(0, 0, rx, 0, Math.PI * 2);
    actx.fill();
    actx.restore();
  }

  // Coastal shelf halo
  drawPolygons(actx, width, height, 'rgba(20, 72, 138, 0.4)', 'rgba(56, 189, 248, 0.16)', lowCost ? 5 : 10);

  // Continents with muted realistic midnight-slate / deep emerald-blue topography
  const landGrad = actx.createLinearGradient(0, 0, 0, height);
  landGrad.addColorStop(0.0, '#334663');
  landGrad.addColorStop(0.14, '#1b3042');
  landGrad.addColorStop(0.32, '#1c3b40');
  landGrad.addColorStop(0.5, '#193e3c');
  landGrad.addColorStop(0.68, '#233b3e');
  landGrad.addColorStop(0.84, '#2f4157');
  landGrad.addColorStop(1.0, '#465870');
  drawPolygons(actx, width, height, landGrad, 'rgba(94, 184, 232, 0.35)', lowCost ? 1 : 1.6);

  // Clip organic terrain shading strictly inside land silhouettes
  actx.save();
  actx.beginPath();
  for (const poly of CONTINENT_POLYGONS) {
    poly.forEach(([lon, lat], i) => {
      const [x, y] = project(lon, lat, width, height);
      if (i === 0) actx.moveTo(x, y);
      else actx.lineTo(x, y);
    });
    actx.closePath();
  }
  actx.clip();

  // Warm subtle arid/highland patches for natural color variation
  for (let i = 0; i < (lowCost ? 80 : 160); i++) {
    const px = rand() * width;
    const py = (0.12 + rand() * 0.76) * height;
    const r = (0.015 + rand() * 0.05) * width;
    const g = actx.createRadialGradient(px, py, 0, px, py, r);
    const tone =
      i % 3 === 0
        ? 'rgba(122, 102, 72, 0.14)'
        : i % 3 === 1
          ? 'rgba(34, 86, 78, 0.18)'
          : 'rgba(15, 29, 48, 0.2)';
    g.addColorStop(0, tone);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    actx.fillStyle = g;
    actx.beginPath();
    actx.arc(px, py, r, 0, Math.PI * 2);
    actx.fill();
  }
  actx.restore();

  // Delicate cartographic latitude/longitude graticule
  actx.strokeStyle = 'rgba(148, 197, 255, 0.065)';
  actx.lineWidth = 1;
  for (let lon = -150; lon <= 180; lon += 30) {
    const [x] = project(lon, 0, width, height);
    actx.beginPath();
    actx.moveTo(x, 0);
    actx.lineTo(x, height);
    actx.stroke();
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const [, y] = project(0, lat, width, height);
    actx.beginPath();
    actx.moveTo(0, y);
    actx.lineTo(width, y);
    actx.stroke();
  }

  // 2. Roughness Canvas (oceans smoother/specular ~0.3, continents matte ~0.82)
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rctx = roughCanvas.getContext('2d')!;
  rctx.fillStyle = '#4c4c4c'; // ~0.30 ocean roughness
  rctx.fillRect(0, 0, width, height);
  drawPolygons(rctx, width, height, '#d4d4d4'); // ~0.83 land roughness

  // 3. Bump Canvas
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bctx = bumpCanvas.getContext('2d')!;
  bctx.fillStyle = '#181818';
  bctx.fillRect(0, 0, width, height);
  drawPolygons(bctx, width, height, '#7c7c7c', '#b0b0b0', lowCost ? 1.5 : 3);

  // Subtle ridge texture on land
  bctx.save();
  bctx.beginPath();
  for (const poly of CONTINENT_POLYGONS) {
    poly.forEach(([lon, lat], i) => {
      const [x, y] = project(lon, lat, width, height);
      if (i === 0) bctx.moveTo(x, y);
      else bctx.lineTo(x, y);
    });
    bctx.closePath();
  }
  bctx.clip();
  for (let i = 0; i < (lowCost ? 240 : 480); i++) {
    const bx = rand() * width;
    const by = rand() * height;
    const br = 2 + rand() * (lowCost ? 8 : 16);
    const bg = bctx.createRadialGradient(bx, by, 0, bx, by, br);
    bg.addColorStop(0, 'rgba(235,235,235,0.22)');
    bg.addColorStop(1, 'rgba(120,120,120,0)');
    bctx.fillStyle = bg;
    bctx.beginPath();
    bctx.arc(bx, by, br, 0, Math.PI * 2);
    bctx.fill();
  }
  bctx.restore();

  // 4. Emissive Night-Lights Canvas (subtle warm amber/gold population glow)
  const emissiveCanvas = document.createElement('canvas');
  emissiveCanvas.width = width;
  emissiveCanvas.height = height;
  const ectx = emissiveCanvas.getContext('2d')!;
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, width, height);

  for (const [lon, lat, count] of ARTISTIC_CITY_CLUSTERS) {
    const [cx, cy] = project(lon, lat, width, height);
    const glowR = (lowCost ? 9 : 18);
    const rg = ectx.createRadialGradient(cx, cy, 0, cx, cy, glowR);
    rg.addColorStop(0, 'rgba(245, 200, 108, 0.52)');
    rg.addColorStop(0.5, 'rgba(212, 160, 62, 0.14)');
    rg.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ectx.fillStyle = rg;
    ectx.beginPath();
    ectx.arc(cx, cy, glowR, 0, Math.PI * 2);
    ectx.fill();

    for (let j = 0; j < count; j++) {
      const ox = (rand() - 0.5) * (lowCost ? 24 : 46);
      const oy = (rand() - 0.5) * (lowCost ? 16 : 30);
      const size = (lowCost ? 0.9 : 1.5) * (0.6 + rand() * 0.9);
      ectx.fillStyle = rand() > 0.35 ? 'rgba(255, 224, 150, 0.85)' : 'rgba(130, 200, 255, 0.55)';
      ectx.beginPath();
      ectx.arc(cx + ox, cy + oy, size, 0, Math.PI * 2);
      ectx.fill();
    }
  }

  // 5. Procedural Cloud Wisps Canvas
  const cloudCanvas = document.createElement('canvas');
  cloudCanvas.width = width;
  cloudCanvas.height = height;
  const cctx = cloudCanvas.getContext('2d')!;
  cctx.clearRect(0, 0, width, height);

  for (let i = 0; i < (lowCost ? 90 : 180); i++) {
    const x = rand() * width;
    const y = (0.06 + rand() * 0.88) * height;
    const rx = (0.025 + rand() * 0.085) * width;
    const ry = rx * (0.2 + rand() * 0.25);
    const cg = cctx.createRadialGradient(x, y, 0, x, y, rx);
    cg.addColorStop(0, `rgba(218, 236, 255, ${0.06 + rand() * 0.12})`);
    cg.addColorStop(1, 'rgba(218, 236, 255, 0)');
    cctx.save();
    cctx.translate(x, y);
    cctx.rotate((rand() - 0.5) * 0.35);
    cctx.scale(1, ry / rx);
    cctx.fillStyle = cg;
    cctx.beginPath();
    cctx.arc(0, 0, rx, 0, Math.PI * 2);
    cctx.fill();
    cctx.restore();
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = maxAnisotropy;

  const emissiveMap = new THREE.CanvasTexture(emissiveCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.anisotropy = maxAnisotropy;

  const cloudMap = new THREE.CanvasTexture(cloudCanvas);
  cloudMap.colorSpace = THREE.SRGBColorSpace;
  cloudMap.anisotropy = maxAnisotropy;

  return {
    albedoMap,
    roughnessMap,
    bumpMap,
    emissiveMap,
    cloudMap,
    dispose: () => {
      albedoMap.dispose();
      roughnessMap.dispose();
      bumpMap.dispose();
      emissiveMap.dispose();
      cloudMap.dispose();
    },
  };
}
