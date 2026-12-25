<script setup>
import { ref } from 'vue';
import { useI18n } from '@/stores/i18n';
const lang=useI18n();
const t=(zh,en)=>lang.isEn?en:zh;
const active=ref(0);
const cells=[
  ['哈德莱环流','Hadley cell','赤道附近暖湿空气上升，冷却成云，降水较多。高空空气向两极流动，在南北纬约 30° 下沉。近地面气流返回赤道，受地球自转影响形成信风。','Warm, moist air rises near the equator and cools, forming clouds and rain. Air moves poleward aloft and sinks near 30°. Rotation deflects the returning surface flow into the trade winds.'],
  ['费雷尔环流','Ferrel cell','中纬度的近地面气流从约 30° 向约 60° 移动，偏转形成盛行西风。实际的热量和动量输送很大程度上由中纬度天气系统完成。','Near the surface, midlatitude air moves from around 30° toward 60° and turns into the prevailing westerlies. Weather systems play a large part in transporting heat and momentum here.'],
  ['极地环流','Polar cell','极地空气冷却下沉，沿地面向低纬流动，形成极地东风。在约 60°，冷暖空气相遇，较暖的空气被抬升。','Cold air sinks over the poles and flows toward lower latitudes as polar easterlies. Near 60° warmer air rises where air masses meet.'],
];
</script>
<template>
  <div class="geo-lesson">
    <div class="figure">
      <svg viewBox="0 0 500 320" role="img" :aria-label="t('南北半球三圈环流剖面','Three circulation cells per hemisphere')">
        <defs>
          <marker id="wind-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path fill="#ffde93" d="M0 0L10 5 0 10Z"/></marker>
        </defs>
        <circle cx="250" cy="292" r="151" fill="#286b73" stroke="#6dc0af" stroke-width="3"/>
        <g v-for="side in [-1,1]" :key="side" :transform="'translate(250 292)scale('+side+' 1)'">
          <g v-for="i in [0,1,2]" :key="i" :transform="'rotate('+i*30+')'" :opacity="active===i?1:.44">
            <path d="M0-153V-224" stroke="#b6e4dc" stroke-dasharray="4 5"/>
            <g :transform="i===1?'rotate(30)scale(-1 1)':''" fill="none" stroke="#ffde93" stroke-width="4">
              <path d="M12-170Q2-220 36-207Q80-205 95-182" marker-end="url(#wind-tip)"/>
              <path d="M95-182Q84-135 56-157Q33-166 14-166" marker-end="url(#wind-tip)"/>
            </g>
          </g>
        </g>
        <g text-anchor="middle" fill="#fff8dd" font-size="17">
          <text v-for="n in [-90,-60,-30,0,30,60,90]" :key="n" :x="250+225*Math.sin(n*Math.PI/180)" :y="295-238*Math.cos(n*Math.PI/180)">{{Math.abs(n)}}°{{n===0?'':n>0?'N':'S'}}</text>
          <text x="250" y="190">{{ t('赤道','Equator') }}</text>
          <text x="250" y="246" font-size="22">{{t(...cells[active])}}</text>
          <text x="250" y="276">{{active*30}}° – {{(active+1)*30}}°</text>
        </g>
      </svg>
      <small>{{t('南北剖面 · 大气厚度放大 · 只表示平均的南北与垂直运动','Meridional section · Atmosphere exaggerated · Mean vertical and north–south flow')}}</small>
    </div>
    <div class="copy">
      <h2>{{t('全球三圈环流','Global circulation')}}</h2>
      <button v-for="(cell,i) in cells" :key="i" :aria-pressed="i===active" @click="active=i">{{t(...cell)}}</button>
      <p>{{t(...cells[active].slice(2))}}</p>
      <details><summary>{{t('为什么 30° 附近有许多沙漠？','Why are many deserts near 30°?')}}</summary>
        <p>{{t('下沉空气受压增温，相对湿度下降，云雨较难形成。海陆分布、洋流和山脉也会改变当地的干湿状况。','Descending air compresses and warms. Relative humidity drops, making clouds and rain less likely. Oceans, currents and mountains also shape local rainfall.')}}</p>
      </details>
      <a href="https://www.weather.gov/media/wrh/online_publications/TAs/ta9220.pdf#page=4">{{t('环流图参考','Circulation diagram')}} · NOAA ↗</a><br/>
      <RouterLink :to="{name:'geography-climate'}">{{t('比较三种气候图','Compare climate charts')}} →</RouterLink>
    </div>
  </div>
</template>
<style scoped>
a { display:inline-block; margin-top:20px; font-weight:600; text-decoration:underline; text-underline-offset:4px; }
</style>
