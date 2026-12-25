import * as T from 'three';
import { MarchingCubes } from 'three/examples/jsm/objects/MarchingCubes.js';
import { bottom, halfDepth, ground, riverY, riverZ, smooth, initialView, frame } from './watershed';

const { sin, cos, abs, max, min } = Math;
const tau = 2*Math.PI;
const nx = 288, nz = 128;
const toX = i => 12*i/nx-6;
const toZ = j => 2*halfDepth*j/nz-halfDepth;

export function grid(cols, rows, sample) {
  const points = [], data = [], faces = [];
  for (let j=0;j<=rows;j++) {
    for (let i=0;i<=cols;i++) {
      const [x,y,z,a,b,c] = sample(i,j);
      points.push(x,y,z);
      data.push(a,b,c);
      if (i && j) {
        const v = j*(cols+1)+i;
        faces.push(v-cols-2,v-1,v, v-cols-2,v,v-cols-1);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(points,3));
  geo.setAttribute('color', new T.Float32BufferAttribute(data,3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}

const vertexShader = `
  attribute vec3 color;
  varying vec3 p, info;
  void main() {
    p = position;
    info = color;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`;

const noise = `
  float hash(vec2 v) {
    vec3 p = fract(vec3(v.xyx)*vec3(.1031,.103,.0973));
    p += dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float field(vec2 v){
    vec2 i=floor(v), f=fract(v); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
               mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
  }`;

// 每一面都从实际地表高程切到同一个底面，地层穿过转角时保持连续。
const sectionShader = `
  varying vec3 p, info;
  ${noise}
  void main(){
    vec2 uv = vec2(p.x+p.z,p.y);
    float grains = field(uv*85.)-.5;
    float ripple = .04*sin(p.x*3.+p.z)+.027*sin(6.*uv.x)+.02*grains;
    float depth = info.x - p.y;
    float layer = p.y - ripple - .25*info.x;
    vec3 c = vec3(.43,.30,.26);
    if(layer > -1.18) c=vec3(.70,.46,.32);
    if(layer > -1.08) c=vec3(.84,.65,.46);
    if(layer > -.89) c=vec3(.56,.35,.27);
    if(layer > -.78) c=vec3(.66,.46,.35);
    if(layer > -.62) c=vec3(.79,.54,.36);
    if(layer > -.23) c=vec3(.87,.66,.42);
    if(layer > .03) c=vec3(.67,.40,.23);
    if(layer > .32) c=vec3(.77,.49,.27);
    if (depth < .145+.04*sin(uv.x*6.)) c=mix(vec3(.91,.76,.53), vec3(.37,.24,.16),smoothstep(0.,.23,info.x));
    if (depth < .055 && info.x>.09) c=vec3(.35,.47,.14);
    c += grains*.16 + .075*(field(uv*8.)-.5) + .06*(field(uv*vec2(3.,35.))-.5);
    if(hash(floor(uv*32.))>.93) c+=.067;
    c*= info.y*(.95+.05*smoothstep(-1.4,0.,p.y));
    gl_FragColor=vec4(c,1.);
  }`;

const waterShader = `
  varying vec3 p, info;
  uniform float time;
  ${noise}
  void main(){
    float depth = info.x;
    vec2 uv = p.xz*vec2(3.,8.);
    float a = field(uv*1.8 + time*vec2(.33,.54));
    float b = field(uv*3.3 - time*vec2(.14,.81));
    float swell = mix(a,b,.42);
    vec3 c=mix(vec3(.19,.82,.77),vec3(.025,.46,.67),smoothstep(.02,.68,depth));
    c=mix(c,vec3(.13,.66,.81),1.-smoothstep(.65,2.,p.x));
    c+=.24*(swell-.45)+.075*cos(p.z*2.+p.x);
    c+=vec3(.51,.54,.49)*smoothstep(.70,.83,swell);
    float edge=1.-smoothstep(.003,.048,depth+.022*(a-.5));
    c=mix(c,vec3(.87,1.,.94),edge*.79);
    if (info.y>.5){
      c=mix(vec3(.02,.26,.43),vec3(.07,.66,.79),smoothstep(-.7,.04,p.y));
      c+=.021*sin(17.*p.x+7.*p.z+2.*p.y+time);
      if (p.y>-.024) c+=.17;
    }
    gl_FragColor=vec4(c,1.);
  }`;

export function watershed(scene, time, includeSection = true) {
  const land = grid(nx,nz,(i,j)=>{
    const x=toX(i), z=toZ(j), y=ground(x,z);
    const tint = new T.Color(0xeec68c);
    const grass = new T.Color(0xa3c850).lerp(new T.Color(0x538844),smooth((y-.18)/1.1));
    tint.lerp(grass,smooth((y-.04)/.12));
    tint.lerp(new T.Color(0x797d78),smooth((y-1.25)/.58));
    tint.lerp(new T.Color(0xeef9ff),smooth((y-1.63+.13*sin(8*x+z*12))/.29));
    tint.multiplyScalar(.93+.08*sin(19*x-z*8)*cos(z*30)+.06*sin(4*x+2*z));
    return [x,y,z,...tint.toArray()];
  });
  const grass = new T.Mesh(land,new T.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true}));
  grass.receiveShadow=true;
  scene.add(grass);
  const layers = includeSection && new T.ShaderMaterial({vertexShader, fragmentShader:sectionShader,side:T.DoubleSide});
  const water = new T.ShaderMaterial({vertexShader,fragmentShader:waterShader,uniforms:{time},side:T.DoubleSide});
  // 河道水面与地形网格对齐。隐藏在河床下的部分通过深度测试剔除。
  const surface = grid(nx,nz,(i,j)=>{
    const x=toX(i), z=toZ(j), level=riverY(x);
    return [x,level,z,level-ground(x,z),0,0];
  });
  scene.add(new T.Mesh(surface,water));
  for (const side of [-1,1]) {
    for (const front of [true,false]) {
      const count = front ? nx : nz;
      const edge = i => front ? [toX(i),side*halfDepth] : [side*6,toZ(i)];
      if (includeSection) scene.add(new T.Mesh(grid(count,1,(i,j)=>{
        const [x,z]=edge(i), top=ground(x,z);
        return [x,j ? top : bottom,z,top,front ? 1 : .81,0];
      }),layers));
      scene.add(new T.Mesh(grid(count,1,(i,j)=>{
        const [x,z]=edge(i), y=ground(x,z);
        return [x,j ? max(y,riverY(x)) : y,z,0,1,0];
      }),water));
    }
  }
  return grass;
}

// 重复的小型景物按几何体合并，交互时不需要为每一株树单独绘制。
export function forest(scene,random) {
  const groups = new Map();
  const obj = new T.Object3D();
  function place(type, color, x,y,z,w,h,d,spin=0) {
    obj.position.set(x,y,z);
    obj.scale.set(w,h,d);
    obj.rotation.set(0,spin,0);
    obj.updateMatrix();
    if (!groups.has(type)) groups.set(type,[]);
    groups.get(type).push([obj.matrix.clone(),new T.Color(color)]);
  }
  const greens=[0x225d46,0x28764e,0x478348,0x669e48,0x26745a,0x415f32];
  for(let i=0;i<1750;i++){
    const x=-5.88+random()*7.95, z=-2.48+random()*4.96;
    const y=ground(x,z);
    if(y<.11 || y<riverY(x)+.058 || y>1.54 || abs(z-riverZ(x))<.22) continue;
    const k=(.22+random()*.3)*(z>riverZ(x) && x>-3.9 ? .63 : 1);
    const r=k*.2;
    const shade=greens[Math.floor(random()*greens.length)];
    const density=.5+.29*sin(x*2.87+z*2.42)+.22*cos(z*4-x);
    if (i<1240 && random()<density && (x<-.3 || random()<.52)) {
      place('stem',0x6b4833,x,y+k*.15,z,k*.035,k*.52,k*.035);
      if(x< -1.5 || random()<.6){
        for(let j=0;j<3;j++){
          const w=r*(1-j*.185);
          place('fir',shade,x,y+k*(.41+j*.18),z,w,k*.54,w,random());
        }
      } else {
        place('rock',shade,x,y+k*.53,z,r*1.2,k*.33,r*1.16);
        place('rock',0x85ac48,x-r*.54,y+k*.57,z,r*.85,k*.23,r*.85);
      }
    } else if(i%3===0) {
      place('rock',i%5===0 ? 0xc5af85 : shade,x,y,z,r*.68,r*.62,r*.66);
    }
  }
  for(let i=0;i<90;i++){
    const x=-5.9+random()*7, z=riverZ(x)+(i%2 ? -1:1)*(.16+random()*.18);
    const y=ground(x,z), r=.025+random()*.05;
    if(y>riverY(x)) place('rock',0xb6ad92,x,y,z,r,r*.85,r*1.4);
  }
  for(let i=0; i<66; i++) {
    const x=-5.91+random()*1.74, z=1.41+random()*.99;
    const y=ground(x,z), k=.2+random()*.29;
    if (abs(z-riverZ(x))<.29) continue;
    place('stem',0x835d33,x,y+.13*k,z,k*.04,k*.44,k*.04);
    const color=greens[i%greens.length];
    place('fir',color,x,y+.45*k,z,k*.22,k*.64,k*.22);
    place('fir',color,x,y+.70*k,z,k*.17,k*.54,k*.17);
  }
  const geometries = {
    stem:new T.CylinderGeometry(.65,1,1,5),
    fir:new T.ConeGeometry(1,1,9),
    rock:new T.DodecahedronGeometry(1),
  };
  for(const [type,instances] of groups){
    const mesh = new T.InstancedMesh(geometries[type],new T.MeshStandardMaterial({roughness:1,flatShading:true}),instances.length);
    instances.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    mesh.castShadow=true;
    mesh.receiveShadow=true;
    scene.add(mesh);
  }
}

export function cloud(scene,random,x,y,z,scale) {
  const mat = new T.ShaderMaterial({
    vertexShader: `
      varying vec3 n, p;
      void main(){
        n = normalize(normalMatrix * normal);
        p = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 n, p;
      void main(){
        float tone = smoothstep(-.49,.51,p.y + .33*dot(normalize(n),normalize(vec3(.56,.78,.37))));
        vec3 col = mix(vec3(.49,.64,.74),vec3(1.,.995,.955),tone);
        col += .10 * pow(1.-abs(normalize(n).z),2.);
        gl_FragColor = vec4(col,1.);
      }`,
  });
  const mass = new MarchingCubes(54,mat,false,false,16000);
  for (let i=0;i<10;i++) {
    const u=.144+i*.078;
    const v=.465+random()*.07;
    mass.addBall(u,.48,v, .78+random()*.42, 115);
    mass.addBall(u,.49+random()*.08,v+.07,.46+random()*.47,130);
  }
  for (const [u,h,v,r] of [[.245,.54,.49,1.35],[.377,.575,.52,2.3],[.53,.64,.45,2.93],
    [.69,.584,.49,1.89],[.764,.51,.48,1.1],[.52,.49,.64,1.5],[.309,.47,.63,.9]]) {
    mass.addBall(u,h+random()*.04,v,r,98);
  }
  // 云边缘加入不同尺度的扰动，保持连贯的体积轮廓。
  for(let i=0;i<mass.field.length;i++) {
    const x=i%54, y=Math.floor(i/54)%54, z=Math.floor(i/2916);
    mass.field[i]*=1+.15*sin(x*.81+z*.77)*cos(y*.88-z*.25)+.11*sin(x*.34+y*.57+z*.72);
  }
  mass.update();
  mass.position.set(x,y,z);
  mass.scale.set(2.18*scale,1.28*scale,1.67*scale);
  scene.add(mass);
  return mass;
}

export function sunlight(scene) {
  const sun = new T.Mesh(new T.SphereGeometry(.37,32,20),new T.MeshBasicMaterial({color:0xffefb7}));
  sun.position.set(4.75,4.04,-1.7);
  const halo = new T.Mesh(new T.PlaneGeometry(3,3),new T.ShaderMaterial({
    vertexShader: 'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec2 v;void main(){gl_FragColor=vec4(1.,.89,.54,.68*pow(1.-smoothstep(.0,.5,length(v)),3.));}',
    transparent:true,depthWrite:false,
  }));
  halo.position.copy(sun.position);
  halo.onBeforeRender=(_,__,camera)=>halo.quaternion.copy(camera.quaternion);
  scene.add(sun,halo);
}

function weather(scene,random) {
  const west = cloud(scene,random,-3.68,3.57,-.61,1.06);
  const east = cloud(scene,random,3.5,3.26,-.57,.96);
  sunlight(scene);
  const rain = [];
  for (let i=0; i<480; i++){
    const x=(i%2 ? -3.7:3.52)+(random()-.5)*2.12;
    const z=-.5+(random()-.5)*.92;
    const h=(i%2 ? 3.45 : 3.17);
    rain.push({x,z,h,floor:max(ground(x-.28,z),riverY(x)),speed:1.06+random()*.4,start:random()});
  }
  const geo = new T.BufferGeometry();
  const pos = new T.BufferAttribute(new Float32Array(rain.length*6),3);
  geo.setAttribute('position',pos);
  const drops = new T.LineSegments(geo,new T.LineBasicMaterial({color:0x268aba,transparent:true,opacity:.39}));
  drops.frustumCulled=false;
  scene.add(drops);
  const vapor = new T.InstancedMesh(new T.SphereGeometry(1,8,6),
    new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.77}),72);
  const dot = new T.Object3D();
  scene.add(vapor);
  return (time,step) => {
    west.position.x=-3.68+.058*sin(time*.67);
    east.position.x=3.5+.067*sin(time*.52);
    drops.material.opacity=step===2 ? .66 : .34;
    rain.forEach(({x,z,h,floor,speed,start},i)=>{
      const t=(time*speed+start)%1;
      const y=h-t*(h-floor);
      pos.setXYZ(i*2,x-.28*t,y,z);
      pos.setXYZ(i*2+1,x-.28*t+.012,y+.07,z);
    });
    pos.needsUpdate=true;
    for(let i=0;i<vapor.count;i++){
      const f = (time*(.19+i%5*.013)+i*.619)%1;
      const sea=i%3!==0, lake=i%6===0;
      const x=(sea ? 4.58 : lake ? -3.1 : -1.68)+.44*cos(i*13.13)+.14*sin(f*7+i)-f*.43;
      const z=(sea ? .97 : lake ? .44 : 1.38) + .44*sin(i*7.76);
      dot.position.set(x,(sea ? .08 : lake ? .52 : .83)+f*(sea ? 2.67 : 2.02),z);
      const size=.022*sin(f*Math.PI);
      dot.scale.set(size,size*1.72,size);
      dot.updateMatrix();
      vapor.setMatrixAt(i,dot.matrix);
    }
    vapor.instanceMatrix.needsUpdate=true;
  };
}

export function createIsland(canvas) {
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
  if (!gl) return null;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-1,1,1,-1,.1,65);
  const sun = new T.DirectionalLight(0xffedc4,2.24);
  sun.position.set(5,8,3);
  sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-8,right:8,bottom:-7,top:7,near:.4,far:24});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.009;
  sun.shadow.bias=-.00032;
  scene.add(sun,new T.HemisphereLight(0xd3efff,0xcce4c8,1.65));
  const time={value:.78};
  let seed=77;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  watershed(scene,time);
  forest(scene,random);
  const update=weather(scene,random);
  let playing=true, visible=false, step=6, view=initialView, request=0, previous=0;
  let viewChanged=false;
  function schedule(){
    if (!request && visible) request=requestAnimationFrame(render);
  }
  function render(now) {
    request=0;
    if (!visible) return;
    if (!viewChanged && playing && previous && now-previous<30) return schedule();
    viewChanged=false;
    if (playing && previous) time.value+=min(.1,(now-previous)/1000);
    previous=now;
    const {yaw,pitch}=view;
    const {width,height,center}=frame(view);
    Object.assign(camera,{left:-width/2,right:width/2,top:height/2,bottom:-height/2});
    camera.updateProjectionMatrix();
    camera.position.set(20*sin(yaw)*cos(pitch),center+20*sin(pitch),20*cos(yaw)*cos(pitch));
    camera.lookAt(0,center,0);
    update(time.value,step);
    renderer.render(scene,camera);
    if (playing) schedule();
  }
  const resize = new ResizeObserver(()=>{
    const w=min(2240,Math.round(canvas.clientWidth*min(2,window.devicePixelRatio)));
    if(w) renderer.setSize(w,Math.round(w*.568),false);
    schedule();
  });
  resize.observe(canvas);
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    previous=0;
    schedule();
  });
  observer.observe(canvas);
  return {
    set(i,run,angle) {
      // 拖动时及时重绘相机，保留降雨、蒸发与水面共用的动画时钟。
      if (view !== angle) viewChanged=true;
      if (playing !== run) previous=0;
      step=i;
      playing=run;
      view=angle;
      schedule();
    },
    dispose(){
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(request);
      sun.shadow.dispose();
      scene.traverse(obj=>{
        obj.geometry?.dispose();
        obj.material?.dispose();
        if (obj.isInstancedMesh) obj.dispose();
      });
      renderer.dispose();
    },
  };
}
