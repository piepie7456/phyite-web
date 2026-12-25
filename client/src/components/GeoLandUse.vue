<script setup>
import { ref, computed } from 'vue';
import { useI18n } from '@/stores/i18n';
defineProps({ human:Boolean });
const lang=useI18n();
const t=(zh,en)=>lang.isEn?en:zh;
const flow=ref(80), head=ref(60), efficiency=ref(85);
const power=computed(()=>1000*9.81*flow.value*head.value*(efficiency.value/100)/1e6);
const people=ref(50), area=ref(100);
const density=computed(()=>people.value*10000/area.value);
const side=computed(()=>Math.sqrt(area.value)*14);
</script>
<template>
  <div class="geo-lesson">
    <div v-if="human" class="figure">
      <svg viewBox="0 0 400 360" role="img" :aria-label="t('固定比例的城区面积与人口分布示意','Urban area and population at a fixed scale')">
        <pattern id="land-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" stroke="#387161" fill="none"/></pattern>
        <rect x="32" width="336" height="336" fill="url(#land-grid)"/>
        <rect :x="200-side/2" :y="168-side/2" :width="side" :height="side" fill="#427765" stroke="#b0dfbd"/>
        <circle v-for="i in people" :key="i" :cx="200+side*(((i*0.618034)%1)-.5)*.93" :cy="168+side*(((i*.414214)%1)-.5)*.93" :r="Math.min(4,side/25)" fill="#ffd183"/>
        <path d="M34 340v6h70v-6" stroke="white" fill="none"/><text x="112" y="352" fill="white">5 km</text>
      </svg>
      <small>{{t('一个点代表 1 万人 · 正方形代表城区 · 假想城市','Each dot represents 10,000 people · Square city footprint · Illustrative data')}}</small>
    </div>
    <div v-else class="figure">
      <svg viewBox="0 0 480 310" role="img" :aria-label="t('水库、压力管道与水轮机示意','Reservoir, penstock and turbine')">
        <path d="M0 96L60 20 152 152 230 80 322 210 480 240V310H0Z" fill="#396650"/>
        <rect x="0" :y="240-head*1.4" width="176" :height="head*1.4+40" fill="#4ca4b7"/>
        <path d="M158 42H186L247 275H157Z" fill="#c9bc9d"/>
        <path d="M270 240H480V280H270Z" fill="#4ca4b7"/>
        <path :d="'M95 '+(256-head*1.4)+'H165L300 256H395'" fill="none" stroke="#8ce5ed" :stroke-width="3+flow/15"/>
        <circle cx="300" cy="256" r="24" fill="#1c4f5a" stroke="#ffdc8a" stroke-width="4"/>
        <path d="M283 256H317M300 239V273M288 244L312 268M288 268L312 244" stroke="#ffdc8a" stroke-width="5"/>
        <path :d="'M220 '+(240-head*1.4)+'h24m-12 0V240m-12 0h24'" stroke="white" stroke-width="2"/>
        <g fill="white" font-size="19"><text x="253" :y="238-head*.7">{{head}} m</text><text x="15" :y="232-head*1.4">{{flow}} m³/s</text><text x="303" y="212">{{t('水轮机','Turbine')}}</text></g>
      </svg>
      <small>{{t('水头为可利用的有效高度差 · 图形不按比例','Head is the usable height difference · Not to scale')}}</small>
    </div>
    <div v-if="human" class="copy">
      <h2>{{t('城市越大，人口越密吗？','Does a bigger city mean greater density?')}}</h2>
      <label>{{t('居民人数','Population')}} · {{(people*10000).toLocaleString()}}<input type="range" min="10" max="150" v-model.number="people"/></label>
      <label>{{t('城区面积','Urban area')}} · {{area}} km²<input type="range" min="25" max="500" step="25" v-model.number="area"/></label>
      <output>{{t('人口密度','Density')}} ≈ {{Math.round(density).toLocaleString()}} {{t('人','people')}}/km²</output>
      <p>{{t('保持人口不变，将面积从 100 平方千米改成 200 平方千米。平均人口密度会减半，但每个街区的拥挤程度还取决于住房和交通分布。','Keep the population fixed and increase the area from 100 to 200 km². Average density halves. Local crowding also depends on housing and transport patterns.')}}</p>
      <button @click="people=50;area=100">{{t('紧凑城区','Compact city')}}</button>
      <button @click="people=50;area=200">{{t('向外扩展','Expand outward')}}</button>
    </div>
    <div v-else class="copy">
      <h2>{{t('从水的落差到电功率','From falling water to electricity')}}</h2>
      <label>{{t('流量','Flow')}} · {{flow}} m³/s<input type="range" min="0" max="200" step="5" v-model.number="flow"/></label>
      <label>{{t('有效水头','Net head')}} · {{head}} m<input type="range" min="20" max="130" step="5" v-model.number="head"/></label>
      <label>{{t('综合效率','Efficiency')}} · {{efficiency}}%<input type="range" min="50" max="95" v-model.number="efficiency"/></label>
      <output>{{t('输出功率','Output')}} ≈ {{power.toFixed(2)}} MW</output>
      <p>{{t('功率 = 水的密度 × 重力加速度 × 流量 × 水头 × 效率。流量翻倍时，若其他条件不变，功率也翻倍。','Power = water density × gravitational acceleration × flow × head × efficiency. Double the flow with everything else fixed and power doubles.')}}</p>
      <details><summary>{{t('能把所有河水都拿来发电吗？','Why leave water in the river?')}}</summary>{{t('下游生态、供水和航运都需要水。模型没有考虑生态流量、季节变化和机组容量限制。','Downstream ecosystems, water supply and navigation need water too. This model omits ecological flows, seasonal changes and generator limits.')}}</details>
    </div>
  </div>
</template>
