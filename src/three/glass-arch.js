import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Home hero centrepiece: a glass-blue 3D tooth arch.
// The mesh is a REAL upper dental arch scan (NIH 3D Print Exchange entry
// 3DPX-003002, public domain) — the same mesh as the "Scan" card in the
// How-it-works section. No AI-generated image or model is used.
//
// Drag horizontally to turn the arch. It turns slowly by itself.

const BASE_TILT = 0.16;
const BASE_YAW = 0.5;
const AUTO_SPIN = 0.00016; // radians per ms

function makeBackground() {
  const c = document.createElement("canvas");
  c.width = 16;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "#fcfdff");
  g.addColorStop(0.55, "#f5f9ff");
  g.addColorStop(1, "#e9f3ff");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlow() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(110,180,255,0.90)");
  g.addColorStop(0.35, "rgba(150,205,255,0.48)");
  g.addColorStop(0.7, "rgba(190,224,255,0.16)");
  g.addColorStop(1, "rgba(210,235,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initGlassArch(canvas, { url, onReady, onError } = {}) {
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch (error) {
    console.warn("WebGL is not available for the hero 3D tooth.", error);
    onError?.(error);
    return null;
  }
  const isSmall = window.matchMedia("(max-width: 767px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.background = makeBackground();

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();

  const fov = 28;
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 40);

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xbfdcff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 3.4);
  key.position.set(3, 4.5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x5aa8ff, 2.4);
  fill.position.set(-4, 1.5, -2.5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 2.6);
  rim.position.set(0.5, -1.6, 3.2);
  scene.add(rim);

  /* ---------- Soft blue halo behind the arch ---------- */
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlow(),
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    }),
  );
  glow.renderOrder = -1;
  glow.position.set(0, -0.04, -0.7);
  glow.scale.set(2.3, 2.3, 1);
  scene.add(glow);

  /* ---------- Glass material ---------- */
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xf4faff,
    transmission: 1,
    thickness: 1.25,
    roughness: 0.03,
    metalness: 0,
    ior: 1.5,
    attenuationColor: new THREE.Color(0x1878ff),
    attenuationDistance: 0.46,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    specularIntensity: 1,
    envMapIntensity: 1.9,
    side: THREE.DoubleSide,
  });

  /* ---------- Groups ---------- */
  const root = new THREE.Group();
  scene.add(root);
  const arch = new THREE.Group();
  arch.rotation.set(BASE_TILT, BASE_YAW, -0.05);
  root.add(arch);

  /* ---------- State ---------- */
  let mesh = null;
  let ready = false;
  let rafId = 0;
  let running = false;
  let visible = true;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  let yaw = BASE_YAW;
  let targetYaw = BASE_YAW;
  let dist = 3.6;
  let radius = 0.56;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fitCamera() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    const aspect = w / h;
    const fillW = aspect >= 1.45 ? 0.42 : aspect >= 1.0 ? 0.54 : 0.68;
    dist = radius / (Math.tan(THREE.MathUtils.degToRad(fov / 2)) * aspect * fillW);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    camera.position.set(0, dist * 0.22, dist * 0.97);
    camera.lookAt(0, -0.03, 0);
    glow.scale.setScalar(dist * 0.62);
  }

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    fitCamera();
    if (!running) renderer.render(scene, camera);
  }

  /* ---------- Load the real scan mesh ---------- */
  const loader = new GLTFLoader();
  if (url) {
    loader.load(
      url,
      (gltf) => {
        let source = null;
        gltf.scene.traverse((obj) => {
          if (obj.isMesh && !source) source = obj;
        });
        if (!source) {
          onError?.(new Error("The scan model has no mesh."));
          return;
        }
        const geom = source.geometry.clone();
        source.geometry.dispose();
        // Source scan is Z-up (occlusal surface +Z); turn it to Y-up.
        geom.rotateX(-Math.PI / 2);
        geom.computeBoundingBox();
        const box = geom.boundingBox;
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const scale = 1 / Math.max(size.x, size.y, size.z);
        geom.translate(-center.x, -center.y, -center.z);
        geom.scale(scale, scale, scale);
        geom.computeBoundingSphere();
        geom.computeVertexNormals();
        radius = geom.boundingSphere.radius;

        mesh = new THREE.Mesh(geom, glassMat);
        arch.add(mesh);
        ready = true;
        resize();
        onReady?.();
      },
      undefined,
      (error) => {
        console.warn("The hero 3D scan could not be loaded.", error);
        onError?.(error);
      },
    );
  }

  function frame(time) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);

    if (!dragging) {
      targetYaw += velocity;
      velocity *= 0.93;
      if (!prefersReduced) targetYaw += AUTO_SPIN;
    }
    yaw += (targetYaw - yaw) * 0.08;

    const bob = prefersReduced ? 0 : Math.sin(time * 0.0008) * 0.02;
    root.position.y = bob;
    arch.rotation.y = yaw;
    arch.rotation.x = BASE_TILT + (prefersReduced ? 0 : Math.sin(time * 0.0004) * 0.015);

    renderer.render(scene, camera);
  }

  function start() {
    if (running || !visible) return;
    running = true;
    rafId = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(rafId);
  }

  canvas.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    velocity = 0;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    targetYaw += dx * 0.008;
    velocity = dx * 0.008;
  });
  const endDrag = (e) => {
    dragging = false;
    try {
      canvas.releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
  canvas.addEventListener("lostpointercapture", () => {
    dragging = false;
  });

  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(canvas);
  } else {
    window.addEventListener("resize", resize);
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.04 },
    );
    io.observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  resize();
  start();

  return {
    resize,
    dispose() {
      stop();
      mesh?.geometry.dispose();
      glassMat.dispose();
      envTex.dispose();
      renderer.dispose();
    },
  };
}
