// ============================================================
// Pulih — Hero 3D accent (Three.js)
// Smartphone low-poly dengan layar "pulse" (detak pemulihan),
// cincin orbit, dan partikel emerald. Di-bundle oleh esbuild
// menjadi assets/js/hero-three.bundle.js (IIFE: window.PulihHero).
// ============================================================
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferGeometry,
  DirectionalLight,
  EdgesGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  ShapeGeometry,
  TorusGeometry,
  WebGLRenderer,
} from "three";

function roundedRectShape(w, h, r) {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function buildPulse(sceneHelpers) {
  // Garis detak (ECG) di layar HP, dibentuk dari potongan bidang tipis.
  const pulsePoints = [
    [-0.72, 0.16],
    [-0.38, 0.16],
    [-0.24, 0.36],
    [-0.08, -0.3],
    [0.08, 0.64],
    [0.24, -0.06],
    [0.38, 0.16],
    [0.72, 0.16],
  ];
  const material = new MeshBasicMaterial({ color: 0x4ade80, toneMapped: false });
  const glowMaterial = new MeshBasicMaterial({
    color: 0x22c55e,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    toneMapped: false,
  });

  const group = new Group();
  const z = 0.164;

  for (let i = 0; i < pulsePoints.length - 1; i++) {
    const [x1, y1] = pulsePoints[i];
    const [x2, y2] = pulsePoints[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;

    const glow = new Mesh(new PlaneGeometry(len + 0.06, 0.16), glowMaterial);
    glow.position.set(mx, my, z - 0.002);
    glow.rotation.z = angle;
    group.add(glow);

    const seg = new Mesh(new PlaneGeometry(len + 0.038, 0.042), material);
    seg.position.set(mx, my, z);
    seg.rotation.z = angle;
    group.add(seg);
  }

  // Baris status kecil di bawah garis detak.
  const barMaterial = new MeshBasicMaterial({ color: 0x2f8f63, transparent: true, opacity: 0.85, toneMapped: false });
  const bars = [
    [-0.48, -0.28, 0.46],
    [-0.57, -0.46, 0.28],
    [-0.52, -0.64, 0.38],
  ];
  for (const [x, y, w] of bars) {
    const bar = new Mesh(new PlaneGeometry(w, 0.04), barMaterial);
    bar.position.set(x, y, z);
    group.add(bar);
  }

  // Titik akhir garis detak.
  const dot = new Mesh(new PlaneGeometry(0.085, 0.085), material);
  dot.position.set(0.72, 0.16, z + 0.001);
  dot.rotation.z = Math.PI / 4;
  group.add(dot);

  sceneHelpers.add(group);
  return group;
}

/**
 * Inisialisasi scene 3D pada elemen canvas.
 * @param {HTMLCanvasElement} canvas
 * @returns {boolean} true bila renderer WebGL berhasil dibuat.
 */
export function initHeroScene(canvas) {
  if (!canvas || !canvas.parentElement) return false;

  let renderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch (error) {
    console.warn("[Pulih] WebGL tidak tersedia, memakai ilustrasi fallback.", error);
    return false;
  }

  const container = canvas.parentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmall = window.matchMedia("(max-width: 640px)").matches;

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 1.75));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 60);

  // ---------- Lighting ----------
  const hemi = new HemisphereLight(0xa7f3d0, 0x061413, 1.1);
  scene.add(hemi);

  const key = new DirectionalLight(0x9ff5c8, 2.8);
  key.position.set(4.5, 5.5, 6);
  scene.add(key);

  const rim = new DirectionalLight(0x34d399, 1.4);
  rim.position.set(-5, -1.5, 3.5);
  scene.add(rim);

  const ember = new PointLight(0x22c55e, 55, 16, 2);
  ember.position.set(-3.4, 2.6, 3.6);
  scene.add(ember);

  // ---------- Rig ----------
  const rig = new Group();
  rig.position.set(0, 0.05, 0);
  scene.add(rig);

  const phone = new Group();
  rig.add(phone);

  // Body HP (rounded slab)
  const W = 2.12;
  const H = 4.42;
  const D = 0.2;
  const Bevel = 0.055;

  const bodyShape = roundedRectShape(W, H, 0.36);
  const bodyGeo = new ExtrudeGeometry(bodyShape, {
    depth: D,
    bevelEnabled: true,
    bevelThickness: Bevel,
    bevelSize: Bevel,
    bevelSegments: 3,
    curveSegments: 10,
  });
  bodyGeo.center();

  const bodyMat = new MeshPhysicalMaterial({
    color: 0x113a34,
    metalness: 0.55,
    roughness: 0.3,
    clearcoat: 0.7,
    clearcoatRoughness: 0.28,
  });
  const body = new Mesh(bodyGeo, bodyMat);
  phone.add(body);

  // Garis tepi emerald
  const edges = new LineSegments(
    new EdgesGeometry(bodyGeo, 26),
    new LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.6, toneMapped: false })
  );
  edges.scale.setScalar(1.002);
  phone.add(edges);

  // Layar
  const screenW = 1.88;
  const screenH = 4.06;
  const screenGeo = new ShapeGeometry(roundedRectShape(screenW, screenH, 0.29), 10);
  const screen = new Mesh(screenGeo, new MeshBasicMaterial({ color: 0x04110f, toneMapped: false }));
  screen.position.z = 0.163;
  phone.add(screen);

  // Bingkai layar halus
  const bezel = new LineSegments(
    new EdgesGeometry(new ShapeGeometry(roundedRectShape(screenW, screenH, 0.29), 10), 40),
    new LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.35, toneMapped: false })
  );
  bezel.position.z = 0.165;
  phone.add(bezel);

  // Pulse line + status bars
  buildPulse(phone);

  // Dynamic island
  const island = new Mesh(
    new ShapeGeometry(roundedRectShape(0.56, 0.075, 0.037), 6),
    new MeshBasicMaterial({ color: 0x010807, toneMapped: false })
  );
  island.position.set(0, 1.82, 0.166);
  phone.add(island);

  // Kamera belakang (terlihat samar saat HP berputar)
  const camModule = new Mesh(
    new ShapeGeometry(roundedRectShape(0.72, 0.72, 0.2), 6),
    new MeshBasicMaterial({ color: 0x0a201d, toneMapped: false })
  );
  camModule.position.set(-0.55, 1.55, -0.163);
  camModule.rotation.y = Math.PI;
  phone.add(camModule);

  // ---------- Orbit rings ----------
  const ringMat1 = new MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.38,
    toneMapped: false,
  });
  const ring1 = new Mesh(new TorusGeometry(2.62, 0.011, 8, 160), ringMat1);
  ring1.rotation.set(1.18, 0.08, 0);
  ring1.position.z = -0.25;
  rig.add(ring1);

  const ringMat2 = new MeshBasicMaterial({
    color: 0x4ade80,
    transparent: true,
    opacity: 0.2,
    toneMapped: false,
  });
  const ring2 = new Mesh(new TorusGeometry(3.02, 0.007, 8, 160), ringMat2);
  ring2.rotation.set(1.34, -0.22, 0.3);
  ring2.position.z = -0.5;
  rig.add(ring2);

  // ---------- Particles ----------
  const count = isSmall ? 64 : 118;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 2.2 + Math.random() * 3.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.cos(phi) * 0.82;
    positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.55 - 0.6;
  }
  const particleGeo = new BufferGeometry();
  particleGeo.setAttribute("position", new Float32BufferAttribute(positions, 3));
  const particleMat = new PointsMaterial({
    color: 0x86efac,
    size: 0.085,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const particles = new Points(particleGeo, particleMat);
  scene.add(particles);

  // ---------- Camera fit ----------
  const baseRotY = -0.42;
  const baseRotX = 0.06;
  rig.rotation.set(baseRotX, baseRotY, 0);

  function fit() {
    const rect = container.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 1.75));
    renderer.setSize(w, h, false);

    const aspect = w / h;
    camera.aspect = aspect;
    const vFov = (camera.fov * Math.PI) / 180;
    const halfTan = Math.tan(vFov / 2);
    const distH = 5.9 / 2 / halfTan;
    const distW = 6.3 / 2 / (halfTan * aspect);
    camera.position.set(0, 0, Math.max(distH, distW) * 1.02);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  fit();

  // ---------- Interaction & loop ----------
  const pointer = { x: 0, y: 0 };
  const smooth = { x: 0, y: 0 };

  function onPointerMove(event) {
    pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  }

  let running = false;
  let inView = true;
  let pageVisible = document.visibilityState !== "hidden";

  const renderFrame = (time) => {
    const t = time * 0.001;

    smooth.x += (pointer.x - smooth.x) * 0.045;
    smooth.y += (pointer.y - smooth.y) * 0.045;

    rig.rotation.y = baseRotY + Math.sin(t * 0.36) * 0.26 + smooth.x * 0.24;
    rig.rotation.x = baseRotX + Math.sin(t * 0.5) * 0.055 + smooth.y * 0.1;
    phone.position.y = Math.sin(t * 0.85) * 0.09;

    ring1.rotation.z = t * 0.08;
    ring2.rotation.z = 0.3 - t * 0.06;

    particles.rotation.y = t * 0.022;
    particles.position.y = Math.sin(t * 0.3) * 0.08;

    renderer.render(scene, camera);
  };

  const pump = (time) => {
    if (!running) return;
    renderFrame(time || 0);
  };

  function syncLoop() {
    const shouldRun = !reduceMotion && inView && pageVisible;
    if (reduceMotion) {
      renderFrame(0);
      return;
    }
    if (shouldRun && !running) {
      running = true;
      renderer.setAnimationLoop(pump);
    } else if (!shouldRun && running) {
      running = false;
      renderer.setAnimationLoop(null);
    }
  }

  // Resize
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => {
      fit();
      if (reduceMotion) renderFrame(0);
    });
    ro.observe(container);
  } else {
    window.addEventListener("resize", fit, { passive: true });
  }

  // Pause saat keluar viewport / tab tidak aktif
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(container);
  }

  document.addEventListener("visibilitychange", () => {
    pageVisible = document.visibilityState !== "hidden";
    syncLoop();
  });

  if (!reduceMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }

  // Render pertama & mulai loop
  renderFrame(0);
  syncLoop();

  return true;
}
