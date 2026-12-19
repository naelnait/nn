// WebGL renderer with a fallback: when the device or browser refuses a WebGL context
// (hardware acceleration off, power saving, old GPU), the app keeps running without 3D
// so the course panel, navigation and search stay usable.
import * as THREE from "three";

export const glState = { ok: true };

export function makeRenderer(opts) {
  try {
    return new THREE.WebGLRenderer(opts);
  } catch (err) {
    glState.ok = false;
    console.warn("WebGL unavailable, 3D view disabled:", err?.message ?? err);
    document.dispatchEvent(new CustomEvent("webgl-unavailable"));
    let loop = null;
    const tick = () => {
      if (!loop) return;
      loop();
      requestAnimationFrame(tick);
    };
    return {
      noGL: true,
      shadowMap: {},
      capabilities: { getMaxAnisotropy: () => 1 },
      setPixelRatio() {},
      getPixelRatio: () => 1,
      setSize() {},
      render() {},
      dispose() {},
      setAnimationLoop(fn) {
        const was = loop;
        loop = fn;
        if (fn && !was) requestAnimationFrame(tick);
      },
    };
  }
}
