import * as T from 'three';
import { grid } from './jelly-island';

export const halfDepth = 3.65;
export const initialView = { yaw: .29, pitch: .52 };
const { sin, cos, exp, abs, min, max } = Math;
const bell = v => exp(-v*v);
export const stream = x => -.85 + .68*sin(1.7*x+1) + .20*sin(3*x);
export const waterline = x => .22 + .048*max(0,-x-1.15)**2;

// Signed distance to the banks. The spring fans out into a shallow woodland pool.
function bank(x,z) {
  const pool = Math.hypot((x-1.14)/2.65,(z-.23)/1.98)-1+.044*sin(x*4+z*2)+.04*cos(5*z);
  const brook=max(abs(z-stream(x))-.26-.06*sin(4*x),-4.95-x,x+.65);
  return min(pool*1.8,brook);
}

export function ground(x,z) {
  const d=bank(x,z);
  const hills=1.12*bell((x+4.15)/2.1)*bell((z+2.5)/1.9)
    +.78*bell((x-3.2)/2.5)*bell((z+3.4)/1.5)
    +.42*bell((x+3.8)/1.8)*bell((z-2.5)/1.65);
  const detail=.077*sin(2*x+z)*cos(3*z)+.035*sin(7*x+4*z)+.018*sin(19*z-11*x);
  const rise=.28+.025*(4-x)+hills+detail;
  return waterline(x)+ (d<0 ? max(-.56,d*.78) : rise*(1-exp(-d*1.95)));
}

export function meadow(group,time) {
  const sample=(i,j)=>[i/24-6,halfDepth*(j/64-1)];
  const grass=grid(288,128,(i,j)=>{
    const [x,z]=sample(i,j), y=ground(x,z), d=bank(x,z);
    const shade=new T.Color(0xb7cf53).lerp(new T.Color(0x4b923e),.52+.24*sin(2*x-z)+.2*cos(x+2*z));
    const color=new T.Color(0xd5bd83).lerp(shade,T.MathUtils.smoothstep(d,.025,.21));
    color.multiplyScalar(.94+.11*sin(22*x+34*z)*cos(23*z-x)+.05*sin(x*9-z));
    return [x,y,z,...color.toArray()];
  });
  const land=new T.Mesh(grass,new T.MeshStandardMaterial({vertexColors:true,flatShading:true}));
  land.receiveShadow=true;
  group.add(land);

  const pond=grid(288,128,(i,j)=>{
    const [x,z]=sample(i,j);
    return [x,waterline(x),z,-bank(x,z),0,0];
  });
  const water=new T.ShaderMaterial({
    uniforms:{ time },
    vertexShader:`attribute vec3 color;
      varying vec3 v;
      void main(){
        v=vec3(position.xz,color.x);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec3 v;
      uniform float time;
      void main(){
        if(v.z<0.) discard;
        float wave=sin(46.*v.y+sin(7.*v.x+time)*1.6+time*2.)*.48
                  +sin(72.*v.y-9.*v.x+time*3.)*.32+cos(14.*v.x+v.y*9.)*.2;
        vec3 c=mix(vec3(.28,.84,.70),vec3(.018,.40,.46),smoothstep(0.,1.2,v.z));
        c+=.045*wave+.24*smoothstep(.72,.98,wave);
        c+=.19*(1.-smoothstep(0.,.06,v.z));
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const waterMesh=new T.Mesh(pond,water);
  // Pick the actual terrain below, including through transparent bank pixels.
  waterMesh.raycast=()=>{};
  group.add(waterMesh);
  return land;
}

export function woodland(plants,rocks,random) {
  const batches=new Map();
  const dummy=new T.Object3D();
  function put(type,color,x,y,z,w,h,d,spin=0,lean=0){
    dummy.position.set(x,y,z);
    dummy.scale.set(w,h,d);
    dummy.rotation.set(0,spin,lean,'YXZ');
    dummy.updateMatrix();
    if(!batches.has(type)) batches.set(type,[]);
    batches.get(type).push([dummy.matrix.clone(),new T.Color(color)]);
  }
  const pick=list=>list[Math.floor(random()*list.length)];
  const grove=[];
  for(let i=0;i<780;i++){
    const x=random()*11.1-5.55,z=random()*6.36-3.18;
    const d=bank(x,z);
    if(d<.48 || (z>1 && x> -2.35) || (z>-.65 && x>3.4)) continue;
    if(x<-.7 && z>stream(x) && z<stream(x)+1.36) continue;
    const h=(.85+random()*1.19)*(z>1?.59:.9);
    if(grove.some(([a,b,k])=>Math.hypot(a-x,b-z)<(h+k)*.24)) continue;
    grove.push([x,z,h]);
    const y=ground(x,z);
    put('stem',0x76502e,x,y+h*.24,z,h*.048,h*.69,h*.048);
    if((z< -1.45 || x< -4.3) && random()<.67){
      const color=pick([0x18573e,0x19654a,0x25805a,0x3c7437]);
      for(let j=0;j<4;j++){
        const r=h*(.23-j*.039);
        put('fir',color,x,y+h*(.43+j*.18),z,r,h*.52,r,random());
      }
    }else{
      const color=pick([0x86b135,0x5c9a31,0x387939,0x9ebc35,0xe99a26,0x6eac45,0x448332]);
      for(let j=0;j<6;j++){
        const a=j*2.4,r=h*.165;
        const tint=new T.Color(color).multiplyScalar(.82+random()*.38);
        put('leaf',tint,x+r*cos(a),y+h*(.58+random()*.19),z+r*sin(a),r*1.46,r*1.7,r*1.4,a);
      }
      put('leaf',color,x,y+.83*h,z,h*.28,h*.28,h*.28);
    }
  }
  // Riparian belt, meadow flowers and patches of floating leaves.
  for(let i=0;i<3200;i++){
    const x=random()*11.76-5.88,z=(random()-.5)*7.12;
    const y=ground(x,z),d=bank(x,z),w=waterline(x);
    if(d<-.12){
      if(x>-.4 && d>-.65 && sin(3*x+2*z)>.1){
        const r=.045+random()*.1;
        put('leaf',pick([0x68a632,0xa1c737,0x449644]),x,w+.018,z,r,.018,r,random());
        if(random()<.14) put('leaf',0xffbbcf,x,w+.07,z,.064,.075,.064);
      }
      continue;
    }
    if(d<.23){
      if(random()<.35){
        const r=.047+random()*.145;
        put('rock',pick([0x828580,0xa9a18c,0x676f64]),x,y,z,r,r*.79,r*.91,random());
      }else if(x>-.5){
        const h=.15+random()*.37;
        for(let j=-1;j<=1;j++) put('fir',0x72982a,x+j*.05,y+h*.4,z,.037,h,.032,0,-.34*j);
        if(i%4===0) put('stem',0x82432a,x,y+h*.87,z,.028,.16,.028);
      }
    }else if(d>.3 && i%3===0){
      const shrub=sin(3*x+z)*cos(z*4)>.4;
      const r=shrub ? .09+random()*.17 : .028+random()*.04;
      put('leaf',pick([0x689536,0x8bb130,0x47792c,0xb6cc4a]),x,y+r*.35,z,r,r*.94,r,random());
      if(!shrub && z>0 && random()<.59)
        put('leaf',pick([0xfffbdd,0xffd337,0xe8874a,0xb49bfc]),x,y+r*1.7,z,.046,.049,.046);
    }
  }
  // Short timber observation pier on the eastern shore.
  for(let i=0;i<17;i++){
    const x=2.46+i*.148,z=.47+.13*(x-2.46);
    put('board',i%3 ? 0xb27642:0xd59e5b,x,.61,z,.139,.065,.78,-.13);
    if(i%4===0) for(const side of [-1,1])
      put('stem',0x72452c,x,.27,z+side*.32,.054,.96,.054);
  }
  const shapes={
    stem:new T.CylinderGeometry(.81,1,1,7),fir:new T.ConeGeometry(1,1,8),
    rock:new T.DodecahedronGeometry(),leaf:new T.IcosahedronGeometry(1,1),board:new T.BoxGeometry(),
  };
  for(const [type,items] of batches){
    const mesh=new T.InstancedMesh(shapes[type],new T.MeshStandardMaterial({flatShading:true}),items.length);
    items.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color);});
    mesh.castShadow=mesh.receiveShadow=true;
    (type==='rock'||type==='board'?rocks:plants).add(mesh);
  }
}

