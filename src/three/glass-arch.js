import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { webglQuality } from "./quality.js";
import { loadScanGeometry } from "./scan-geometry.js";

// Home hero centrepiece: the real upper-arch dental scan (NIH 3D Print Exchange
// entry 3DPX-003002, public domain — the same mesh as the "Scan" step) shown in
// gold glass, in the logo's yellow. The same mesh is repeated below it, turned upside down, so the
// pair reads as a full set of teeth in a closed bite: upper crowns point down,
// lower crowns point up, and the front teeth meet in the middle like a dental
// model viewed from the front. No AI-generated image or model is used.
//
// Drag horizontally to turn both arches. The pair rests on a front view, sways
// gently by itself, and turns further as the hero scrolls out (getProgress
// from hero.js).

const FOV = 28;
const BASE_TILT = 0.02;
const BASE_YAW = 0;
const ROLL = 0;
const SWAY = 0.12; // gentle idle sway around the front view, radians
const SCROLL_TURN = 0.8; // extra yaw across the hero's scroll-out
// Small bite gap between the upper and lower front teeth, as a fraction of
// the arch width.
// Negative value: the scan's bounding box is taller than the front teeth, so
// the centres must move closer for the front teeth to nearly meet in a bite.
const BITE_GAP = -0.08;
// Small sideways nudge so the two arches line up centre to centre on screen.
const LOWER_SHIFT_X = -0.06;

// The scan is Z-up (occlusal surface faces +Z) and its front (incisor) midline
// points to (-0.455, 0.890) in its XY plane. Each arch is turned so the crowns
// face the other arch, and then turned about Y so the front teeth face the
// camera.
const FRONT_YAW = Math.atan2(0.455, 0.89); // ≈ +0.472 rad: front of the upper arch to +Z
const UPPER_ROT = { x: Math.PI / 2, y: FRONT_YAW };
const LOWER_ROT = { x: -Math.PI / 2, y: Math.PI - FRONT_YAW };

// Looks the hero buttons can switch between. Each one changes the material:
// gold = brand gold glass, aligner = white and blue clear aligner plastic,
// ivory = opaque matte scan.
const LOOKS = {
  gold: { color: 0xffffff, transmission: 1, thickness: 0.95, roughness: 0.04, attenuation: 0xd79604, attenuationDistance: 1.3 },
  aligner: { color: 0xffffff, transmission: 1, thickness: 0.7, roughness: 0.06, attenuation: 0x3d9bff, attenuationDistance: 0.95 },
  ivory: { color: 0xfaf6ee, transmission: 0, thickness: 0.95, roughness: 0.34, attenuation: 0xfaf6ee, attenuationDistance: 1.3 },
};

function canvasTexture(width, height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d"));
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function glowTexture() {
  return canvasTexture(256, 256, (ctx) => {
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(255,205,90,0.90)");
    g.addColorStop(0.35, "rgba(255,220,140,0.48)");
    g.addColorStop(0.7, "rgba(255,235,190,0.16)");
    g.addColorStop(1, "rgba(255,242,215,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  });
}

export function initGlassArch(canvas, { url, onError, onReady, getProgress } = {}) {
  if (!canvas || !url) return null;

  // Weak laptops: lower the render cost so the intro and the hero stay smooth.
  // Software WebGL (no hardware acceleration) skips the scene and shows the
  // static fallback image instead of blocking the page animation.
  const { lowPower, software } = webglQuality();
  if (software) {
    onError?.(new Error("Software WebGL — using the static hero image."));
    return null;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  } catch (error) {
    console.warn("WebGL is not available for the hero 3D tooth.", error);
    onError?.(error);
    return null;
  }
  // The arches are soft, translucent glass: rendering below CSS resolution is
  // invisible at this scale and is the biggest win on integrated GPUs.
  const RENDER_SCALE = lowPower ? 0.42 : 0.46;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 2) * RENDER_SCALE);
  // Transmission re-renders the scene for refraction on every frame; a half
  // resolution pass keeps the glass look at a quarter of the pixels.
  renderer.transmissionResolutionScale = lowPower ? 0.25 : 0.3;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  // Transparent canvas: the hero type sits behind the glass arches.

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 40);

  /* ---------- Lights ---------- */
  scene.add(new THREE.HemisphereLight(0xffffff, 0xffe7bf, 0.9));
  const lights = [
    [0xffffff, 3.4, [3, 4.5, 4]],
    [0xffcf7a, 2.4, [-4, 1.5, -2.5]],
    [0xffffff, 2.6, [0.5, -1.6, 3.2]],
  ];
  for (const [color, intensity, position] of lights) {
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(...position);
    scene.add(light);
  }
  // Cool rim lights pick up the brand blue in the glass edges so the gold
  // arch ties into the blue type wall instead of sitting on top of it.
  const rimLight = new THREE.DirectionalLight(0x4da6ff, 2.4);
  rimLight.position.set(-3.2, 2.2, -3.4);
  scene.add(rimLight);
  const rimFill = new THREE.DirectionalLight(0x86c5ff, 1.1);
  rimFill.position.set(3.4, -1.2, -2.6);
  scene.add(rimFill);

  /* ---------- Soft blue halo behind the arches ---------- */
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
  glow.position.set(0, 0, -0.7);
  scene.add(glow);

  /* ---------- Blue glass material ---------- */
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 1,
    thickness: 0.95,
    roughness: 0.04,
    metalness: 0,
    ior: 1.5,
    attenuationColor: new THREE.Color(0xd79604), // logo gold
    attenuationDistance: 1.3,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    specularIntensity: 1,
    envMapIntensity: 2.3,
    side: THREE.DoubleSide,
  });

  function setLook(name) {
    const cfg = LOOKS[name] || LOOKS.gold;
    glassMat.color.setHex(cfg.color);
    glassMat.transmission = cfg.transmission;
    glassMat.thickness = cfg.thickness;
    glassMat.roughness = cfg.roughness;
    glassMat.attenuationColor.setHex(cfg.attenuation);
    glassMat.attenuationDistance = cfg.attenuationDistance;
    glassMat.needsUpdate = true;
  }

  const arch = new THREE.Group();
  arch.rotation.set(BASE_TILT, BASE_YAW, ROLL);
  scene.add(arch);

  /* ---------- State ---------- */
  let rafId = 0;
  let running = false;
  let visible = true;
  let lastFrame = 0;
  // hero.js loads this module only after the brand intro has finished, so the
  // render loop starts at once (the handoff fades the live canvas in).
  let dragging = false;
  let lastX = 0;
  let velocity = 0;
  let yaw = BASE_YAW;
  let targetYaw = BASE_YAW;
  // Framing of the stacked pair: bounding-sphere radius and the pair's width
  // and on-screen height relative to that sphere's diameter. Filled in after
  // load.
  let radius = 0.71;
  let widthRatio = 0.71;
  let heightRatio = 0.4;
  // Interaction: hover lift/highlight, click-to-focus dolly, drag-to-turn.
  let hovering = false;
  let disposed = false;
  let hoverT = 0;
  let focusT = 0;
  let focusTarget = 0;
  let pressMoved = 0;
  let camBase = { x: 0, y: 0, z: 1 };
  let glowBase = 1;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Pointer parallax: the pair leans toward the cursor. */
  let pointerX = 0;
  let pointerY = 0;
  const onParallaxMove = (e) => {
    pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    pointerY = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onParallaxMove, { passive: true });
  const onHoverEnter = () => {
    hovering = true;
  };
  const onHoverLeave = () => {
    hovering = false;
  };
  canvas.addEventListener("pointerenter", onHoverEnter);
  canvas.addEventListener("pointerleave", onHoverLeave);

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);

    // On-screen diameter of the pair's bounding sphere, in CSS px. Size the
    // pair by its width on wide canvases and by its height on short ones, so
    // both arches always stay inside the canvas.
    const byWidth = (w <= 640 ? w * 0.96 : w * 0.84) / widthRatio;
    const byHeight = (h * 0.94) / heightRatio;
    const target = Math.min(byWidth, byHeight);
    const dist = (radius * h) / (target * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    camera.aspect = w / h;
    // A little above eye level, like looking at a dental model on a desk.
    camera.position.set(0, dist * 0.2, dist * 0.98);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camBase = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
    glowBase = dist * 0.58;
    glow.scale.setScalar(glowBase);

    if (!running) renderer.render(scene, camera);
  }

  /* ---------- Load the real scan mesh (shared + normalized; see scan-geometry.js) ---------- */
  loadScanGeometry(url, {
    onReady: (geom, { archWidth, archDepth, archHeight }) => {
      if (disposed) return;
      // Stack the real scan twice, crowns facing each other:
      //  - upper arch above: occlusal surface turned down, front teeth
      //    toward the camera;
      //  - lower arch below: the same mesh turned upside down, front teeth
      //    toward the camera, crowns pointing up.
      // They share one geometry and material.
      const gap = archWidth * BITE_GAP;
      const offset = archHeight / 2 + gap / 2;
      const pairHeight = archHeight * 2 + gap;

      const upper = new THREE.Mesh(geom, glassMat);
      upper.rotation.order = "YXZ";
      upper.rotation.set(UPPER_ROT.x, UPPER_ROT.y, 0);
      upper.position.y = offset;
      const lower = new THREE.Mesh(geom, glassMat);
      lower.rotation.order = "YXZ";
      lower.rotation.set(LOWER_ROT.x, LOWER_ROT.y, 0);
      lower.position.y = -offset;
      lower.position.x = LOWER_SHIFT_X;
      arch.add(upper, lower);

      radius = Math.hypot(archWidth / 2, pairHeight / 2, archDepth / 2);
      // Worst-case horizontal half-extent over any yaw: the XZ diagonal.
      // Fitting this instead of the front width keeps the pair inside the
      // canvas while it is dragged all the way around.
      widthRatio = Math.hypot(archWidth / 2, archDepth / 2) / radius;
      // On screen the depth of the arch adds to its height, seen from above.
      const screenHeight = pairHeight * Math.cos(0.2) + archDepth * Math.sin(0.2);
      heightRatio = screenHeight / (2 * radius);
      resize();
      onReady?.();
    },
    onError: (error) => {
      console.warn("The hero 3D scan could not be loaded.", error);
      onError?.(error);
    },
  });

  function frame(time) {
    rafId = requestAnimationFrame(frame);
    // The pair only sways when idle, so 30 fps is enough; dragging and
    // low-power devices keep the existing cadence.
    const minFrameMs = dragging ? 0 : lowPower ? 31 : 1000 / 30;
    if (time - lastFrame < minFrameMs) return;
    lastFrame = time;

    if (!dragging) {
      targetYaw += velocity;
      velocity *= 0.93;
    }
    yaw += (targetYaw - yaw) * 0.08;

    const p = getProgress ? Math.min(Math.max(getProgress(), 0), 1) : 0;
    const px = prefersReduced ? 0 : pointerX;
    const py = prefersReduced ? 0 : pointerY;
    // Ease hover/focus so the arch lifts, brightens and the wall dims around it.
    const ease = prefersReduced ? 1 : 0.08;
    hoverT += ((hovering ? 1 : 0) - hoverT) * ease;
    focusT += (focusTarget - focusT) * (prefersReduced ? 1 : 0.06);
    arch.scale.setScalar(1 + hoverT * 0.025 + focusT * 0.02);
    glassMat.envMapIntensity = 2.3 + hoverT * 0.8 + focusT * 0.5;
    glow.scale.setScalar(glowBase * (1 + hoverT * 0.05 + focusT * 0.08));
    // No dolly on focus: the pair already fills the canvas, so zooming clips it.
    camera.position.set(camBase.x, camBase.y + focusT * 0.01, camBase.z * (1 + hoverT * 0.015 - p * 0.05));
    camera.lookAt(0, 0, 0);
    // The pair rests on its front view and only sways; drag still turns it
    // all the way around to inspect the back.
    const sway = prefersReduced ? 0 : Math.sin(time * 0.0005) * SWAY;
    arch.position.y = (prefersReduced ? 0 : Math.sin(time * 0.0008) * 0.014) - p * 0.06;
    arch.rotation.y = yaw + sway + p * SCROLL_TURN + px * 0.12 + focusT * 0.18;
    arch.rotation.x = BASE_TILT + p * 0.1 + py * 0.05 + (prefersReduced ? 0 : Math.sin(time * 0.0004) * 0.012);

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

  const onCanvasPointerDown = (e) => {
    if (e.button !== 0) return;
    dragging = true;
    lastX = e.clientX;
    pressMoved = 0;
    velocity = 0;
  };
  canvas.addEventListener("pointerdown", onCanvasPointerDown);
  const onDragMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    pressMoved += Math.abs(dx);
    targetYaw += dx * 0.008;
    velocity = dx * 0.008;
  };
  window.addEventListener("pointermove", onDragMove);
  const onPointerUp = () => {
    // A press that barely moved is a click: toggle the focus presentation.
    if (dragging && pressMoved < 6) {
      focusTarget = focusTarget ? 0 : 1;
      document.querySelector(".hero-stage")?.classList.toggle("arch-focus", focusTarget === 1);
    }
    dragging = false;
  };
  window.addEventListener("pointerup", onPointerUp);
  const onPointerCancel = () => {
    dragging = false;
  };
  window.addEventListener("pointercancel", onPointerCancel);

  // Keyboard rotation (the hero canvas is tabindex="0"): arrows turn the
  // arches, Home returns to the front view.
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      targetYaw += 0.28;
      velocity = 0.03;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetYaw -= 0.28;
      velocity = -0.03;
    } else if (e.key === "Home") {
      e.preventDefault();
      targetYaw = BASE_YAW;
      velocity = 0;
    }
  };
  canvas.addEventListener("keydown", onKeyDown);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    },
    { threshold: 0.04 },
  );
  intersectionObserver.observe(canvas);

  const onVisibility = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  resize();
  start();

  function dispose() {
    if (disposed) return;
    disposed = true;
    stop();
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    window.removeEventListener("pointermove", onParallaxMove);
    window.removeEventListener("pointermove", onDragMove);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerCancel);
    canvas.removeEventListener("pointerdown", onCanvasPointerDown);
    canvas.removeEventListener("pointerenter", onHoverEnter);
    canvas.removeEventListener("pointerleave", onHoverLeave);
    canvas.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("visibilitychange", onVisibility);
    scene.environment?.dispose();
    glow.material.map?.dispose();
    glow.material.dispose();
    glassMat.dispose();
    // The scan geometry is shared via the scan-geometry cache and must
    // outlive this viewer, so it is deliberately not disposed here.
    renderer.dispose();
  }

  return { setLook, dispose };
}
