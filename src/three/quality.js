// Shared WebGL quality check for the 3D scenes.
// Weak laptops and machines without hardware acceleration get cheaper settings,
// and software WebGL (SwiftShader, llvmpipe, Basic Render Driver) skips the 3D
// scene so it never blocks the page animation.
export function webglQuality() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lowPower = Boolean(
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
      reduced,
  );
  let software = false;
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const renderer = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      software = /swiftshader|llvmpipe|software|basic render/i.test(String(renderer));
    }
  } catch {
    software = false;
  }
  return { lowPower, software, reduced };
}
