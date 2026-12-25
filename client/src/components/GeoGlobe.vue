<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useI18n } from '@/stores/i18n';
const lang = useI18n();
const t = (zh,en) => lang.isEn ? en : zh;
const lon = ref(108), lat = ref(25), hour = ref(4);
const grid = ref(true), sunlight = ref(false), globe = ref(null);
const texture = new Image();
const rad = Math.PI / 180;
const size = 512;
let map, frame, drag, settleTimer;
const buffers = new Map();

// 拖动时只计算四分之一的像素。操作停止后再补画清晰帧。
function draw(resolution) {
  frame = undefined;
  const canvas = globe.value;
  if (!map || !canvas) return;
  if (canvas.width !== resolution) {
    canvas.width = resolution;
    canvas.height = resolution;
  }
  const ctx = canvas.getContext('2d');
  if (!buffers.has(resolution)) buffers.set(resolution, ctx.createImageData(resolution, resolution));
  const pixels = buffers.get(resolution);

  // 把 Vue 状态和贴图尺寸留在像素循环外。
  const center = lon.value, showGrid = grid.value, lit = sunlight.value;
  const { width, height } = texture;
  const solarOffset = hour.value * 15 - 180;
  const tilt = lat.value * rad, sin = Math.sin(tilt), cos = Math.cos(tilt);
  for (let j = 0; j < resolution; j++) {
    const y = 1 - (2*j+1)/resolution;
    for (let i = 0; i < resolution; i++) {
      const x = (2*i+1)/resolution-1, depth = 1-x*x-y*y;
      if (depth < 0) continue;
      const z = Math.sqrt(depth);
      const phi = Math.asin(Math.min(1, Math.max(-1, y*cos+z*sin)));
      const lambda = center + Math.atan2(x, z*cos-y*sin)/rad;
      const col = Math.floor(((lambda+540)%360)*width/360);
      const row = Math.min(height-1, Math.floor((.5-phi/Math.PI)*height));
      const source = 4*(row*width+col), dest = 4*(j*resolution+i);
      const cosPhi = lit || showGrid ? Math.cos(phi) : 0;
      const light = lit
        ? .14 + .91*Math.min(1, Math.max(0, cosPhi*Math.cos((lambda+solarOffset)*rad)*12+.5))
        : .54 + .6*z;
      const line = showGrid && (Math.abs(Math.sin(lambda*rad*6))*cosPhi < .036 || Math.abs(Math.sin(phi*6)) < .036);
      const rim = 16*(1-z)**2;
      for (let c = 0; c < 3; c++) {
        const color = map[source+c]*light+(c+1)*rim;
        pixels.data[dest+c] = line ? color*.68+78 : color;
      }
      pixels.data[dest+3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
}
function schedule() {
  clearTimeout(settleTimer);
  if (frame === undefined) frame = requestAnimationFrame(() => draw(size/2));
  settleTimer = setTimeout(() => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => draw(size));
  }, 120);
}
watch([lon,lat,hour,grid,sunlight],schedule);
onMounted(()=>{
  texture.onload=()=>{
    const tmp=document.createElement('canvas');
    tmp.width=texture.width; tmp.height=texture.height;
    const ctx=tmp.getContext('2d');
    ctx.drawImage(texture,0,0);
    map=ctx.getImageData(0,0,tmp.width,tmp.height).data;
    cancelAnimationFrame(frame);
    draw(size);
  };
  texture.src='/simulations/assets/tex-earth.webp';
});
onBeforeUnmount(()=>{ texture.onload=null; clearTimeout(settleTimer); cancelAnimationFrame(frame); });
function grab(e) {
  if (!e.isPrimary) return;
  globe.value.setPointerCapture(e.pointerId);
  drag={ id:e.pointerId,x:e.clientX,y:e.clientY,lon:lon.value,lat:lat.value };
}
function move(e) {
  if(drag?.id !== e.pointerId) return;
  const k=150/globe.value.clientWidth;
  lon.value=((Math.round(drag.lon-(e.clientX-drag.x)*k)+540)%360+360)%360-180;
  lat.value=Math.min(90,Math.max(-90,Math.round(drag.lat+(e.clientY-drag.y)*k)));
}
</script>
<template>
  <div class="geo-lesson">
    <div class="figure">
      <div class="sphere">
        <canvas ref="globe" :width="size" :height="size" @pointerdown="grab" @pointermove="move" @lostpointercapture="drag=null" :aria-label="t('地球仪','Globe')"/>
      </div>
      <small>{{ t('拖动地球 · 金圈标出视野中心 · 经纬网间隔 30°','Drag to turn · Gold ring at center · Grid every 30°') }}</small>
    </div>
    <div class="copy">
      <h2>{{ t('你正看向哪里？','Where are you looking?') }}</h2>
      <button v-for="[name,en,x,y] in [['亚洲','Asia',108,25],['非洲','Africa',20,0],['太平洋','Pacific',-155,0],['北极','North Pole',0,90]]" :key="en" @click="lon=x;lat=y">{{ t(name,en) }}</button>
      <label>{{ t('中心经度','Longitude') }} · {{ Math.abs(lon) }}°{{lon<0?'W':lon>0?'E':''}}<input type="range" min="-180" max="180" v-model.number="lon"/></label>
      <label>{{ t('中心纬度','Latitude') }} · {{ Math.abs(lat) }}°{{lat<0?'S':lat>0?'N':''}}<input type="range" min="-90" max="90" v-model.number="lat"/></label>
      <label><input type="checkbox" v-model="grid"/> {{ t('显示经纬网','Show grid') }}</label>
      <label><input type="checkbox" v-model="sunlight"/> {{ t('模拟春分日昼夜','Equinox lighting') }}</label>
      <label v-if="sunlight">UTC {{ hour }}:00<input type="range" min="0" max="23" v-model.number="hour"/></label>
      <p>{{ sunlight ? t('春分时太阳直射赤道，晨昏线经过两极。把时间往后拨 12 小时，看看哪些地方由白天变成了夜晚。模型忽略均时差与大气折射。','At the equinox, the day–night boundary passes through both poles. Advance 12 hours to switch sides. Refraction and the equation of time are omitted.') : t('经线在南北两极汇合。切换到北极视角，同样相差 30° 经度的两条线，靠近极点时相距多远？','Meridians converge at the poles. Look down on the North Pole and follow two meridians 30° apart toward the center.') }}</p>
    </div>
  </div>
</template>
<style scoped>
.sphere { width:min(92%,460px); position:relative; margin:22px auto 32px; border-radius:50%; box-shadow:0 0 48px #3badd855,0 0 6px #9be4ff; }
canvas { display:block; width:100%; touch-action:none; cursor:grab; }
.sphere::after { content:''; position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); border:2px solid var(--sand); box-shadow:0 0 3px black; border-radius:50%; width:12px; height:12px; pointer-events:none; }
</style>
