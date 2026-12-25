import * as T from 'three';
import { buildIsland, level, base } from './soil-model';
import { halfDepth, ground, waterline, stream, initialView } from './forest-pool';

function water(scene) {
  const count = 360;
  const drops = new T.InstancedMesh(new T.SphereGeometry(1, 6, 5),
    new T.MeshBasicMaterial(), count);
  drops.frustumCulled = false;
  scene.add(drops);
  const dot = new T.Object3D();
  const sky = new T.Color('#309bd1'), pore = new T.Color('#85f4ff'), flow = new T.Color('#189ce4');
  return function update({ forest, budget, progress }) {
    let n = 0;
    function put(x,y,z,r,h,color) {
      dot.position.set(x,y,z);
      dot.scale.set(r,h,r);
      dot.updateMatrix();
      drops.setMatrixAt(n, dot.matrix);
      drops.setColorAt(n++,color);
    }
    if (progress > 0 && progress < 1) {
      for (let i=0; i<140; i++) {
        const x=(i%3 ? -2.85 : 1.28)+1.28*Math.cos(i*15.3), z=(i%3 ? .35 : -1.15)+.52*Math.sin(i*7.3);
        const top=Math.max(ground(x,z),waterline(x));
        const f=(progress*14+i*.381)%1;
        put(x,top+((i%3 ? 4.34 : 3.95)-top)*f,z,.025,.09,sky);
      }
      if (budget.stored>0) for(let i=0;i<55;i++){
        const x=-5.94+11.86*(i*.618%1),z=halfDepth+.012;
        const f=(progress*6+i*.19)%1;
        put(x,T.MathUtils.lerp(ground(x,z),budget.drain ? base : level(3,x,z),f),z,.033,.084,pore);
      }
      if (budget.runoff>0) for(let i=0;i<78;i++){
        const x=-4.85+5.27*((progress*4+i*.1673)%1);
        put(x,waterline(x)+.045,stream(x)+.07*Math.sin(i*4),.074,.03,flow);
      }
    }
    for(let i=0;i<budget.stored*3;i++){
      const x=-5.96+11.86*(i*.618%1),z=halfDepth+.012;
      put(x,T.MathUtils.lerp(level(1,x,z),level(3,x,z),.09+.82*(i*.351%1)),z,.046,.046,pore);
    }
    drops.count = n;
    drops.instanceMatrix.needsUpdate = true;
    if (drops.instanceColor) drops.instanceColor.needsUpdate = true;
  };
}

export function createIsland(canvas, labels) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-4,4,4,-4,.1,55);
  const {layers,cover,sky,time} = buildIsland();
  scene.add(...layers);
  const sun = new T.DirectionalLight(0xffedc4, 2.24);
  sun.position.set(5,8,3);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left:-9,right:9,top:9,bottom:-9,near:.5,far:24 });
  sun.shadow.mapSize.set(1024,1024);
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = .009;
  sun.shadow.bias = -.00035;
  scene.add(sun,new T.HemisphereLight(0xd3efff,0xcce4c8,1.65));
  const rain = water(scene);
  const ray = new T.Raycaster();
  const projected = new T.Vector3();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let { yaw,pitch: tilt } = initialView;
  let gap = 0, target = 0;
  let frame, state, last = 0;
  function draw(now) {
    frame = null;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || !state) return;
    const dt = Math.min(.05,(now-last)/1000);
    last = now;
    const dpr = Math.min(window.devicePixelRatio,2,Math.sqrt(1300000/(w*h)));
    if (canvas.width !== Math.floor(w*dpr) || canvas.height !== Math.floor(h*dpr)) {
      renderer.setDrawingBufferSize(w,h,dpr);
    }
    if (Math.abs(target-gap)>.001) {
      gap += (target-gap)*(1-Math.exp(-dt*12));
      if (Math.abs(target-gap)<.001) gap=target;
      renderer.shadowMap.needsUpdate = true;
      request();
    }
    // Keep the canopy and bedrock clear of the floating controls.
    const topPad = w < 530 ? 46 : 28;
    const bottomPad = state.raining ? 76 : 42;
    const pitch=Math.max(.045,tilt-gap*.36);
    const depth=6*Math.abs(Math.sin(yaw))+halfDepth*Math.abs(Math.cos(yaw));
    const height=((state.raining?8.35:7.3)+4*gap)*Math.cos(pitch)+2*depth*Math.sin(pitch);
    const span=Math.max(height*h/(h-topPad-bottomPad), (w<620?13.92:15.5)*h/w);
    const center=(state.raining?.73:.35)+(topPad-bottomPad)*span/(2*h);
    camera.top=span/2;
    camera.bottom=-span/2;
    camera.right=(span/2)*w/h;
    camera.left=-camera.right;
    camera.position.set(16*Math.sin(yaw)*Math.cos(pitch), center+16*Math.sin(pitch),16*Math.cos(yaw)*Math.cos(pitch));
    camera.lookAt(0,center,0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    layers.forEach((layer,i) => {
      const active=!state.raining && state.selected===i;
      layer.position.y=(2-i)*gap;
      const lid=layer.getObjectByName('lid');
      if(lid) lid.visible=gap>.005;
      for (const mat of layer.userData.paint) {
        mat.emissive.setHex(active ? 0x351802 : 0);
        const wet = i===1 || i===2 ? state.budget.stored/24 : 0;
        mat.color.copy(mat.userData.dry).multiplyScalar(1-.38*wet);
      }
      if (state.raining) return;
      const x=-5.84;
      const z=halfDepth;
      const mid=(level(i,x,z)+level(i+1,x,z))/2;
      projected.set(x,mid+layer.position.y,z).project(camera);
      const {x:left,y}=projected;
      const el = labels[i];
      el.style.visibility = pitch>.65 || Math.cos(yaw)<.85 || yaw<-.04 || w<620 ? 'hidden' : '';
      el.style.width = Math.max(30,Math.min(76,(1+left)*w/2 - 9))+'px';
      el.style.left = ((1+left)*w/2+9)+'px';
      el.style.top = ((1-y)*h/2-(i===0 ? Math.max(0,34-(.57+gap)*h/span) : 0))+'px';
    });
    renderer.render(scene,camera);
  }
  function request() { frame ??= requestAnimationFrame(draw); }
  function update(next) {
    if (!state || next.forest!==state.forest || next.raining!==state.raining || next.expanded!==state.expanded || next.selected!==state.selected) {
      renderer.shadowMap.needsUpdate = true;
    }
    state = next;
    cover(!state.raining || state.forest);
    sky.visible = state.raining && state.progress>0 && state.progress<1;
    time.value=.78+state.progress*10;
    target = next.expanded && !next.raining ? 1.18 : 0;
    if (reduced.matches || next.raining) { gap = target; }
    rain(next);
    request();
  }
  const observer = new ResizeObserver(request);
  observer.observe(canvas);
  return {
    update,
    reset() { yaw=initialView.yaw; tilt=initialView.pitch; request(); },
    rotate(dx,dy) {
      yaw -= dx*5/canvas.clientWidth;
      tilt = T.MathUtils.clamp(tilt+dy*3/canvas.clientHeight,.045+gap*.36,1.12);
      request();
    },
    pick(x,y) {
      const rect = canvas.getBoundingClientRect();
      ray.setFromCamera({x:2*(x-rect.left)/rect.width-1,y:1-2*(y-rect.top)/rect.height},camera);
      const hit = ray.intersectObjects(layers)[0];
      let object = hit?.object;
      while (object && object.userData.layer == null) object = object.parent;
      return object?.userData.layer;
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      scene.traverse(obj => {
        obj.geometry?.dispose();
        if (obj.isInstancedMesh) obj.dispose();
        if (!obj.material) return;
        for (const m of [obj.material].flat()) {
          m.map?.dispose();
          m.dispose();
        }
      });
      sun.shadow.dispose();
      renderer.dispose();
    },
  };
}
