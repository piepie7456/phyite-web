<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const height = ref(400);
const radius = computed(() => 6371 + height.value);
const speed = computed(() => Math.sqrt(398600 / radius.value));
const orbit = computed(() => 78 * radius.value / 6371);
</script>

<template>
  <div class="demo">
    <svg viewBox="0 0 340 290" aria-hidden="true">
      <defs>
        <radialGradient id="earth-orbit" cx=".32" cy=".24" r=".77">
          <stop stop-color="#63bdf4" /><stop offset=".62" stop-color="#21568e" /><stop offset="1" stop-color="#07172e" />
        </radialGradient>
      </defs>
      <g transform="translate(170 145)">
        <circle r="78" fill="url(#earth-orbit)" stroke="#94c9ff" />
        <g stroke="#b9dcff" opacity=".32" fill="none">
          <ellipse rx="78" ry="23"/><ellipse rx="42" ry="78"/><path d="M0 -78V78"/>
        </g>
        <circle :r="orbit" fill="none" stroke="#d5e9ff" stroke-dasharray="4 4" />
        <g :transform="'translate('+orbit+' 0)'">
          <path :d="'M0 0v-'+speed*10+'m-5 7l5 -7 5 7'" fill="none" stroke="#ff795f" stroke-width="2.5"/>
          <path d="M0 0h-52l7 -5m0 10-7 -5" stroke="#fff" fill="none" stroke-width="2"/>
          <circle r="5" fill="#ff795f"/>
        </g>
      </g>
    </svg>
    <label>{{ i18n.isEn ? 'Altitude' : '轨道高度' }} {{ height }} km
      <input v-model.number="height" type="range" min="0" max="4000" step="100" :aria-valuetext="height + ' km'">
    </label>
    <output>{{ i18n.isEn ? 'Circular speed' : '圆轨道速度' }} <b>{{ speed.toFixed(2) }} km/s</b></output>
    <small>{{ i18n.isEn ? 'Orange shows velocity, white shows gravity. Zero altitude is an ideal limit without air or terrain.' : '橙色箭头表示速度，白色箭头指向地心。高度为零时，假设没有大气和地形阻挡。' }}</small>
  </div>
</template>

<style scoped>
.demo { background: #071321; padding: 14px 22px 22px; font-variant-numeric: tabular-nums; }
svg { width: 100%; max-height: 236px; }
input { width: 100%; height: 32px; accent-color: var(--physics); cursor: pointer; }
output { display: flex; justify-content: space-between; }
b { color: #ff947b; }
small { display: block; margin-top: 10px; color: var(--space-muted); }
</style>
