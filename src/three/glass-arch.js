import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// Home hero centrepiece: the real upper-arch dental scan (NIH 3D Print Exchange
// entry 3DPX-003002, public domain — the same mesh as the "Scan" step) shown in
// blue glass. No AI-generated image or model is used.
//
// Drag horizontally to turn the arch. It rests on its front view and sways
// gently by itself, and turns further as the hero scrolls out (getProgress
// from hero.js).

const FOV = 28;
const BASE_TILT = 0.16;
// The scan's anterior midline points toward (-0.455, -0.890) in its local XZ
// plane after the Z-up -> Y-up turn, so this yaw brings the front of the arch
// (incisors first) to face the camera. A small offset gives a 3/4 front view.
const FRONT_YAW = 2.67;
const BASE_YAW = FRONT_YAW + 0.34;
const ROLL = -0.05;
const SWAY = 0.13; // gentle idle sway around the front view, radians
const SCROLL_TURN = 0.9; // extra yaw across the hero's scroll-out

function canvasTexture(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function backgroundTexture() {
  return canvasTexture(16, 256, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "#fcfdff");
    g.addColorStop(0.55, "#f5f9ff");
    g.addColorStop(1, "#ffffff");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 16, 256);
  });
}

function glowTexture() {
  return canvasTexture(256, 256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(110,180,255,0.90)");
    g.addColorStop(0.35, "rgba(150,205,255,0.48)");
    g.addColorStop(0.7, "rgba(190,224,255,0.16)");
    g.addColorStop(1, "rgba(210,235,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  });
}

export function initGlassArch(canvas, { url, onError, getProgress } = {}) {
  if (!canvas || !url) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (error) {
    console.warn("WebGL is not available for the hero 3D tooth.", error);
    onError?.(error);
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  // Transparent canvas: the hero type sits behind the glass arch.

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xbfdcff, 0.9));
  const lights = [
    [0xffffff, 3.4, [3, 4.5, 4]],
    [0x5aa8ff, 2.4, [-4, 1.5, -2.5]],
    [0xffffff, 2.6, [0.5, -1.6, 3.2]],
  ];
  for (const [color, intensity, position] of lights) {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(...position);
    scene.add(light);
  }

  /* ---------- Soft blue halo behind the arch ---------- */
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(),
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
    }),
  );
  glow.renderOrder = -1;
  glow.position.set(0, -0.04, -0.7);
  scene.add(glow);

  /* ---------- Glass material ---------- */
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 1,
    thickness: 0.95,
    roughness: 0.04,
    metalness: 0,
    ior: 1.5,
    attenuationColor: new THREE.Color(0x4489ff),
    attenuationDistance: 1.3,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    specularIntensity: 1,
    envMapIntensity: 2.3,
    side: THREE.DoubleSide,
  });

  const arch = new THREE.Group();
  arch.rotation.set(BASE_TILT, BASE_YAW, ROLL);
  scene.add(arch);

  /* ---------- State ---------- */
  let rafId = 0;
  let running = false;
  let visible = true;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  let yaw = BASE_YAW;
  let targetYaw = BASE_YAW;
  let radius = 0.56;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Pointer parallax: the arch leans toward the cursor. */
  let pointerX = 0;
  let pointerY = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);

    // On-screen diameter of the mesh's bounding sphere, in CSS px. The arch
    // is flat, so its bounding sphere can be a little taller than its canvas;
    // phones are width-limited when held upright.
    const target = w <= 640
      ? Math.min(w * 1.0, h * 1.05)
      : Math.min(w * 0.9, h * 1.08);
    const dist = (radius * h) / (target * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    camera.aspect = w / h;
    camera.position.set(0, dist * 0.16, dist * 0.98);
    camera.lookAt(0, -0.03, 0);
    camera.updateProjectionMatrix();
    glow.scale.setScalar(dist * 0.5);

    if (!running) renderer.render(scene, camera);
  }

  /* ---------- Load the real scan mesh ---------- */
  new GLTFLoader().load(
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
      const geom = source.geometry;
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

      arch.add(new THREE.Mesh(geom, glassMat));
      resize();
    },
    undefined,
    (error) => {
      console.warn("The hero 3D scan could not be loaded.", error);
      onError?.(error);
    },
  );

  function frame(time) {
    rafId = requestAnimationFrame(frame);

    if (!dragging) {
      targetYaw += velocity;
      velocity *= 0.93;
    }
    yaw += (targetYaw - yaw) * 0.08;

    const p = getProgress ? Math.min(Math.max(getProgress(), 0), 1) : 0;
    const px = prefersReduced ? 0 : pointerX;
    const py = prefersReduced ? 0 : pointerY;
    // The arch rests on its front view and only sways; drag still turns it
    // all the way around to inspect the back.
    const sway = prefersReduced ? 0 : Math.sin(time * 0.0005) * SWAY;
    arch.position.y = (prefersReduced ? 0 : Math.sin(time * 0.0008) * 0.02) - p * 0.06;
    arch.rotation.y = yaw + sway + p * SCROLL_TURN + px * 0.12;
    arch.rotation.x = BASE_TILT + p * 0.1 + py * 0.06 + (prefersReduced ? 0 : Math.sin(time * 0.0004) * 0.015);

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
    if (e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    velocity = 0;
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    targetYaw += dx * 0.008;
    velocity = dx * 0.008;
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
  });
  window.addEventListener("pointercancel", () => {
    dragging = false;
  });

  new ResizeObserver(resize).observe(canvas);

  new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    },
    { threshold: 0.04 },
  ).observe(canvas);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  resize();
  start();

  return true;
}
