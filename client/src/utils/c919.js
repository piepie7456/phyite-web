import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// The receiving plane and shadows share one transparent map, fixed to the aircraft.
// This avoids a shadow-map pass when the visitor moves the camera.
function studioFloor() {
  const map = document.createElement('canvas');
  map.width = map.height = 768;
  const ctx = map.getContext('2d');
  ctx.translate(384, 384);
  ctx.scale(12, 12);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 22.45);
  gradient.addColorStop(0, '#fbfcff');
  gradient.addColorStop(.44, '#e6e7ecef');
  gradient.addColorStop(.67, '#d5d7decb');
  gradient.addColorStop(.86, '#c1c5d155');
  gradient.addColorStop(1, '#c1c5d100');
  ctx.fillStyle = gradient;
  ctx.fillRect(-32, -32, 64, 64);
  ctx.globalCompositeOperation = 'source-atop';
  function shadow(x, y, w, h, opacity, blur, angle = 0) {
    ctx.filter = 'blur(' + blur / 2 + 'px)';
    ctx.fillStyle = 'rgba(16,21,33,' + opacity + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, angle, 0, 2 * Math.PI);
    ctx.fill();
  }
  shadow(0, 0, 19, 2.25, .5, 24);
  shadow(0, 0, 18, 3.5, .22, 60);
  for (const side of [-1, 1]) {
    shadow(0, 8 * side, 10, 2.05, .39, 18, -side * 1.29);
    shadow(-16, 3 * side, 4.3, 1.25, .26, 19, -side * 1.12);
    shadow(5.2, 6.3 * side, 2.55, 1.26, .6, 10);
    shadow(.7, 3.81 * side, 1.4, .99, .7, 8);
    shadow(.7, 3.81 * side, .68, .74, .93, 3);
  }
  shadow(14.17, 0, 1.2, .69, .65, 7);
  shadow(14.17, 0, .5, .44, .98, 2);
  const texture = new THREE.CanvasTexture(map);
  texture.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(64, 64),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }));
  floor.rotation.x = -Math.PI / 2;
  return floor;
}

export async function createExhibit(canvas) {
  const { scene } = await new GLTFLoader().loadAsync('/models/c919.glb');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const camera = new THREE.PerspectiveCamera(20, 1, 1, 220);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, .04);
  scene.environment = env.texture;
  pmrem.dispose();
  room.dispose();
  scene.traverse(obj => {
    if (obj.isMesh) obj.material.envMapIntensity = .68;
  });
  const key = new THREE.DirectionalLight(0xfffbf6, 2.18);
  key.position.set(4, 18, 7);
  const rim = new THREE.DirectionalLight(0xd4e4ff, 1.55);
  rim.position.set(-5, 6, -10);
  const floor = studioFloor();
  scene.add(floor, key, rim, new THREE.HemisphereLight(0xffffff, 0xe1e3eb, 1.25));
  let yaw, pitch;
  let frame;
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1_500_000 / (w * h)));
    if (canvas.width !== Math.floor(w * ratio) || canvas.height !== Math.floor(h * ratio)) {
      renderer.setDrawingBufferSize(w, h, ratio);
    }
    camera.aspect = w / h;
    const height = Math.max(46 / camera.aspect, 22 + Math.sin(pitch) * 27);
    const focus = 7.9 - Math.sin(pitch) * 5.2;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(height / 290));
    camera.position.setFromSphericalCoords(145, Math.PI / 2 - pitch, yaw);
    camera.position.y += focus;
    camera.lookAt(0, focus, 0);
    camera.updateProjectionMatrix();
    canvas.parentElement?.style.setProperty('--beam', Math.max(0, 1.03 - pitch * 2));
    renderer.render(scene, camera);
  }
  function reset() {
    yaw = .48;
    pitch = .025;
    draw();
  }
  reset();
  const observer = new ResizeObserver(draw);
  observer.observe(canvas);
  return {
    reset,
    top() {
      yaw = 0;
      pitch = 1.53;
      draw();
    },
    turn(dx, dy) {
      yaw -= dx * 5 / canvas.clientWidth;
      pitch = THREE.MathUtils.clamp(pitch + dy * 2 / canvas.clientHeight, .015, 1.53);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      floor.material.map.dispose();
      scene.traverse(obj => {
        obj.geometry?.dispose();
        obj.material?.dispose();
      });
      env.dispose();
      renderer.dispose();
    },
  };
}
