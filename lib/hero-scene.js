import {
  ACESFilmicToneMapping, AnimationMixer, Box3, DirectionalLight, EquirectangularReflectionMapping, Group, MathUtils,
  PCFShadowMap, PerspectiveCamera, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";

const FRAME_MARGIN = 1.1;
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

/** Any model works: it is centred and scaled to a height of 1. Returns its width at that scale too. */
function prepareModel(source) {
  // The wrapper keeps the model's own animation free to move the model itself.
  const model = new Group().add(source);
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  const centre = box.getCenter(new Vector3());
  const scale = 1 / size.y;
  model.position.copy(centre).multiplyScalar(-scale);
  model.scale.setScalar(scale);
  model.traverse((node) => {
    if (node.isMesh) { node.castShadow = true; node.receiveShadow = true; }
  });
  return { object: new Group().add(new Group().add(model)), width: size.x * scale, reach: size.length() * scale };
}

/** Ties the first animation in a model to the scroll position, from 0 to 1. */
function createScrollAnimation(gltf) {
  const [clip] = gltf.animations;
  if (!clip) return null;
  const mixer = new AnimationMixer(gltf.scene);
  const action = mixer.clipAction(clip).play();
  return (progress) => {
    // Stops just short of the end, where a looping animation would jump back to its start.
    action.time = Math.min(progress, 0.9999) * clip.duration;
    mixer.update(0);
  };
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
  scene.environmentIntensity = 0.55;

  const { object, width, reach } = prepareModel(gltf.scene);
  const animate = createScrollAnimation(gltf);
  scene.add(object);

  const key = new DirectionalLight("#fff1e0", 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 3;
  Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.1, far: 12 });
  const rim = new DirectionalLight("#cfe0ff", 3);
  rim.position.set(-1.8, 1.1, -2);
  scene.add(key, rim);

  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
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
    object.rotation.x = -eased.y * 0.03;
    const distance = 2.75 * Math.max(1, (width * FRAME_MARGIN) / camera.aspect);
    if (animate) {
      animate(eased.progress);
      object.rotation.y = (Math.sin(now / 5200) * 0.06 + eased.x * 0.12) * (1 - eased.progress);
      // Phones are narrow, so the opened model is tilted across the screen and seen from closer.
      const narrow = MathUtils.clamp((1 - camera.aspect) * 2, 0, 1);
      object.rotation.z = narrow * 0.7 * MathUtils.smoothstep(eased.progress, 0.08, 0.35) * (1 - MathUtils.smoothstep(eased.progress, 0.6, 0.8));
      camera.position.set(0, 0, distance / (1 + narrow * 0.3 * MathUtils.smoothstep(eased.progress, 0.08, 0.35)));
      camera.lookAt(0, 0, 0);
    } else {
      object.rotation.y = -0.5 + Math.sin(now / 5200) * 0.14 + eased.x * 0.16 + eased.progress * 1.5;
      camera.position.set(0, 0.02 + eased.progress * 0.16, distance * (1 - eased.progress * 0.38));
      camera.lookAt(0, eased.progress * 0.16, 0);
    }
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
