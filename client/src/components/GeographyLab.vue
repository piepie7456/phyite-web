<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { contour, elevation, solarDay, summitX } from '@/utils/geography';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const terrain = ref(true);
const offset = ref(300);
const colors = ['#cedfc1', '#a9cfae', '#89bea0', '#69a88b', '#55947a', '#44816c', '#316d5e', '#235647'];
const contours = colors.map((fill, i) => ({ fill, d: contour(i * 100) }));
const crossY = computed(() => 140 - offset.value / 10);
const peak = computed(() => Math.round(elevation(summitX, offset.value / 10)));
const profile = computed(() => Array.from({ length: 211 }, (_, i) => {
  const x = 50 + i * 2;
  return [x, 406 - elevation(x, offset.value / 10) / 8].join(',');
}).join(' '));

const latitude = ref(40);
const season = ref(1);
const seasons = [
  { name: ['春分 / 秋分', 'Equinox'], delta: 0 },
  { name: ['夏至', 'June solstice'], delta: 23.44 },
  { name: ['冬至', 'December solstice'], delta: -23.44 },
];
const day = computed(() => solarDay(latitude.value, seasons[season.value].delta));
const daylightWidth = computed(() => day.value.hours * 18);
const solarCurve = computed(() => Array.from({ length: 145 }, (_, i) =>
  [44 + i * 3, 200 - day.value.altitude(i / 6) * 1.65].join(',')
).join(' '));
const hourText = computed(() => {
  const minutes = Math.round(day.value.hours * 60);
  return Math.floor(minutes / 60) + t(' 小时 ', ' h ') + minutes % 60 + t(' 分', ' min');
});
</script>

<template>
  <div class="lab">
    <div class="switch">
      <button :aria-pressed="terrain" @click="terrain = true">{{ t('等高线与剖面', 'Terrain profile') }}</button>
      <button :aria-pressed="!terrain" @click="terrain = false">{{ t('纬度与昼长', 'Daylight hours') }}</button>
    </div>
    <div v-if="terrain" class="experiment">
      <svg viewBox="0 0 520 456" role="img" :aria-label="t('等高线地形图及沿橙色线的东西向剖面', 'Contours and west–east profile along the orange line')">
        <path v-for="line in contours" :key="line.fill" :d="line.d" :fill="line.fill" stroke="#376551" stroke-width="1"/>
        <path d="M230 132l-6 11h12Z" fill="white"/>
        <text x="243" :y="offset >= 0 ? 159 : 132" fill="white">800 m</text>
        <path d="M495 291V275m-7 12 7-12 7 12" stroke="currentColor" fill="none" stroke-width="2"/>
        <text x="495" y="269" text-anchor="middle">N</text>
        <path d="M365 268v6h100v-6" fill="none" stroke="currentColor" stroke-width="2"/>
        <text x="415" y="292" text-anchor="middle">1 km</text>
        <g :transform="'translate(0 ' + crossY + ')'">
          <path d="M50 0H470" stroke="white" stroke-width="5" opacity=".8"/>
          <path d="M50 0H470" stroke="#bc5029" stroke-width="3"/>
          <circle v-for="x in [50,470]" :key="x" :cx="x" r="5" fill="#bc5029"/>
          <text x="25" y="5">A</text><text x="484" y="5">B</text>
        </g>
        <path d="M50 306H470M50 356H470" stroke="#a7b9a9" stroke-dasharray="4 4"/>
        <polygon :points="profile" fill="#9bc5a8" stroke="#245949" stroke-width="2"/>
        <path d="M50 300V406H470" stroke="currentColor" fill="none"/>
        <text x="40" y="311" text-anchor="end">800</text>
        <text x="40" y="361" text-anchor="end">400</text>
        <text x="40" y="411" text-anchor="end">0</text>
        <text x="50" y="433">A</text><text x="470" y="433" text-anchor="end">B</text>
        <text x="260" y="433" text-anchor="middle">{{ t('高程（米）', 'Elevation (m)') }}</text>
      </svg>
      <div class="guide">
        <h3>{{ t('哪一侧的山坡更陡？', 'Which slope is steeper?') }}</h3>
        <p>{{ t('把橙色的 A–B 线移过山顶。对比两侧等高线的间距，再看下方剖面，哪一侧在更短的距离内爬升了相同的高度？', 'Move the orange A–B line over the summit. Compare contour spacing with the profile below. Which side gains the same height over a shorter distance?') }}</p>
        <label for="offset">{{ t('剖面位置', 'Section position') }}
          <b>{{ offset === 0 ? t('穿过山顶', 'At summit') : (offset > 0 ? t('偏北 ', 'N ') : t('偏南 ', 'S ')) + Math.abs(offset) + ' m' }}</b>
        </label>
        <input id="offset" v-model.number="offset" type="range" min="-1100" max="1100" step="50"/>
        <div class="ends"><span>{{ t('南', 'South') }}</span><button @click="offset = 0">{{ t('对准山顶', 'Through summit') }}</button><span>{{ t('北', 'North') }}</span></div>
        <p class="result">{{ t('沿线最高点', 'Highest point on section') }} <strong>{{ peak }} m</strong></p>
        <details>
          <summary>{{ t('如何判断坡度？', 'How do I read slope?') }}</summary>
          <p>{{ t('西侧（A 端）更陡。相邻等高线相差 100 米，线越密，跨越同样高差所走的水平距离越短。图中山体为模拟地形，剖面纵向放大了 1.25 倍。', 'The west side (A) is steeper. Each contour marks another 100 m. Closer lines mean a shorter run for the same rise. This model hill uses 1.25× vertical exaggeration in the profile.') }}</p>
        </details>
      </div>
    </div>
    <div v-else class="experiment">
      <svg viewBox="0 0 520 456" role="img" :aria-label="t('一天中太阳高度角与昼夜变化', 'Solar altitude and daylight over 24 hours')">
        <rect x="44" y="40" width="432" height="160" fill="#f6e5bc"/>
        <rect x="44" y="200" width="432" height="160" fill="#214c48"/>
        <g v-for="n in [0,6,12,18,24]" :key="n">
          <path :d="'M' + (44 + 18 * n) + ' 40v320'" stroke="#93a499" stroke-dasharray="4 6"/>
          <text :x="44 + 18 * n" y="382" text-anchor="middle">{{ n }}</text>
        </g>
        <text x="44" y="28">{{ t('太阳高度角', 'Solar altitude') }}</text>
        <text v-for="deg in [-90,0,90]" :key="deg" x="38" :y="205 - deg * 1.65" text-anchor="end">{{ deg }}°</text>
        <path d="M44 200H476" stroke="#9aa698"/>
        <polyline :points="solarCurve" fill="none" stroke="#de783b" stroke-width="4"/>
        <circle cx="260" :cy="200 - day.altitude(12) * 1.65" r="10" fill="#ffb13e" stroke="#fff9dc" stroke-width="3"/>
        <rect x="44" y="396" width="432" height="10" fill="#214c48"/>
        <rect :x="260 - daylightWidth / 2" y="396" :width="daylightWidth" height="10" fill="#edac4b"/>
        <text x="260" y="437" text-anchor="middle">{{ t('地方太阳时（小时）', 'Local solar time (hours)') }}</text>
      </svg>
      <div class="guide">
        <h3>{{ t('太阳会整天不落吗？', 'Can the Sun stay up all day?') }}</h3>
        <p>{{ t('选择夏至，把纬度从赤道移到北纬 70°。观察橙线高于地平线（0°）的时段，再切换到冬至，看看同一地点发生了什么。', 'Choose the June solstice and move from the equator to 70° N. Watch when the orange curve rises above the horizon (0°). Switch to December at the same latitude.') }}</p>
        <div class="seasons">
          <button v-for="(item, i) in seasons" :key="item.delta" :aria-pressed="season === i" @click="season = i">{{ t(...item.name) }}</button>
        </div>
        <label for="latitude">{{ t('纬度', 'Latitude') }}
          <b>{{ Math.abs(latitude) }}°{{ latitude === 0 ? '' : latitude > 0 ? ' N' : ' S' }}</b>
        </label>
        <input id="latitude" v-model.number="latitude" type="range" min="-85" max="85"/>
        <div class="ends"><span>85° S</span><button @click="latitude = 0">{{ t('赤道', 'Equator') }}</button><span>85° N</span></div>
        <p class="result">{{ t('白昼', 'Daylight') }} <strong>{{ hourText }}</strong>
          <b v-if="day.hours === 24">{{ t('极昼', 'Polar day') }}</b>
          <b v-if="day.hours === 0">{{ t('极夜', 'Polar night') }}</b>
        </p>
        <details>
          <summary>{{ t('为什么南北半球相反？', 'Why are the hemispheres opposite?') }}</summary>
          <p>{{ t('地轴倾斜，六月北半球朝向太阳，纬度越高，太阳在地平线以上停留越久。十二月轮到南半球。图中以太阳中心为准，忽略大气折射和地形遮挡，实际昼长会略有不同。', 'Earth’s tilt turns the Northern Hemisphere toward the Sun in June. Farther north, the Sun spends longer above the horizon. In December the south takes its turn. The model uses the Sun’s center and ignores refraction and terrain.') }}</p>
        </details>
      </div>
    </div>
  </div>
</template>

<style scoped>
.lab {
  border: 1px solid #c9cbbb;
  border-radius: 10px;
  overflow: hidden;
  background: var(--card);
  color: var(--geo-ink);
}
.switch { display: grid; grid-template-columns: 1fr 1fr; }
button, summary { cursor: pointer; }
button {
  min-height: 44px;
  border: 0;
  background: transparent;
  padding: 6px 10px;
}
.switch button {
  background: var(--geo-panel);
  font-size: clamp(15px, 1.4vw, 19px);
  font-weight: 600;
  padding-block: 14px;
}
button:hover, summary:hover { text-decoration: underline; text-underline-offset: 4px; }
button[aria-pressed=true] { background: var(--geo-ink); color: #fffbee; }
button:focus-visible { outline-offset: -4px; }
.experiment { display: grid; grid-template-columns: 1.15fr 1fr; align-items: center; }
svg { width: 100%; padding: 4%; background: var(--geo-paper); align-self: stretch; height: 100%; }
text { font-size: 16px; font-variant-numeric: tabular-nums; }
text:not([fill]) { fill: currentColor; }
.guide { padding: clamp(24px, 3vw, 50px); }
h3 { font-size: clamp(24px, 2.3vw, 34px); line-height: 1.35; margin-bottom: 14px; }
p { color: var(--ink-2); line-height: 1.8; }
label, .ends, .result { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
label { margin-block: 20px 6px; }
input { width: 100%; height: 28px; accent-color: var(--geo-ink); cursor: pointer; margin: 0; display: block; }
.ends { font-size: 14px; }
.ends button { color: #924a27; font-weight: 600; }
.result {
  flex-wrap: wrap;
  padding: 14px 0;
  margin: 10px 0;
  border-block: 1px solid var(--rule);
  color: var(--geo-ink);
}
strong { font-size: 21px; font-variant-numeric: tabular-nums; }
summary { padding: 9px 0; }
.seasons { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 20px; }
.seasons button { flex: auto; font-size: 14px; border: 1px solid #aaa89e; border-radius: 5px; }
@media (max-width: 820px) {
  .experiment { grid-template-columns: 100%; }
  svg { height: auto; max-height: 440px; padding: 2%; }
  .guide { padding: 20px; }
}
@media (max-width: 480px) {
  .switch button { padding: 12px 5px; font-size: 14px; }
  text { font-size: 18px; }
  .seasons button { padding-inline: 5px; }
  .result { font-size: 14px; }
  strong { font-size: 18px; }
}
</style>
