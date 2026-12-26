import * as THREE from "three";
import { loadScanGeometry } from "./scan-geometry.js";
import { webglQuality } from "./quality.js";

// Real-time 3D scan card.
// The mesh is a REAL upper dental arch scan of a patient: NIH 3D Print Exchange
// entry 3DPX-003002 ("Upper dental tooth model", public domain). The original
// 1.9M-triangle scan is reduced to a web-size mesh (see docs brief).
//
// The same scan is shown twice, like the hero: the upper arch sits on top with
// its crowns pointing down and the lower arch sits below, upside down, with its
// crowns pointing up. The front teeth face the camera and meet in the middle,
// so the pair reads as a full set of teeth in a closed bite.
//
// - Scan step: a light plane sweeps over both real meshes and fills them ivory,
//   while the blue wireframe shows the scanned surface.
// - Drag / swipe horizontally to rotate; the pair also turns gently by itself.
// - setProgress(p) adds a scroll-linked turn.

const BRAND = 0x0078f0;
const TILT = 0.03; // slight forward tilt of the pair (radians)
const SWEEP_MS = 5200;
// Bite gap between the upper and lower front teeth, as a fraction of the arch
// width. Negative: the scan's bounding box is taller than the front teeth, so
// the centres must move closer for the front teeth to nearly meet.
const BITE_GAP = -0.08;
const LOWER_SHIFT_X = -0.06; // line the two arches up centre to centre
// The scan is Z-up (occlusal surface +Z) and its front midline points to
// (-0.455, 0.890) in its XY plane. Turn each arch so the crowns face the other
// arch and the front teeth face the camera.
const FRONT_YAW = Math.atan2(0.455, 0.89);
const UPPER_ROT = { x: Math.PI / 2, y: FRONT_YAW };
const LOWER_ROT = { x: -Math.PI / 2, y: Math.PI - FRONT_YAW };

// Look of the pair for each workflow step. rot is the resting yaw, so each
// step turns the pair to a new angle.
const STAGES = {
  intake: { color: 0xfaf6ee, roughness: 0.36, metalness: 0, wire: false, rot: 0.12 },
  scan: { color: 0xe8f3ff, roughness: 0.3, metalness: 0, wire: true, rot: -0.3 },
  design: { color: 0xf0cd85, roughness: 0.16, metalness: 0.55, wire: false, rot: 0.4 },
  production: { color: 0xcfe6ff, roughness: 0.08, metalness: 0.1, wire: false, rot: 0.05 },
};

export function initToothArch(canvas, { url, onReady, onError } = {}) {
  if (!canvas) return null;

  // Software WebGL (no hardware acceleration) skips 3D and keeps the poster.
  const { lowPower, software } = webglQuality();
  if (software) {
    onError?.(new Error("Software WebGL — using the poster image."));
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, alpha: true, powerPreference: "high-performance" });
  } catch (error) {
    console.warn("WebGL is not available for the 3D scan preview.", error);
    onError?.(error);
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
  // Front view from a little above, like the hero pair.
  camera.position.set(0, 0.9, 2.2);
  camera.lookAt(0, 0.02, 0);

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
  let solids = [];
  let wires = [];
  let halfHeight = 0.31;
  let ready = false;
  let disposed = false;
  let rafId = 0;
  let running = false;
  let visible = true;
  let lastFrame = 0;
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  const baseRot = 0.12;
  let currentRot = baseRot;
  let targetRot = baseRot;
  let stageRot = baseRot;
  let scrollRot = 0;
  let scanMode = false;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setWireframe(on) {
    scanMode = on;
    if (!ready) return;
    wires.forEach((w) => (w.visible = on));
    if (!on) scanPlane.constant = 5;
  }

  // Change the look of the pair for a workflow step: intake (ivory model),
  // scan (blue wireframe sweep), design (gold) and production (light blue).
  function setStage(name) {
    const cfg = STAGES[name] || STAGES.intake;
    solidMat.color.setHex(cfg.color);
    solidMat.roughness = cfg.roughness;
    solidMat.metalness = cfg.metalness;
    solidMat.needsUpdate = true;
    setWireframe(cfg.wire);
    velocity = 0;
    stageRot = cfg.rot;
    targetRot = cfg.rot;
  }

  // The pair passes through its best front view (p = 0.5) when the card fills
  // the viewport, and turns away as it enters and leaves.
  function setProgress(p) {
    const t = Math.min(Math.max(p, 0), 1);
    scrollRot = (t - 0.5) * 0.7;
  }

  /* ---------- Load the real scan mesh (shared + normalized; see scan-geometry.js) ---------- */
  loadScanGeometry(url, {
    onReady: (geom, { archWidth, archHeight }) => {
      if (disposed) return;
      const gap = archWidth * BITE_GAP;
      const offset = archHeight / 2 + gap / 2;
      halfHeight = offset + archHeight / 2;

      // Two copies of the real scan share one geometry: upper on top (crowns
      // down) and lower below (crowns up), front teeth facing the camera.
      const poses = [
        { rot: UPPER_ROT, y: offset, x: 0 },
        { rot: LOWER_ROT, y: -offset, x: LOWER_SHIFT_X },
      ];
      for (const pose of poses) {
        const solid = new THREE.Mesh(geom, solidMat);
        solid.rotation.order = "YXZ";
        solid.rotation.set(pose.rot.x, pose.rot.y, 0);
        solid.position.set(pose.x, pose.y, 0);
        const wire = new THREE.Mesh(geom, wireMat);
        wire.rotation.order = "YXZ";
        wire.rotation.set(pose.rot.x, pose.rot.y, 0);
        wire.position.copy(solid.position);
        wire.visible = scanMode;
        arch.add(solid, wire);
        solids.push(solid);
        wires.push(wire);
      }
      ready = true;
      resize();
      onReady?.();
    },
    onError: (error) => {
      console.warn("The 3D scan model could not be loaded.", error);
      onError?.(error);
    },
  });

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
    // Low-power devices render at about 32 fps instead of full speed.
    if (lowPower && time - lastFrame < 31) return;
    lastFrame = time;

    if (!dragging) {
      targetRot += velocity;
      velocity *= 0.93;
      if (!prefersReduced) targetRot += 0.0005;
    }
    currentRot += (targetRot - currentRot) * 0.08;

    const bob = prefersReduced ? 0 : Math.sin(time * 0.0008) * 0.012;
    root.position.y = bob;
    arch.rotation.y = currentRot + scrollRot;
    arch.rotation.x = TILT + (prefersReduced ? 0 : Math.sin(time * 0.0004) * 0.012);

    if (ready) {
      if (scanMode) {
        // Light plane sweeps from the lower arch up to the upper arch and back.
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

  const onPointerDown = (e) => {
    dragging = true;
    lastX = e.clientX;
    velocity = 0;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    targetRot += dx * 0.009;
    velocity = dx * 0.009;
  };
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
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
  const onLostCapture = () => {
    dragging = false;
  };
  canvas.addEventListener("lostpointercapture", onLostCapture);

  // Keyboard rotation where the canvas is focusable (tabindex="0"):
  // arrows turn the pair, Home returns to the current stage's resting yaw.
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      targetRot += 0.28;
      velocity = 0.03;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetRot -= 0.28;
      velocity = -0.03;
    } else if (e.key === "Home") {
      e.preventDefault();
      targetRot = stageRot;
      velocity = 0;
    }
  };
  canvas.addEventListener("keydown", onKeyDown);

  let resizeObserver = null;
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
  } else {
    window.addEventListener("resize", resize);
  }

  let intersectionObserver = null;
  if ("IntersectionObserver" in window) {
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      },
      { root: document.getElementById("instruct-main-container"), threshold: 0.05 },
    );
    intersectionObserver.observe(canvas);
  }

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  resize();
  start();

  return {
    setWireframe,
    setStage,
    setProgress,
    resize,
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", endDrag);
      canvas.removeEventListener("pointercancel", endDrag);
      canvas.removeEventListener("lostpointercapture", onLostCapture);
      canvas.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
      solidMat.dispose();
      wireMat.dispose();
      // The geometry is shared via the scan-geometry cache and must outlive
      // this viewer, so it is deliberately not disposed here.
      renderer.dispose();
    },
  };
}
