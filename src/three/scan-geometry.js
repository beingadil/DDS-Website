import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Shared, normalized scan geometry.
//
// The same real scan (upper-arch GLB) is rendered by two home-page viewers
// — the hero glass arches and the meet/workflow stages. Loading and
// normalizing it separately wasted a fetch + parse and duplicated the CPU
// geometry. This cache parses and normalizes once; every consumer gets the
// same BufferGeometry plus its normalized metrics { archWidth, archDepth,
// archHeight } (each = original size × scale, so a fully normalized arch
// measures 1.0 along its largest axis).
//
// Ownership: the cache keeps the geometry for the page's lifetime.
// Consumers must NOT dispose it — each viewer disposes only its own
// materials and renderer. Two viewers on one page share it safely because
// normalization happens exactly once, here.

const entries = new Map();

function normalizeScan(gltf) {
  let source = null;
  gltf.scene.traverse((obj) => {
    if (obj.isMesh && !source) source = obj;
  });
  if (!source) throw new Error("The scan model has no mesh.");

  let geom = source.geometry;
  geom.computeBoundingBox();
  const box = geom.boundingBox;
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  // Scans often export as triangle soup; weld split vertices so shared
  // normals shade the surface smoothly instead of faceted.
  if (!geom.index) {
    const tolerance = Math.max(size.x, size.y, size.z) * 1e-5;
    geom = mergeVertices(geom, tolerance);
  }
  geom.computeVertexNormals();
  const scale = 1 / Math.max(size.x, size.y, size.z);
  geom.translate(-center.x, -center.y, -center.z);
  geom.scale(scale, scale, scale);

  return {
    geom,
    metrics: {
      archWidth: size.x * scale, // left to right
      archDepth: size.y * scale, // front to back
      archHeight: size.z * scale, // crown height (occlusal axis)
    },
  };
}

function flush(entry) {
  const callbacks = entry.callbacks.splice(0);
  for (const { onReady, onError } of callbacks) {
    if (entry.error) onError?.(entry.error);
    else onReady?.(entry.geom, entry.metrics);
  }
}

// loadScanGeometry(url, { onReady(geometry, metrics), onError(error) })
// Concurrent callers for the same URL share one fetch/parse; late callers
// are answered synchronously from the cache.
export function loadScanGeometry(url, { onReady, onError } = {}) {
  if (!url) return;
  let entry = entries.get(url);
  if (entry?.ready) {
    onReady?.(entry.geom, entry.metrics);
    return;
  }
  if (entry?.error) {
    onError?.(entry.error);
    return;
  }
  if (!entry) {
    entry = { callbacks: [], ready: false, error: null, geom: null, metrics: null };
    entries.set(url, entry);
    new GLTFLoader().load(
      url,
      (gltf) => {
        try {
          const { geom, metrics } = normalizeScan(gltf);
          entry.geom = geom;
          entry.metrics = metrics;
          entry.ready = true;
        } catch (error) {
          entry.error = error;
        }
        flush(entry);
      },
      undefined,
      (error) => {
        entry.error = error;
        flush(entry);
      },
    );
  }
  entry.callbacks.push({ onReady, onError });
}
