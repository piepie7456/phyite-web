<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const ratio = ref(2);
const deltaV = r => 3 * Math.log(r);
const x = r => 40 + (r - 1) * 86;
const y = v => 190 - v * 38;
const curve = Array.from({ length: 101 }, (_, i) => {
  const r = 1 + 3 * i / 100;
  return [x(r), y(deltaV(r))];
}).join(' ');
const speed = computed(() => deltaV(ratio.value));
</script>

<template>
  <figure>
    <svg viewBox="0 0 330 242" aria-hidden="true">
      <text x="10" y="16">Δv (km/s)</text>
      <g v-for="tick in [0, 1, 2, 3, 4]" :key="tick">
        <line :x1="x(1)" :x2="x(4)" :y1="y(tick)" :y2="y(tick)" stroke="#35495f" />
        <text x="25" :y="y(tick) + 5" text-anchor="end">{{ tick }}</text>
      </g>
      <g v-for="n in 4" :key="n">
        <text :x="x(n)" y="212" text-anchor="middle">{{ n }}</text>
        <circle :cx="x(n)" :cy="y(deltaV(n))" r="3" fill="#83bcff" />
      </g>
      <text x="298" y="234" text-anchor="end">{{ i18n.isEn ? 'Mass ratio' : '质量比' }} m₀ / m₁</text>
      <polyline :points="curve" fill="none" stroke="#83bcff" stroke-width="2.6" />
      <path :d="'M40 ' + y(speed) + 'H' + x(ratio) + 'V190'" fill="none" stroke="#ff947b" stroke-dasharray="4 3" />
      <circle :cx="x(ratio)" :cy="y(speed)" r="6" fill="#ff947b" stroke="#071321" stroke-width="2"/>
    </svg>
    <label for="mass-ratio">{{ i18n.isEn ? 'Mass ratio' : '质量比' }} <b>{{ ratio.toFixed(1) }}</b></label>
    <input id="mass-ratio" v-model.number="ratio" type="range" min="1" max="4" step="0.1" />
    <output for="mass-ratio">Δv = 3 × ln {{ ratio.toFixed(1) }} <b>≈ {{ speed.toFixed(2) }} km/s</b></output>
    <figcaption>{{ i18n.isEn
      ? 'Set the effective exhaust velocity to 3 km/s. Slide from 1 to 2, then from 2 to 4. Each doubling adds about 2.08 km/s to the ideal velocity change.'
      : '设有效排气速度为 3 km/s。把质量比从 1 调到 2，再从 2 调到 4。每翻一倍，理想速度增量都增加约 2.08 km/s。' }}</figcaption>
  </figure>
</template>

<style scoped>
figure { margin: 0; padding: 16px 18px 20px; background: #071321; font-variant-numeric: tabular-nums; }
svg { width: 100%; max-height: 270px; margin-bottom: 10px; }
text { fill: var(--space-muted); font-size: 15px; }
label, output { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px; }
input { width: 100%; margin: 0; height: 34px; accent-color: var(--physics); cursor: pointer; }
b { color: #ff947b; }
figcaption { margin-top: 12px; color: var(--space-muted); font-size: 14px; line-height: 1.7; }
</style>
