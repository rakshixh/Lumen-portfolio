import {
  ACESFilmicToneMapping, Box3, DirectionalLight, EquirectangularReflectionMapping, Group, MathUtils,
  PCFShadowMap, PerspectiveCamera, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";

const MAX_PIXEL_RATIO = 1.75;
const SLOW_FRAME_MS = 28;
const FRAMES_PER_CHECK = 45;

function disposeObject(root) {
  root.traverse((node) => {
    node.geometry?.dispose();
    for (const material of [node.material].flat().filter(Boolean)) {
      Object.values(material).filter((value) => value?.isTexture).forEach((texture) => texture.dispose());
      material.dispose();
    }
  });
}

/** Any model works: it is centred and scaled to a height of 1. */
function prepareModel(model) {
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  const centre = box.getCenter(new Vector3());
  const scale = 1 / size.y;
  model.position.copy(centre).multiplyScalar(-scale);
  model.scale.setScalar(scale);
  model.traverse((node) => {
    if (node.isMesh) { node.castShadow = true; node.receiveShadow = true; }
  });
  return new Group().add(model);
}

/** Draws the hero object. Rejects if WebGL or a file is unavailable, so the caller can keep the still image. */
export async function createHeroScene(canvas, { model, lighting }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  let gltf;
  let environment;
  try {
    [gltf, environment] = await Promise.all([
      new GLTFLoader().loadAsync(model),
      new HDRLoader().loadAsync(lighting),
    ]);
  } catch (error) {
    renderer.dispose();
    throw error;
  }

  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  let pixelRatio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
  renderer.setPixelRatio(pixelRatio);

  const scene = new Scene();
  environment.mapping = EquirectangularReflectionMapping;
  scene.environment = environment;
  scene.environmentIntensity = 0.07;

  const object = prepareModel(gltf.scene);
  scene.add(object);

  const key = new DirectionalLight("#fff1e0", 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 3;
  Object.assign(key.shadow.camera, { left: -0.8, right: 0.8, top: 0.8, bottom: -0.8, near: 0.5, far: 6 });
  const rim = new DirectionalLight("#cfe0ff", 3);
  rim.position.set(-1.8, 1.1, -2);
  scene.add(key, rim);

  const camera = new PerspectiveCamera(24, 1, 0.1, 20);
  const pointer = { x: -0.45, y: 0.35 };
  const eased = { x: -0.45, y: 0.35, progress: 0 };
  let progress = 0;
  let running = false;
  let previous = 0;
  let slowTotal = 0;
  let slowCount = 0;

  function draw(now) {
    const delta = Math.min((now - previous) / 1000, 0.1);
    previous = now;
    eased.x = MathUtils.damp(eased.x, pointer.x, 3.2, delta);
    eased.y = MathUtils.damp(eased.y, pointer.y, 3.2, delta);
    eased.progress = MathUtils.damp(eased.progress, progress, 6, delta);

    key.position.set(eased.x * 4.4, 1.1 + eased.y * 1.6, 1.5);
    object.rotation.y = -0.5 + Math.sin(now / 5200) * 0.14 + eased.x * 0.16 + eased.progress * 1.5;
    object.rotation.x = -eased.y * 0.03;
    camera.position.set(0, 0.02 + eased.progress * 0.16, (2.75 - eased.progress * 1.05) * Math.max(1, 0.72 / camera.aspect));
    camera.lookAt(0, eased.progress * 0.16, 0);
    renderer.render(scene, camera);
  }

  function reduceDetailIfSlow(frameTime) {
    if (frameTime > 200) return;
    slowTotal += frameTime;
    slowCount += 1;
    if (slowCount < FRAMES_PER_CHECK) return;
    if (slowTotal / slowCount > SLOW_FRAME_MS && pixelRatio > 0.75) {
      pixelRatio = Math.max(0.75, pixelRatio * 0.75);
      renderer.setPixelRatio(pixelRatio);
    }
    slowTotal = 0;
    slowCount = 0;
  }

  function frame(now) {
    reduceDetailIfSlow(now - previous);
    draw(now);
  }

  return {
    resize(width, height) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw(performance.now());
    },
    setPointer(x, y) { pointer.x = x; pointer.y = y; },
    setProgress(value) { progress = value; },
    setRunning(value) {
      if (value === running) return;
      running = value;
      previous = performance.now();
      renderer.setAnimationLoop(value ? frame : null);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      disposeObject(scene);
      environment.dispose();
      renderer.dispose();
    },
  };
}
