import * as T from 'three';
import { grid, cloud } from './jelly-island';
import { ground, waterline, halfDepth, meadow, woodland } from './forest-pool';

const tau = Math.PI*2;
const colors = ['#563323','#9b5837','#c77a45','#dfb47e','#656676'];
export const base = -2.96;

// The upper boundary follows the terrain. Deeper strata follow gentler folds.
export function level(i,x,z) {
  const y = ground(x,z);
  if (!i) return y;
  if (i===5) return base;
  const ripple = .04*Math.sin(x*3+z)+.022*Math.sin(7*(x+z));
  const cover = T.MathUtils.smoothstep(y-waterline(x),0,.12);
  if (i===1) return y-.035-cover*(.21+ripple*.65);
  return y-(y-base)*[0,0,.28,.51,.76][i]+ripple;
}

function grain(index, random) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = colors[index];
  ctx.fillRect(0, 0, 2048, 128);
  for (let i = 0; i < 4300; i++) {
    const radius = .45 + random() ** 5 * 3;
    ctx.fillStyle = random() < .54 ? '#fff6c93d' : '#2c100833';
    ctx.beginPath();
    ctx.ellipse(random() * 2048, random() * 128, radius, radius * .68, random() * 3, 0, tau);
    ctx.fill();
  }
  // Branching fine roots in A, fractures in R.
  if (index === 1 || index === 4) {
    const roots = index === 1;
    function branch(x, y, dx, size, depth) {
      for (let n = 0; n < 7 && y < 135; n++) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        dx = dx * .7 + (random() - .5) * (roots ? 13 : 25);
        x += dx;
        y += (roots ? 8 : 18) * random() + 4;
        ctx.lineTo(x, y);
        ctx.lineWidth = size;
        ctx.strokeStyle = roots ? '#f6c07c' : '#313b4c';
        ctx.stroke();
        size *= roots ? .78 : .94;
        if (depth && random() > .55) branch(x, y, dx + (random() - .5) * 46, size * .56, depth - 1);
      }
    }
    ctx.lineCap = 'round';
    for (let x = 35; x < 2048; x += 100 + random() * 175) branch(x, 0, 0, 5, roots ? 2 : 1);
  }
  if (index === 0) {
    // Moss overhang above the dark organic horizon.
    ctx.beginPath();
    ctx.moveTo(0,0);
    for (let x=0; x<=2048; x+=2) {
      ctx.lineTo(x,26+5*Math.sin(x*.05)+4*Math.cos(x*.14)+random()*4);
    }
    ctx.lineTo(2048,0);
    ctx.fillStyle = '#88bd38';
    ctx.fill();
  }
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = T.RepeatWrapping;
  return texture;
}


function section(layer,index,random) {
  const mat = new T.MeshStandardMaterial({
    map:grain(index,random),side:T.DoubleSide,roughness:1,
  });
  const cap = new T.MeshStandardMaterial({color:colors[index],side:T.DoubleSide,flatShading:true});
  layer.userData.paint=[mat,cap];
  for (const material of [mat,cap]) material.userData.dry=material.color.clone();
  // Use identical grid spacing at every interface, including all four corners.
  for (const side of [-1,1]) for (const front of [true,false]) {
    const count=front ? 288 : 128;
    const uv=[];
    const wall=grid(count,1,(i,j)=>{
      const x=front ? i/24-6 : side*6;
      const z=front ? side*halfDepth : halfDepth*(i/64-1);
      uv.push(i/288,j);
      return [x,level(index+1-j,x,z),z,1,1,1];
    });
    wall.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    layer.add(new T.Mesh(wall,mat));
  }
  if (index) {
    const lid=grid(144,64,(i,j)=>{
      const x=i/12-6, z=halfDepth*(j/32-1);
      return [x,level(index,x,z)-.004,z,1,1,1];
    });
    const mesh=new T.Mesh(lid,cap);
    mesh.name='lid';
    layer.add(mesh);
  }
}

export function buildIsland() {
  let seed=77;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const layers=colors.map((_,layer)=>{
    const group=new T.Group();
    group.userData.layer=layer;
    return group;
  });
  const surface=layers[0];
  const time={value:.78};
  const land=meadow(surface,time);
  const trees=new T.Group();
  woodland(trees,surface,random);
  surface.add(trees);
  const sky=new T.Group();
  cloud(sky,random,-2.85,4.4,.35,1.24);
  cloud(sky,random,1.28,4,-1.15,.79);
  sky.traverse(obj => { obj.raycast = () => {}; });
  surface.add(sky);
  const grass=land.geometry.attributes.color;
  const soil=grass.clone();
  const pos=land.geometry.attributes.position;
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i), y=pos.getY(i);
    if (y>waterline(x)+.02) {
      const tint=new T.Color(0xbf8950).multiplyScalar(.91+.12*Math.sin(12*x+7*pos.getZ(i)));
      soil.setXYZ(i,tint.r,tint.g,tint.b);
    }
  }
  layers.forEach((layer,i)=>section(layer,i,random));

  // Fragments of weathered parent material on the exposed rock faces.
  const chips=new T.InstancedMesh(new T.DodecahedronGeometry(1),
    new T.MeshStandardMaterial({flatShading:true}),270);
  const obj=new T.Object3D();
  for(let i=0;i<chips.count;i++){
    const front=i%3!==0, side=i%2?1:-1;
    const x=front ? random()*11.9-5.95 : side*6;
    const z=front ? side*halfDepth : (random()-.5)*(2*halfDepth-.1);
    const r=.018+random()**2*.14;
    obj.position.set(x,T.MathUtils.lerp(level(4,x,z),level(3,x,z),.22+random()*.56),z);
    obj.scale.set(r,.52*r,.65*r);
    obj.rotation.set(random(),random()*3,random()-.5);
    obj.updateMatrix();
    chips.setMatrixAt(i,obj.matrix);
    chips.setColorAt(i,new T.Color(i%4 ? 0xa77d59 : 0x706b64).multiplyScalar(.6+random()*.6));
  }
  layers[3].add(chips);
  const organic=surface.userData.paint[0];
  const topsoil=layers[1].userData.paint[0];
  const litter=organic.map;
  const roots=topsoil.map;
  const bare=grain(2,random);
  topsoil.addEventListener('dispose',()=>{
    if (topsoil.map===roots) bare.dispose();
    else { roots.dispose(); litter.dispose(); }
  });
  return {layers,sky,time,cover(forestVisible){
    if(trees.visible===forestVisible) return;
    trees.visible=forestVisible;
    land.geometry.setAttribute('color',forestVisible ? grass : soil);
    topsoil.map=forestVisible ? roots : bare;
    organic.map=forestVisible ? litter : bare;
  }};
}
