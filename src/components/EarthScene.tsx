import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Pause, Play, RotateCcw, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { createEarthTextureBundle } from '../three/earthTextures';

export interface GlobeMarker {
  id: string;
  label: string;
  coords: [number, number];
  accentHex?: string;
}

interface EarthSceneProps {
  reducedMotion: boolean;
  skip3D: boolean;
  markers?: GlobeMarker[];
  activeCoords?: [number, number] | null;
  onSelectMarker?: (id: string) => void;
  compact?: boolean;
  showDock?: boolean;
  onSwitchTo2D?: () => void;
}

const DEFAULT_MARKERS: GlobeMarker[] = [
  { id: 'kathmandu', label: 'South Asia', coords: [27.7172, 85.324], accentHex: '#D4AF37' },
  { id: 'dubai', label: 'Middle East', coords: [25.2048, 55.2708], accentHex: '#38BDF8' },
  { id: 'london', label: 'Europe', coords: [51.5072, -0.1276], accentHex: '#38BDF8' },
  { id: 'tokyo', label: 'East Asia', coords: [35.6762, 139.6503], accentHex: '#D4AF37' },
  { id: 'nairobi', label: 'East Africa', coords: [-1.2921, 36.8219], accentHex: '#38BDF8' },
  { id: 'newyork', label: 'Americas', coords: [40.7128, -74.006], accentHex: '#D4AF37' },
  { id: 'singapore', label: 'SE Asia', coords: [1.3521, 103.8198], accentHex: '#38BDF8' },
];

const GLOBE_RADIUS = 1.95;

// Pre-allocated math helpers outside animation loop to keep GC zero
const _tmpVecA = new THREE.Vector3();
const _tmpVecB = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpMatrix = new THREE.Matrix4();
const _tmpScale = new THREE.Vector3();
const _tmpColor = new THREE.Color();
const _upAxis = new THREE.Vector3(0, 1, 0);

function latLonToVec3(lat: number, lon: number, radius: number, target = new THREE.Vector3()): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return target.set(x, y, z);
}

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function EarthScene({
  reducedMotion,
  skip3D,
  markers = DEFAULT_MARKERS,
  activeCoords = null,
  onSelectMarker,
  compact = false,
  showDock = true,
  onSwitchTo2D,
}: EarthSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [paused, setPaused] = useState(false);
  const [dockOpen, setDockOpen] = useState(false);

  // Refs synced to live props without tearing down WebGL context
  const reducedMotionRef = useRef(reducedMotion);
  const pausedRef = useRef(paused);
  const targetCoordsRef = useRef<[number, number] | null>(activeCoords);
  const resetViewSignalRef = useRef(0);
  const onSelectMarkerRef = useRef(onSelectMarker);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    targetCoordsRef.current = activeCoords;
  }, [activeCoords]);

  useEffect(() => {
    onSelectMarkerRef.current = onSelectMarker;
  }, [onSelectMarker]);

  useEffect(() => {
    if (skip3D) return;
    if (!hasWebGL()) {
      setWebglReady(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040711, 0.045);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const defaultCameraPos = new THREE.Vector3(0.45, 0.72, compact ? 5.9 : 5.75);
    camera.position.copy(defaultCameraPos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D Earth illustrating global humanitarian collaboration'
    );

    // Environment reflections for brushed gold orbital meridian rings
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Warm key / cool fill / crisp sky rim studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0x88b8ff, 0x0b1630, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.15);
    keyLight.position.set(5.5, 3.2, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.35);
    rimLight.position.set(-5.0, -1.8, -4.2);
    scene.add(rimLight);

    const accentGoldLight = new THREE.PointLight(0xd4af37, 0.7, 16);
    accentGoldLight.position.set(-3.2, 2.8, 3.2);
    scene.add(accentGoldLight);

    // Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createEarthTextureBundle(maxAniso, isSoftwareGl);

    // Root composite Earth group (rotates gently around Y axis)
    const globeGroup = new THREE.Group();
    globeGroup.rotation.y = -2.25; // Open facing South Asia / Europe / Africa arc
    globeGroup.rotation.z = THREE.MathUtils.degToRad(14.5); // subtle axial inclination
    scene.add(globeGroup);

    // Part 1: Primary Earth PBR Sphere
    const earthGeo = new THREE.SphereGeometry(GLOBE_RADIUS, 64, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: textures.albedoMap,
      roughnessMap: textures.roughnessMap,
      bumpMap: textures.bumpMap,
      bumpScale: 0.025,
      emissive: new THREE.Color(0xffca6b),
      emissiveMap: textures.emissiveMap,
      emissiveIntensity: 0.55,
      metalness: 0.14,
      roughness: 1.0,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // Part 2: Drifting Translucent Cloud Layer
    const cloudGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.014, 48, 36);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: textures.cloudMap,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      roughness: 0.9,
      metalness: 0.0,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudMesh.renderOrder = 1;
    globeGroup.add(cloudMesh);

    // Part 3: Delicate Outer Coordinate Shell
    const gridGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.028, 32, 20);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.045,
      depthWrite: false,
    });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    globeGroup.add(gridMesh);

    // Part 4: Custom GLSL Fresnel Atmospheric Scattering Rim
    const atmoGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 1.135, 56, 40);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uColorInner: { value: new THREE.Color('#38bdf8') },
        uColorOuter: { value: new THREE.Color('#1e40af') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorInner;
        uniform vec3 uColorOuter;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec3 viewDir = normalize(vViewPos);
          float rim = pow(clamp(0.68 - dot(vNormal, viewDir), 0.0, 1.0), 3.4);
          vec3 col = mix(uColorOuter, uColorInner, rim);
          gl_FragColor = vec4(col, rim * 0.72);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    atmoMesh.renderOrder = 3;
    globeGroup.add(atmoMesh);

    // Part 5: Brushed Gold Orbital Meridian & Equatorial Rings (metallic accent)
    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.92,
      roughness: 0.24,
      transparent: true,
      opacity: 0.55,
    });
    const silverArcMat = new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      metalness: 0.85,
      roughness: 0.3,
      transparent: true,
      opacity: 0.28,
    });

    const ringGeo1 = new THREE.TorusGeometry(GLOBE_RADIUS * 1.24, 0.006, 12, 128);
    const ringMesh1 = new THREE.Mesh(ringGeo1, goldRingMat);
    ringMesh1.rotation.x = Math.PI / 2.25;
    ringMesh1.rotation.y = 0.22;
    scene.add(ringMesh1);

    const ringGeo2 = new THREE.TorusGeometry(GLOBE_RADIUS * 1.33, 0.004, 10, 128);
    const ringMesh2 = new THREE.Mesh(ringGeo2, silverArcMat);
    ringMesh2.rotation.x = Math.PI / 2.75;
    ringMesh2.rotation.z = -0.35;
    scene.add(ringMesh2);

    // Part 6: Illuminated Conceptual Network Nodes (3-part composite pin)
    const markerGroup = new THREE.Group();
    globeGroup.add(markerGroup);

    const beaconHitTargets: THREE.Object3D[] = [];
    const pinCoreGeo = new THREE.SphereGeometry(0.032, 14, 14);
    const pinRingGeo = new THREE.RingGeometry(0.048, 0.068, 24);
    const pinStemGeo = new THREE.CylinderGeometry(0.004, 0.008, 0.14, 8);
    const nodePositions: THREE.Vector3[] = [];
    const ringMaterials: THREE.MeshBasicMaterial[] = [];
    const disposables: Array<{ dispose: () => void }> = [
      earthGeo, earthMat, cloudGeo, cloudMat, gridGeo, gridMat,
      atmoGeo, atmoMat, goldRingMat, silverArcMat, ringGeo1, ringGeo2,
      pinCoreGeo, pinRingGeo, pinStemGeo,
    ];

    markers.forEach((marker) => {
      const pos = latLonToVec3(marker.coords[0], marker.coords[1], GLOBE_RADIUS + 0.015);
      nodePositions.push(pos.clone());

      const colorHex = marker.accentHex ?? '#38BDF8';
      const node = new THREE.Group();
      node.position.copy(pos);
      const normal = pos.clone().normalize();
      node.quaternion.setFromUnitVectors(_upAxis, normal);

      const coreMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const stemMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.72,
      });
      const rMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.58,
      });
      disposables.push(coreMat, stemMat, rMat);
      ringMaterials.push(rMat);

      const stem = new THREE.Mesh(pinStemGeo, stemMat);
      stem.position.y = 0.07;
      node.add(stem);

      const core = new THREE.Mesh(pinCoreGeo, coreMat);
      core.position.y = 0.145;
      core.userData.markerId = marker.id;
      node.add(core);
      beaconHitTargets.push(core);

      const baseRing = new THREE.Mesh(pinRingGeo, rMat);
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = 0.008;
      node.add(baseRing);

      markerGroup.add(node);
    });

    // Part 7: Subtle Quadratic Bezier Arcs + Animated Signal Beads
    const arcCurves: THREE.QuadraticBezierCurve3[] = [];
    const arcLinesGroup = new THREE.Group();
    globeGroup.add(arcLinesGroup);

    const beadGeo = new THREE.SphereGeometry(0.022, 10, 10);
    const beadMatBlue = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    const beadMatGold = new THREE.MeshBasicMaterial({ color: 0xfde68a });
    disposables.push(beadGeo, beadMatBlue, beadMatGold);

    const signalBeads: Array<{ mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; offset: number; speed: number }> = [];

    for (let i = 0; i < nodePositions.length; i++) {
      const start = nodePositions[i];
      const end = nodePositions[(i + 1) % nodePositions.length];
      const dist = start.distanceTo(end);
      const mid = start
        .clone()
        .add(end)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + Math.min(0.62, 0.24 + dist * 0.14));

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      arcCurves.push(curve);

      const curvePts = curve.getPoints(36);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(curvePts);
      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0xd4af37,
        transparent: true,
        opacity: 0.34,
      });
      disposables.push(lineGeo, lineMat);
      arcLinesGroup.add(new THREE.Line(lineGeo, lineMat));

      const bead = new THREE.Mesh(beadGeo, i % 2 === 0 ? beadMatBlue : beadMatGold);
      globeGroup.add(bead);
      signalBeads.push({
        mesh: bead,
        curve,
        offset: i / Math.max(1, nodePositions.length),
        speed: 0.11 + (i % 3) * 0.028,
      });
    }

    // Highlighted selected marker beacon
    const highlightGroup = new THREE.Group();
    const hlRingGeo = new THREE.RingGeometry(0.085, 0.118, 32);
    const hlRingMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const hlCoreGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const hlCoreMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    disposables.push(hlRingGeo, hlRingMat, hlCoreGeo, hlCoreMat);

    const hlRing = new THREE.Mesh(hlRingGeo, hlRingMat);
    hlRing.rotation.x = Math.PI / 2;
    highlightGroup.add(hlRing);

    const hlCore = new THREE.Mesh(hlCoreGeo, hlCoreMat);
    hlCore.position.y = 0.04;
    highlightGroup.add(hlCore);
    highlightGroup.visible = false;
    globeGroup.add(highlightGroup);

    // Part 8: Instanced Starfield with subtle tint variation
    const starCount = 420;
    const starGeo = new THREE.OctahedronGeometry(0.024, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 });
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    disposables.push(starGeo, starMat);

    let seed = 4291;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < starCount; i++) {
      const r = 8.5 + nextRand() * 14.0;
      const theta = nextRand() * Math.PI * 2;
      const phi = Math.acos(2 * nextRand() - 1);
      _tmpVecA.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      const s = 0.55 + nextRand() * 1.15;
      _tmpScale.set(s, s, s);
      _tmpQuat.identity();
      _tmpMatrix.compose(_tmpVecA, _tmpQuat, _tmpScale);
      stars.setMatrixAt(i, _tmpMatrix);

      const tintPick = nextRand();
      if (tintPick > 0.82) _tmpColor.set('#fde68a');
      else if (tintPick > 0.45) _tmpColor.set('#bae6fd');
      else _tmpColor.set('#f8fafc');
      stars.setColorAt(i, _tmpColor);
    }
    stars.instanceMatrix.needsUpdate = true;
    if (stars.instanceColor) stars.instanceColor.needsUpdate = true;
    stars.computeBoundingSphere();
    scene.add(stars);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    controls.rotateSpeed = 0.5;
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = (4 * Math.PI) / 5;

    let userInteracting = false;
    let lastResetSignal = resetViewSignalRef.current;
    let smoothTargetRotY: number | null = null;
    let lastCoordsKey = '';

    const handleControlStart = () => {
      userInteracting = true;
      smoothTargetRotY = null;
    };
    const handleControlEnd = () => {
      userInteracting = false;
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('end', handleControlEnd);

    // Raycasting for clicking beacons directly
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (dx * dx + dy * dy > 36 || !onSelectMarkerRef.current) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(beaconHitTargets, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.markerId;
        if (typeof id === 'string') onSelectMarkerRef.current(id);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // WebGL context safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    const onContextRestored = () => {
      setWebglReady(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Animation loop with software WebGL fence pacing
    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const isMotionActive = !reducedMotionRef.current && !pausedRef.current;
      if (isMotionActive) {
        elapsed += delta;
      }

      // Check reset signal
      if (resetViewSignalRef.current !== lastResetSignal) {
        lastResetSignal = resetViewSignalRef.current;
        camera.position.copy(defaultCameraPos);
        controls.target.set(0, 0, 0);
        smoothTargetRotY = -2.25;
      }

      // Update highlighted domain marker
      const coords = targetCoordsRef.current;
      const coordsKey = coords ? `${coords[0]},${coords[1]}` : '';
      if (coords && coordsKey !== lastCoordsKey) {
        lastCoordsKey = coordsKey;
        latLonToVec3(coords[0], coords[1], GLOBE_RADIUS + 0.025, _tmpVecA);
        highlightGroup.position.copy(_tmpVecA);
        _tmpVecB.copy(_tmpVecA).normalize();
        highlightGroup.quaternion.setFromUnitVectors(_upAxis, _tmpVecB);
        highlightGroup.visible = true;

        // Smoothly rotate globe longitude toward camera front
        const lonRad = THREE.MathUtils.degToRad(coords[1] + 90);
        smoothTargetRotY = -lonRad;
      } else if (!coords && lastCoordsKey !== '') {
        lastCoordsKey = '';
        highlightGroup.visible = false;
      }

      if (smoothTargetRotY !== null && !userInteracting) {
        const diff = smoothTargetRotY - globeGroup.rotation.y;
        globeGroup.rotation.y = THREE.MathUtils.damp(globeGroup.rotation.y, smoothTargetRotY, 4.0, delta);
        if (Math.abs(diff) < 0.01) {
          smoothTargetRotY = null;
        }
      } else if (isMotionActive && !userInteracting && !coords) {
        globeGroup.rotation.y += delta * 0.095;
      }

      if (isMotionActive) {
        cloudMesh.rotation.y += delta * 0.024;
        ringMesh1.rotation.z += delta * 0.032;
        ringMesh2.rotation.z -= delta * 0.022;
      }

      // Move photon beads along Bezier arcs (zero allocation)
      signalBeads.forEach((item) => {
        const t = (item.offset + elapsed * item.speed) % 1;
        item.curve.getPoint(t, _tmpVecA);
        item.mesh.position.copy(_tmpVecA);
        item.mesh.visible = true;
      });

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      ro.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('end', handleControlEnd);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      textures.dispose();
      envTarget.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [skip3D, compact, markers]);

  // Polished non-3D / reduced-hardware SVG & CSS globe fallback
  if (skip3D || !webglReady) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border hairline bg-[#060c1a]"
        role="img"
        aria-label="Static 2D Earth illustration representing global collaboration"
      >
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 55% 45%, rgba(37, 99, 235, 0.25), rgba(4, 7, 17, 0.96) 70%)',
          }}
        />
        <svg
          viewBox="0 0 360 360"
          className="relative z-10 h-64 w-64 sm:h-80 sm:w-80"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="globeFallback" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="55%" stopColor="#0a1c42" />
              <stop offset="100%" stopColor="#040711" />
            </radialGradient>
          </defs>
          <circle cx="180" cy="180" r="142" fill="none" stroke="rgba(212,175,55,0.28)" strokeWidth="1" />
          <circle cx="180" cy="180" r="118" fill="url(#globeFallback)" stroke="rgba(56,189,248,0.45)" strokeWidth="1.2" />
          <ellipse cx="180" cy="180" rx="118" ry="42" fill="none" stroke="rgba(148,197,255,0.2)" strokeWidth="0.8" />
          <ellipse cx="180" cy="180" rx="54" ry="118" fill="none" stroke="rgba(148,197,255,0.2)" strokeWidth="0.8" />
          <line x1="62" y1="180" x2="298" y2="180" stroke="rgba(148,197,255,0.18)" strokeWidth="0.8" />
          <path d="M 105 148 Q 180 95 256 154" fill="none" stroke="rgba(56,189,248,0.75)" strokeWidth="1.2" />
          <path d="M 140 220 Q 190 155 248 205" fill="none" stroke="rgba(212,175,55,0.75)" strokeWidth="1.2" />
          <circle cx="105" cy="148" r="3.5" fill="#D4AF37" />
          <circle cx="184" cy="132" r="3.5" fill="#38BDF8" />
          <circle cx="256" cy="154" r="3.5" fill="#D4AF37" />
          <circle cx="140" cy="220" r="3" fill="#38BDF8" />
          <circle cx="248" cy="205" r="3" fill="#38BDF8" />
        </svg>
        <p className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-xs text-slate-400">
          {!webglReady ? '2D globe fallback (WebGL unavailable)' : '2D lite mode active'}
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Isolated WebGL canvas mount point */}
      <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Collapsible compact bottom control dock (solid rgba surface — zero backdrop-filter over WebGL) */}
      {showDock && (
        <div className="pointer-events-auto absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center">
          <button
            type="button"
            onClick={() => setDockOpen((v) => !v)}
            aria-expanded={dockOpen}
            className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-slate-700/70 bg-[#070e1d]/92 px-3 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            {dockOpen ? (
              <>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>Hide controls</span>
              </>
            ) : (
              <>
                <SlidersHorizontal className="h-3 w-3 text-[#d4af37]" aria-hidden="true" />
                <span>Globe controls</span>
              </>
            )}
          </button>

          {dockOpen && (
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-700/75 bg-[#070e1d]/95 px-2.5 py-2 shadow-lg">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>

              <span className="h-4 w-px bg-slate-700/80" aria-hidden="true" />

              <button
                type="button"
                onClick={() => {
                  resetViewSignalRef.current += 1;
                }}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>Reset view</span>
              </button>

              {onSwitchTo2D && (
                <>
                  <span className="h-4 w-px bg-slate-700/80" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={onSwitchTo2D}
                    className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white whitespace-nowrap shrink-0"
                  >
                    2D mode
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
