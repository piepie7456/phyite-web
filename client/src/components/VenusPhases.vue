<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const angle = ref(100);
const guide = ref(false);
const earth = 30;
const sun = 180;
const centerY = 125;

// Keep the Earth–Sun line horizontal. The traditional epicycle is drawn
// inside the circle with ES as diameter, so angle EVS always exceeds 90°.
function prediction(aroundSun) {
  const center = aroundSun ? sun : (earth + sun) / 2;
  const radius = (center - earth) * 0.72;
  const a = angle.value * Math.PI / 180;
  const x = center - radius * Math.cos(a);
  const y = -radius * Math.sin(a);
  const toEarth = earth - x;
  const toSun = sun - x;
  const cosPhase = (toEarth * toSun + y * y) / (Math.hypot(toEarth, y) * Math.hypot(toSun, y));
  const fraction = (1 + cosPhase) / 2;
  // Project the terminator as half an ellipse. Mirror after conjunction.
  const disk = 'M0 -42 A42 42 0 0 1 0 42 ' +
    (Math.abs(cosPhase) < 1e-6 ? 'L0 -42' : 'A' + Math.abs(42 * cosPhase) + ' 42 0 0 ' + Number(cosPhase > 0) + ' 0 -42');
  const percent = Math.round(100 * fraction);
  const phase = fraction < 1e-8 ? tr('新相', 'New')
    : fraction < 0.495 ? tr('眉月', 'Crescent')
    : fraction <= 0.505 ? tr('半相', 'Half')
    : fraction < 0.98 ? tr('凸相', 'Gibbous')
    : fraction < 1 - 1e-8 ? tr('近满相', 'Nearly full') : tr('满相', 'Full');
  return {
    center, radius, x, y: y + centerY, disk, phase,
    rotation: Math.atan2(-y, toSun) * 180 / Math.PI,
    phaseAngle: Math.round(Math.acos(Math.max(-1, Math.min(1, cosPhase))) * 180 / Math.PI),
    percent: percent === 0 && fraction > 1e-8 ? '<1' : percent === 100 && fraction < 1 - 1e-8 ? '>99' : percent,
    title: aroundSun ? tr('金星绕日 · 哥白尼与第谷', 'Venus orbits the Sun · Copernicus and Tycho')
      : tr('金星走本轮 · 传统托勒密体系', 'Venus on an epicycle · Traditional Ptolemy'),
  };
}
const models = computed(() => [prediction(false), prediction(true)]);
const stops = computed(() => [
  [25, tr('眉月', 'Crescent')], [44, tr('半相', 'Half')], [100, tr('凸相', 'Gibbous')], [160, tr('近满相', 'Nearly full')],
]);
</script>

<template>
  <div class="experiment">
    <div class="legend">
      <span style="color:#8ccbff">● {{ tr('地球', 'Earth') }}</span>
      <span style="color:#ffcc74">● {{ tr('太阳', 'Sun') }}</span>
      <span>◐ {{ tr('金星', 'Venus') }}</span>
      <span>{{ tr('╌ 地球视线', '╌ Line of sight') }}</span>
      <label class="guide">
        <input v-model="guide" type="checkbox" />
        {{ tr('显示半相辅助圆和夹角', 'Show half-phase circle and angle') }}
      </label>
    </div>
    <div class="pairs">
      <figure v-for="m in models" :key="m.center">
        <figcaption>{{ m.title }}</figcaption>
        <svg viewBox="0 0 440 250" role="img" :aria-label="m.title + ' · ' + m.phase + ' ' + m.percent + '%'">
          <circle v-if="guide" :cx="(earth + sun) / 2" :cy="centerY" :r="(sun - earth) / 2"
            stroke="#7adebb" fill="#7adebb0a" stroke-dasharray="4 5" stroke-width="1.5" />
          <circle :cx="m.center" :cy="centerY" :r="m.radius" fill="none" stroke="#7897b4" />
          <text v-if="guide" x="370" y="233" fill="#7adebb" text-anchor="middle" font-size="16">
            {{ tr('夹角', 'Phase angle') }} {{ m.phaseAngle }}°
          </text>
          <path d="M30 125H180" stroke="#526378" />
          <circle v-if="m.center !== sun" :cx="m.center" :cy="centerY" r="3" fill="#95b6d3" />
          <path :d="'M30 125L' + m.x + ' ' + m.y" stroke="#99d7ff" stroke-dasharray="4 4" stroke-width="1.6"/>
          <line :x1="sun" :y1="centerY" :x2="m.x" :y2="m.y" stroke="#ffcc74" stroke-width="1.6"/>
          <circle :cx="earth" :cy="centerY" r="8" fill="#8ccbff"/>
          <circle :cx="sun" :cy="centerY" r="13" fill="#ffcc74" class="sun"/>
          <g :transform="'translate(' + m.x + ' ' + m.y + ') rotate(' + m.rotation + ')'">
            <circle r="8" fill="#28364a" stroke="#fff5ce"/>
            <path d="M0 -8 A8 8 0 0 1 0 8Z" fill="#fff5ce"/>
          </g>
          <g transform="translate(370 125)" text-anchor="middle" fill="#c9d6e3" font-size="17">
            <text y="-65">{{ tr('地球所见', 'Earth view') }}</text>
            <circle r="42" fill="#172233" stroke="#526378"/>
            <path :d="m.disk" fill="#fff1ce" :transform="angle > 180 ? 'scale(-1 1)' : ''"/>
            <text y="78" fill="#fff1ce">{{ m.phase }} · {{ m.percent }}%</text>
          </g>
        </svg>
      </figure>
    </div>
    <label>
      {{ tr('金星转角', 'Angle') }}
      <input v-model.number="angle" type="range" min="0" max="360" :aria-valuetext="angle + '°'"/>
      <output>{{ angle }}°</output>
    </label>
    <div class="stops">
      {{ tr('绕日模型预设', 'Sun-orbit presets') }}
      <button v-for="[a, name] in stops" :key="a" type="button" :aria-pressed="angle === a" @click="angle = a">{{ name }}</button>
    </div>
    <p>{{ tr(
      '从最近点起算。百分比表示圆面亮区占比。等大显示，忽略遮挡和眩光，距离仅作示意。',
      'Angles start at closest approach. Percentages show the lit fraction. Disks are scaled equally. Glare and occultation are omitted.',
    ) }}</p>
  </div>
</template>

<style scoped>
.experiment { margin: 28px 0; }
.legend, .stops, label { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 18px; font-size: 15px; }
.legend { margin-bottom: 16px; }
.pairs { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 24px; }
figure { margin: 0; border-top: 1px solid var(--rule); background: radial-gradient(ellipse at center,#102038,transparent 72%); }
figcaption { margin-top: 14px; text-align: center; color: var(--brass); font-size: 17px; }
svg { display: block; width: 100%; max-height: 305px; }
.sun { filter: drop-shadow(0 0 7px #ffb855aa); }
label, .stops { max-width: 760px; margin-inline: auto; justify-content: center; }
.guide { margin: 0 0 0 auto; min-height: 40px; gap: 6px; color: #7adebb; cursor: pointer; }
.guide input { accent-color: #7adebb; }
input[type=range] { flex: 1; min-width: 60px; height: 44px; cursor: pointer; accent-color: var(--brass); }
output { width: 4ch; text-align: right; font-variant-numeric: tabular-nums; }
button { background: transparent; cursor: pointer; min-height: 44px; padding: 0 4px; border: 0; color: #d0dfef; }
button:hover, button[aria-pressed=true] { color: var(--brass); text-decoration: underline; text-underline-offset: 6px; }
p { margin: 14px auto 0; max-width: 55em; color: var(--muted); font-size: 14px; line-height: 1.7; }
@media(max-width: 780px) {
  .guide { margin: 0; }
  .pairs { grid-template-columns: 1fr; gap: 6px; }
  figcaption { font-size: 15px; margin-top: 8px; }
  .legend, .stops { font-size: 13px; gap: 0 10px; }
}
</style>
