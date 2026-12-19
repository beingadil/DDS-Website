import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// Real-time 3D scan card.
// The mesh is a REAL upper dental arch scan of a patient: NIH 3D Print Exchange
// entry 3DPX-003002 ("Upper dental tooth model", public domain). The original
// 1.9M-triangle scan is reduced to a web-size mesh (see docs brief).
//
// - Scan step: a light plane sweeps over the real mesh and fills it ivory,
//   while the blue wireframe shows the scanned surface.
// - Drag / swipe horizontally to rotate; the arch also turns gently by itself.
// - setProgress(p) adds a scroll-linked turn.

const BRAND = 0x0078f0;
const TILT = 0.18; // forward tilt of the arch (radians)
const SWEEP_MS = 5200;

export function initToothArch(canvas, { url, onReady, onError } = {}) {
  if (!canvas) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (error) {
    console.warn("WebGL is not available for the 3D scan preview.", error);
    onError?.(error);
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
  camera.position.set(0, 1.42, 1.62);
  camera.lookAt(0, -0.04, 0.02);

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xbcd7ff, 1.1));
  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(2.5, 4, 3);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x4da6ff, 1.4);
  fill.position.set(-4, 1.5, -2.5);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.2);
  rim.position.set(0, -2, -3);
  scene.add(rim);

  /* ---------- Materials ---------- */
  // Keeps everything below the scan plane (world y <= constant is decided by
  // the plane normal -Y). The plane is animated only while the scan is active.
  const scanPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), 5);
  const solidMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf6ee,
    roughness: 0.36,
    metalness: 0,
    clearcoat: 0.4,
    clearcoatRoughness: 0.32,
    sheen: 0.35,
    sheenColor: new THREE.Color(0xbfe0ff),
    sheenRoughness: 0.5,
    side: THREE.DoubleSide,
    clippingPlanes: [scanPlane],
  });
  const wireMat = new THREE.MeshBasicMaterial({
    color: BRAND,
    wireframe: true,
    transparent: true,
    opacity: 0.3,
    depthWrite: false,
  });

  /* ---------- Groups ---------- */
  const root = new THREE.Group();
  scene.add(root);
  const arch = new THREE.Group();
  arch.rotation.x = TILT;
  root.add(arch);

  /* ---------- State ---------- */
  let mesh = null;
  let wire = null;
  let halfHeight = 0.17;
  let ready = false;
  let rafId = 0;
  let running = false;
  let visible = true;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  const baseRot = 0.1;
  let currentRot = baseRot;
  let targetRot = baseRot;
  let scrollRot = 0;
  let scanMode = false;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setWireframe(on) {
    scanMode = on;
    if (!ready) return;
    wire.visible = on;
    if (!on) scanPlane.constant = 5;
  }

  // The arch passes through its best 3/4 view (p = 0.5) when the card fills
  // the viewport, and turns away as it enters and leaves.
  function setProgress(p) {
    const t = Math.min(Math.max(p, 0), 1);
    scrollRot = (t - 0.5) * 0.7;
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

        halfHeight = (size.y * scale) / 2;
        mesh = new THREE.Mesh(geom, solidMat);
        wire = new THREE.Mesh(geom, wireMat);
        wire.visible = scanMode;
        if (!scanMode) scanPlane.constant = 5;
        arch.add(mesh, wire);
        ready = true;
        resize();
        onReady?.();
      },
      undefined,
      (error) => {
        console.warn("The 3D scan model could not be loaded.", error);
        onError?.(error);
      },
    );
  }

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function frame(time) {
    if (!running) return;
    rafId = requestAnimationFrame(frame);

    if (!dragging) {
      targetRot += velocity;
      velocity *= 0.93;
      if (!prefersReduced) targetRot += 0.0005;
    }
    currentRot += (targetRot - currentRot) * 0.08;

    const bob = prefersReduced ? 0 : Math.sin(time * 0.0008) * 0.02;
    root.position.y = bob;
    arch.rotation.y = currentRot + scrollRot;
    arch.rotation.x = TILT + (prefersReduced ? 0 : Math.sin(time * 0.0004) * 0.012);

    if (ready) {
      if (scanMode) {
        // Light plane sweeps from the base of the arch to the biting edge and back.
        const t = (time % SWEEP_MS) / SWEEP_MS;
        const s = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
        const pad = 0.025;
        scanPlane.constant = root.position.y + -halfHeight - pad + s * (2 * halfHeight + 2 * pad);
      } else {
        scanPlane.constant = 5;
      }
    }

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
    targetRot += dx * 0.009;
    velocity = dx * 0.009;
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
      { root: document.getElementById("instruct-main-container"), threshold: 0.05 },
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
    setWireframe,
    setProgress,
    resize,
    dispose() {
      stop();
      mesh?.geometry.dispose();
      solidMat.dispose();
      wireMat.dispose();
      renderer.dispose();
    },
  };
}
