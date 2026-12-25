<script setup>
import { ref } from 'vue';
import EarthLayers from './EarthLayers.vue';
import { useI18n } from '@/stores/i18n';
const lang=useI18n();
const t=(zh,en)=>lang.isEn?en:zh;
const layer=ref(1), boundary=ref(0), motion=ref(55);
const layers=[
  ['地壳','Crust','地球最外侧的岩石薄层。大洋地壳通常比大陆地壳薄。地壳和上地幔最上部共同组成岩石圈。','The rocky skin of Earth. Oceanic crust is generally thinner than continental crust. The crust and uppermost mantle form the lithosphere.'],
  ['地幔','Mantle','从地壳底部延伸至地下约 2,900 千米。大部分地幔岩石是固态的，在漫长的地质时间里可以缓慢变形、流动。','The mantle reaches about 2,900 km below the surface. Mostly solid rock can deform and flow over geological time.'],
  ['外核','Outer core','主要由液态铁和其他元素组成。导电流体的运动维持着地球的主要磁场。','Moving, electrically conducting liquid metal in the outer core sustains most of Earth’s magnetic field.'],
  ['内核','Inner core','地心附近的压力巨大，富铁物质即使在极高温度下也能保持固态。','Immense pressure near the center keeps iron-rich material solid even at high temperatures.'],
];
const edges=[
 ['汇聚','Convergent','较密的大洋板块向大陆板块下方俯冲。海沟出现在板块弯折处，向陆一侧可能形成火山带。','Dense oceanic lithosphere dives under the continent. A trench forms at the bend and volcanoes can develop inland.'],
 ['张裂','Divergent','板块彼此远离，下面的地幔物质上升、减压并部分熔融。岩浆冷却后形成新的洋壳。','Plates separate. Rising mantle partly melts as pressure drops. Magma cools to form new oceanic crust.'],
 ['错动','Transform','从上方看，两侧岩块沿断层水平滑动。观察道路的两段如何错开。断层锁定后突然滑动可以引发地震。','In plan view, blocks slide past one another. Watch the road become offset. Sudden slip after locking can cause earthquakes.'],
];
</script>
<template>
  <div class="geo-lesson">
    <div class="figure">
      <div class="cut">
        <EarthLayers/>
        <i :style="{left:[76,69,60,53][layer]+'%',top:[31,37,43,48][layer]+'%'}"></i>
      </div>
      <small>{{ t('结构示意 · 地壳厚度已放大','Schematic · Crust exaggerated') }}</small>
    </div>
    <div class="copy">
      <h2>{{ t('从地表到地心','Surface to center') }}</h2>
      <button v-for="(l,i) in layers" :key="i" :aria-pressed="layer===i" @click="layer=i">{{ t(...l) }}</button>
      <p>{{ t(...layers[layer].slice(2)) }}</p>
      <details><summary>{{ t('板块只包含地壳吗？','Are plates just crust?') }}</summary>{{ t('板块是岩石圈的碎块，也包括地幔顶部坚硬的部分。','Plates are pieces of the lithosphere and include rigid uppermost mantle.') }}</details>
      <small><a href="https://volcanoes.usgs.gov/vsc/glossary/mantle.html">USGS · {{t('地幔','Mantle')}} ↗</a></small>
    </div>
  </div>
  <div class="geo-lesson plates">
    <div class="figure">
      <svg viewBox="0 0 480 260" role="img" :aria-label="t(...edges[boundary])">
        <rect width="480" height="260" fill="#b8dfdf"/>
        <rect y="90" width="480" height="170" fill="#da7747"/>
        <g v-if="boundary===0">
          <path d="M0 62H300V130H0" fill="#459bb1"/>
          <path d="M0 95H180Q210 95 231 121L380 247" fill="none" stroke="#514c49" stroke-width="32"/>
          <path d="M219 76L271 49 310 51 345 12 385 52 480 40V137H290Z" fill="#90603e"/>
          <path d="M219 76L271 49 310 51 345 12 385 52 480 40" stroke="#719444" stroke-width="10" fill="none"/>
          <circle :cx="155+motion*1.8" :cy="95+Math.max(0,motion*1.8-45)*.846" r="8" fill="#ffe399"/>
          <text x="78" y="103">→</text><text x="365" y="96">←</text>
        </g>
        <g v-else-if="boundary===1">
          <rect width="480" height="100" fill="#429bb3"/>
          <path d="M0 100H140L240 60 340 100H480V146H0Z" fill="#584840"/>
          <path d="M195 202L239 60 283 202Z" fill="#ffbf46"/>
          <g v-for="d in [-1,1]" :key="d">
            <circle :cx="240+d*(motion+5)" :cy="80+motion*.39" r="8" fill="#ffe399"/>
            <text :x="220+d*148" y="128">{{d===1?'→':'←'}}</text>
          </g>
        </g>
        <g v-else>
          <rect width="240" height="260" fill="#88a465"/><rect x="240" width="240" height="260" fill="#a7b980"/>
          <path :d="'M0 '+(130-motion)+'h240M240 '+(130+motion)+'h240'" stroke="#faf0c2" stroke-width="13"/>
          <path d="M240 0V260" stroke="#654b38" stroke-width="4"/>
          <text x="175" y="146">↑</text><text x="276" y="146">↓</text>
        </g>
      </svg>
      <small>{{ t('拖动滑块追踪相对位移，示意图不按比例','Move the slider to track relative motion · Not to scale') }}</small>
    </div>
    <div class="copy">
      <h2>{{ t('板块怎样运动？','Moving plates') }}</h2>
      <button v-for="(e,i) in edges" :key="i" :aria-pressed="boundary===i" @click="boundary=i">{{ t(...e) }}</button>
      <label>{{ t('相对位移','Relative displacement') }}<input type="range" v-model.number="motion" min="0" max="100"/></label>
      <p>{{ t(...edges[boundary].slice(2)) }}</p>
    </div>
  </div>
</template>
<style scoped>
.plates { margin-top:28px; }
.cut { position:relative; }
.cut i { position:absolute; width:14px; height:14px; transform:translate(-50%,-50%); background:#fff; border:3px solid #173d31; border-radius:50%; box-shadow:0 0 0 4px #ffffff90; }
text { fill:white; font-size:32px; }
</style>
