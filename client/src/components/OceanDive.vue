<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { zoneAt } from '@/data/ocean';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const depth = ref(100);
const zone = computed(() => zoneAt(depth.value));
// 海面大气压 + 恒定密度海水柱的静水压，换算为标准大气压。
const pressure = computed(() => 1 + 1025 * 9.81 * depth.value / 101325);
</script>

<template>
  <div class="simulator">
    <div class="console">
      <h2>{{ t('下潜越深，水压有多大？', 'How does pressure change with depth?') }}</h2>
      <p>{{ t('每下潜约 10 米，潜水器外的压强就增加约 1 个标准大气压。拖动滑块，把潜水器送到不同深度。', 'Every 10 metres adds roughly one atmosphere of pressure outside the submersible. Drag the slider to explore different depths.') }}</p>
      <div class="readings" aria-live="polite">
        <div>{{ t('光照分层', 'Light zone') }}<strong>{{ t(...zone.name) }}</strong></div>
        <div>{{ t('舱外绝对压强', 'Outside pressure') }}<strong>{{ pressure.toFixed(1) }} atm</strong></div>
      </div>
      <label for="ocean-depth">{{ t('下潜深度', 'Depth') }} <output for="ocean-depth">{{ depth }} m</output>
        <input id="ocean-depth" type="range" min="0" max="3000" step="10" v-model.number="depth" :aria-label="t('下潜深度', 'Depth')" :aria-valuetext="depth + ' m'">
      </label>
      <small>{{ t('按海水密度 1,025 kg/m³ 估算。光照层的实际边界随水质而变。', 'Estimated with a seawater density of 1,025 kg/m³. Light zones vary with water clarity.') }}</small>
    </div>
    <div class="water" aria-hidden="true">
      <div class="track">
        <span v-for="d in [0, 200, 1000, 2000, 3000]" :key="d" :style="{top: d / 30 + '%'}">{{ d }} m</span>
        <svg viewBox="0 0 200 90" :style="{top: depth / 30 + '%'}">
          <defs>
            <linearGradient id="beam"><stop stop-color="#fffbd7" stop-opacity=".65"/><stop offset="1" stop-color="#fffbd7" stop-opacity="0"/></linearGradient>
          </defs>
          <path d="M107 52 200 10V90L107 61Z" fill="url(#beam)"/>
          <g stroke="#00243a" stroke-width="3" stroke-linejoin="round">
            <path d="M36 79H109M48 68V79M96 68V79M57 22V8h12M30 47H17M17 36V58" fill="none" stroke="#c4e3e6"/>
            <rect x="46" y="17" width="32" height="15" rx="5" fill="#dc6831"/>
            <rect x="26" y="26" width="91" height="44" rx="22" fill="#ffbc4e"/>
            <circle cx="94" cy="48" r="16" fill="#b3ecf1"/>
            <circle cx="94" cy="48" r="10" fill="#296283"/>
            <path d="M42 41h20m-20 7h20m-20 7h20"/>
          </g>
        </svg>
      </div>
    </div>
  </div>
</template>

<style scoped>
.simulator { display: grid; grid-template-columns: 1.15fr 1fr; background: var(--card); border: 1px solid var(--rule); border-radius: 8px; overflow: hidden; }
.console { padding: clamp(22px, 3vw, 46px); }
h2 { font-size: clamp(24px, 2.2vw, 32px); margin-bottom: 18px; }
p, small { color: var(--ink-2); }
.readings { display: flex; gap: 14%; margin: 28px 0; font-size: 14px; }
strong { display: block; color: var(--sea); font-size: clamp(21px, 2.1vw, 30px); font-weight: 600; font-variant-numeric: tabular-nums; }
output { float: right; font-weight: 600; }
input { height: 40px; margin: 0; width: 100%; accent-color: var(--sea); cursor: pointer; }
.water { background: linear-gradient(#1e8d9b,#014b72 24%,#031027 80%); padding: 46px 24px; }
.track { height: 100%; min-height: 320px; position: relative; }
span { position: absolute; display: flex; align-items: center; gap: 14px; width: 100%; font-size: 12px; color: #fff; transform: translateY(-50%); }
span::after { content: ''; flex: 1; border-top: 1px dashed #fff5; }
svg { position: absolute; width: min(62%,210px); left: 38%; transform: translateY(-50%); }
@media (max-width: 780px) {
  .simulator { grid-template-columns: 1fr; }
  .water { padding-block: 34px; }
  .track { min-height: 295px; }
  svg { max-width: 150px; }
}
</style>
