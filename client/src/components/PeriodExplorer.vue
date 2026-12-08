<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { planets } from '@/data/solar-history';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.history.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);

const width = 520;
const height = 300;
const pad = { left: 52, right: 18, top: 16, bottom: 40 };
const domain = { x: [Math.log10(0.25), Math.log10(12)], y: [-1, Math.log10(40)] };

const xOf = (a) => pad.left + (Math.log10(a) - domain.x[0]) / (domain.x[1] - domain.x[0]) * (width - pad.left - pad.right);
const yOf = (T) => pad.top + (1 - (Math.log10(T) - domain.y[0]) / (domain.y[1] - domain.y[0])) * (height - pad.top - pad.bottom);

const lawPath = computed(() => {
  const points = [];
  for (let i = 0; i <= 60; i++) {
    const a = 0.25 * (12 / 0.25) ** (i / 60);
    points.push(`${xOf(a).toFixed(1)},${yOf(a ** 1.5).toFixed(1)}`);
  }
  return `M${points.join(' L')}`;
});

const aTicks = [0.5, 1, 2, 5, 10];
const tTicks = [0.1, 1, 10, 100];
const planetPoints = planets.map((planet) => ({ ...planet, x: xOf(planet.a), y: yOf(planet.T) }));

const slider = ref(2);
const selected = ref(null);
const lawT = computed(() => slider.value ** 1.5);
const sliderMarker = computed(() => ({ x: xOf(slider.value), y: yOf(lawT.value) }));
const selectedPlanet = computed(() => planets.find((planet) => planet.id === selected.value) ?? null);
const ratio = (planet) => (planet.T ** 2 / planet.a ** 3).toFixed(2);
const fixed = (value, digits) => value.toFixed(digits);
</script>

<template>
  <figure class="period-explorer">
    <svg
      :viewBox="`0 0 ${width} ${height}`"
      role="img"
      :aria-label="t('periods.law')"
    >
      <g class="grid" aria-hidden="true">
        <line v-for="a in aTicks" :key="`ga${a}`" :x1="xOf(a)" :x2="xOf(a)" :y1="pad.top" :y2="height - pad.bottom" />
        <line v-for="T in tTicks" :key="`gt${T}`" :x1="pad.left" :x2="width - pad.right" :y1="yOf(T)" :y2="yOf(T)" />
      </g>
      <g class="ticks" aria-hidden="true">
        <text v-for="a in aTicks" :key="`ta${a}`" :x="xOf(a)" :y="height - pad.bottom + 18" text-anchor="middle">{{ a }}</text>
        <text v-for="T in tTicks" :key="`tt${T}`" :x="pad.left - 8" :y="yOf(T) + 4" text-anchor="end">{{ T }}</text>
      </g>
      <text class="axis-title" :x="(width + pad.left) / 2" :y="height - 6" text-anchor="middle">{{ t('periods.axisA') }}</text>
      <text class="axis-title" :x="14" :y="(height + pad.top) / 2" text-anchor="middle" :transform="`rotate(-90 14 ${(height + pad.top) / 2})`">{{ t('periods.periodT') }}</text>
      <path class="law-line" :d="lawPath" />
      <g
        v-for="planet in planetPoints"
        :key="planet.id"
        :class="['planet', { active: selected === planet.id }]"
      >
        <circle :cx="planet.x" :cy="planet.y" :r="selected === planet.id ? 6 : 4.5" />
        <text :x="planet.x + 8" :y="planet.y - 6">{{ local(planet.name) }}</text>
      </g>
      <g class="marker" aria-hidden="true">
        <line :x1="sliderMarker.x" :x2="sliderMarker.x" :y1="pad.top" :y2="height - pad.bottom" />
        <circle :cx="sliderMarker.x" :cy="sliderMarker.y" r="4" />
      </g>
    </svg>

    <div class="period-controls">
      <label class="period-slider">
        <span>{{ t('periods.slider') }} a = <b>{{ fixed(slider, 2) }}</b> AU · T = <b>{{ fixed(lawT, 2) }}</b> {{ t('periods.unitYear') }}</span>
        <input v-model.number="slider" type="range" min="0.3" max="10" step="0.01" />
      </label>
      <p class="period-line">
        {{ t('periods.law') }} · {{ t('periods.ratio') }} = <b>{{ fixed(lawT ** 2 / slider ** 3, 2) }}</b>
      </p>
      <div class="planet-picks" role="group" :aria-label="t('periods.planet')">
        <button
          v-for="planet in planets"
          :key="planet.id"
          type="button"
          class="planet-pick"
          :aria-pressed="selected === planet.id"
          @click="selected = selected === planet.id ? null : planet.id"
        >
          {{ local(planet.name) }}
        </button>
      </div>
      <p v-if="selectedPlanet" class="planet-readout">
        {{ local(selectedPlanet.name) }} · {{ t('periods.measured') }} · a = {{ selectedPlanet.a }} · T = {{ selectedPlanet.T }} · {{ t('periods.ratio') }} = <b>{{ ratio(selectedPlanet) }}</b>
      </p>
      <p v-else class="planet-hint">{{ t('periods.hint') }}</p>
    </div>
  </figure>
</template>

<style scoped>
.period-explorer {
  margin: 0;
  border: 1px solid var(--rule);
  background: var(--paper-2);
}
svg {
  display: block;
  width: 100%;
  height: auto;
  background: radial-gradient(ellipse at center, #142337, #070d16 85%);
}
.grid line {
  stroke: #566b87;
  stroke-opacity: .28;
  stroke-dasharray: 2 4;
}
.ticks text,
.axis-title {
  fill: #b4c5d9;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.axis-title {
  font-size: 13px;
}
.law-line {
  fill: none;
  stroke: var(--history-accent);
  stroke-width: 2;
}
.planet circle {
  fill: #83bcff;
  stroke: #0b1422;
  stroke-width: 1.2;
}
.planet.active circle {
  fill: #ffc77e;
}
.planet text {
  fill: #e0e5ed;
  font-size: 12px;
}
.marker line {
  stroke: #cbadf1;
  stroke-opacity: .55;
  stroke-dasharray: 3 3;
}
.marker circle {
  fill: #cbadf1;
}
.period-controls {
  display: grid;
  gap: 10px;
  padding: clamp(12px, 2vw, 18px);
  color: var(--ink-2);
  font-size: 14px;
}
.period-slider {
  display: grid;
  gap: 4px;
}
.period-slider b,
.period-line b,
.planet-readout b {
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.period-slider input {
  width: 100%;
  min-height: var(--tap-size);
  margin: 0;
  accent-color: var(--history-accent);
}
.period-line,
.planet-readout,
.planet-hint {
  margin: 0;
}
.planet-picks {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.planet-pick {
  min-height: var(--tap-size);
  padding: 0 10px;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius);
  background: transparent;
  color: var(--ink);
  font: inherit;
  cursor: pointer;
}
.planet-pick[aria-pressed='true'] {
  border-color: var(--history-accent);
  background: color-mix(in srgb, var(--history-accent) 18%, transparent);
}
</style>
