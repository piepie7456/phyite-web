<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { experiments } from '@/data/ocean';

const props = defineProps({ id: { type: String, required: true } });
const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const item = computed(() => experiments.find(exp => exp.id === props.id));

// 横轴 120 m。相位以观测点为原点，修改周期时保留当前相位。
const period = ref(5);
const length = computed(() => 9.81 * period.value ** 2 / (2 * Math.PI));
const phase = ref(0);
// 波形只随周期改变。多绘制一个波长，播放时平移曲线，避免逐帧重建 SVG 点列。
const wavelength = computed(() => 5 * length.value);
const wave = computed(() => {
  const span = wavelength.value;
  const count = Math.ceil((600 + span) / 3);
  return Array.from({ length: count + 1 }, (_, i) => {
    const x = 600 - (count - i) * 3;
    return x + ',' + (124 - 36 * Math.cos(2 * Math.PI * (x - 300) / span)).toFixed(2);
  }).join(' ');
});
const fillPoints = computed(() => (-Math.ceil(wavelength.value / 3) * 3) + ',260 ' + wave.value + ' 600,260');
const playing = ref(false);
const model = ref(null);
let frame, last, observer;
let visible = true;

function animate(now) {
  phase.value = (phase.value + (now - last) / 1000 / period.value) % 1;
  last = now;
  frame = requestAnimationFrame(animate);
}
function syncPlayback() {
  cancelAnimationFrame(frame);
  if (!playing.value || !visible || document.hidden) return;
  last = performance.now();
  frame = requestAnimationFrame(animate);
}
function toggle() {
  playing.value = !playing.value;
  syncPlayback();
}
onMounted(() => {
  if (props.id !== 'waves') return;
  document.addEventListener('visibilitychange', syncPlayback);
  if (!('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  });
  observer.observe(model.value);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  document.removeEventListener('visibilitychange', syncPlayback);
  cancelAnimationFrame(frame);
});

// 以高潮为起点，半日潮周期 745 分钟，潮差 4 m。
const minutes = ref(180);
const level = computed(() => 2 * Math.cos(2 * Math.PI * minutes.value / 745));
const waterY = computed(() => 150 - level.value * 32);
const time = computed(() => Math.floor(minutes.value / 60) + ' h ' + minutes.value % 60 + ' min');
const speed = ref(0.5);
const distance = computed(() => speed.value * 6 * 3.6);
</script>

<template>
  <div class="lab">
    <div class="instructions">
      <h2 id="experiment">{{ t(...item.question) }}</h2>
      <p>{{ t(...item.explanation) }}</p>
      <p class="note">{{ t(...item.note) }}</p>
    </div>
    <div ref="model" class="model">
      <svg viewBox="0 0 600 260" role="img" :aria-label="t(...item.question)">
        <defs>
          <linearGradient id="water" x2="0" y2="1">
            <stop stop-color="#279eaa"/><stop offset="1" stop-color="#064969"/>
          </linearGradient>
          <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
            <path d="M0 50V0H50" fill="none" stroke="#357d8e" opacity=".25"/>
          </pattern>
        </defs>
        <rect width="600" height="260" fill="url(#grid)"/>
        <g v-if="id === 'waves'">
          <g :transform="'translate(' + (phase * wavelength) + ' 0)'">
            <polygon :points="fillPoints" fill="url(#water)"/>
            <polyline :points="wave" fill="none" stroke="#006176" stroke-width="3"/>
          </g>
          <path d="M300 57V222" stroke="#933921" stroke-width="2" stroke-dasharray="6 5"/>
          <circle cx="300" :cy="124 - 36 * Math.cos(2 * Math.PI * phase)" r="10" fill="#d94926" stroke="white" stroke-width="3"/>
          <text x="300" y="42">{{ t('观测点', 'Station') }}</text>
          <path d="M405 204h125l-12-9m12 9-12 9" stroke="white" fill="none" stroke-width="3"/>
          <text x="300" y="213" fill="white">{{ t('波长', 'Wavelength') }} ≈ {{ length.toFixed(1) }} m</text>
        </g>
        <g v-else-if="id === 'tides'">
          <circle cx="92" cy="53" r="25" fill="#fff8d2"/>
          <path d="M0 260 480 68H600V260Z" fill="#d6b671"/>
          <path d="M500 68l6-45h20l6 45Z" fill="white"/>
          <path d="M503 43h26l1 10h-28zM502 24V13l14-9 14 9v11Z" fill="#ba492a"/>
          <path :d="'M0 260V' + waterY + 'H' + (260-waterY)*2.5 + 'Z'" fill="url(#water)"/>
          <path d="M0 150H275" stroke="#16445a" stroke-dasharray="6 5" stroke-width="2"/>
          <circle :cx="(260-waterY)*2.5" :cy="waterY" r="8" fill="#d94926" stroke="white" stroke-width="3"/>
          <text x="311" y="48">{{ t('相对平均海面', 'Relative level') }} {{ level.toFixed(2) }} m</text>
          <text x="492" y="226">{{ t('沙滩', 'Beach') }}</text>
        </g>
        <g v-else>
          <rect width="600" height="260" fill="url(#water)"/>
          <g stroke="white" opacity=".6" stroke-width="2" fill="none" v-if="speed">
            <path v-for="n in 5" :key="n" :transform="'translate(' + (100*n-60) + ' 52)'" :d="'M0 0h' + speed*80 + 'l-9-7m9 7-9 7'"/>
          </g>
          <path d="M50 180H550" stroke="white" stroke-dasharray="5 4"/>
          <g v-for="km in [0,5,10,15,20,25]" :key="km" :transform="'translate(' + (50+20*km) + ' 180)'">
            <path d="M0 -6V6" stroke="white" stroke-width="2"/>
            <text y="40" fill="white">{{ km }}</text>
          </g>
          <text x="550" y="248" fill="white">km</text>
          <path :d="'M50 157h' + distance * 20" stroke="#f9d88e" stroke-width="4"/>
          <g :transform="'translate(' + (50+20*distance) + ' 157)'">
            <path d="M0 -12V-73" stroke="white" stroke-width="4"/>
            <path d="M2-73l32 10-32 12Z" fill="#ffb455"/>
            <path d="M-20-24H20L10 0H-10Z" fill="#f2572e" stroke="white" stroke-width="3"/>
          </g>
          <text x="300" y="33" fill="white">{{ t('向东漂移', 'Eastward drift') }} {{ distance.toFixed(2) }} km</text>
        </g>
      </svg>
      <div v-if="id === 'waves'" class="row">
        <label>{{ t('周期', 'Period') }} <output>{{ period }} s</output>
          <input type="range" min="3" max="9" step=".5" v-model.number="period" :aria-label="t('周期', 'Period')" :aria-valuetext="period + ' s'">
        </label>
        <button class="play" @click="toggle">{{ playing ? t('暂停', 'Pause') : t('播放', 'Play') }}</button>
      </div>
      <label v-else-if="id === 'tides'">{{ t('高潮后经过', 'Time since high tide') }} <output>{{ time }}</output>
        <input type="range" min="0" max="745" step="1" v-model.number="minutes" :aria-label="t('高潮后经过', 'Time since high tide')" :aria-valuetext="time">
      </label>
      <label v-else>{{ t('流速', 'Current speed') }} <output>{{ speed.toFixed(2) }} m/s</output>
        <input type="range" min="0" max="1" step=".05" v-model.number="speed" :aria-label="t('流速', 'Current speed')" :aria-valuetext="speed + ' m/s'">
      </label>
    </div>
  </div>
</template>

<style scoped>
.lab { display: grid; grid-template-columns: 2fr 3fr; gap: 6%; align-items: center; }
.row { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
button { border: 0; cursor: pointer; height: 44px; }
.play { padding: 0 21px; color: var(--paper); background: var(--sea); font-weight: 600; }
h2 { font-size: clamp(25px, 4vw, 34px); margin: 8px 0 16px; }
p { color: var(--ink-2); }
svg { background: #d5ecec; border-radius: 6px; margin-bottom: 22px; width: 100%; }
text { text-anchor: middle; font-size: 23px; font-weight: 500; }
label { display: block; flex: 1; font-weight: 600; }
output { float: right; color: var(--sea); }
input { display: block; width: 100%; accent-color: var(--sea); margin: 0; height: 36px; cursor: pointer; }
.note { font-size: 14px; margin-top: 20px; border-left: 2px solid var(--sea); padding-left: 14px; }
@media (max-width: 800px) {
  .lab { grid-template-columns: 1fr; gap: 24px; }
}
</style>
