<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from '@/stores/i18n';
import { drawAchievements } from '@/utils/space-achievements-diagrams';

const props = defineProps({
  scene: { type: String, required: true },
  label: { type: Object, required: true },
  description: { type: Object, required: true },
});

const SPEEDS = [.5, 1, 2];
const DURATION = { altitude: 30, speed: 14 };
const DEFAULT = { altitude: .25, speed: 1 };
const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.ach.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);
const altitudeReadout = computed(() => {
  const h = Math.pow(10, value.value * Math.log10(4e8));
  return h < 1000
    ? `${Math.round(h)} ${i18n.isEn ? 'm' : '米'}`
    : `${Math.round(h / 1000).toLocaleString('en-US')} ${i18n.isEn ? 'km' : '公里'}`;
});
const canvas = ref(null);
const playing = ref(false);
const rate = ref(1);
const value = ref(DEFAULT[props.scene]);
let context;
let visible = false;
let frameId = 0;
let lastFrame = null;
let elapsed = 0;
let intersection;
let resizeObserver;
let size = { w: 640, h: 400, dpr: 1 };

function render() {
  if (!context) return;
  drawAchievements(context, props.scene, elapsed, value.value, { w: size.w, h: size.h, dpr: size.dpr, isEn: i18n.isEn });
}

function resize() {
  const element = canvas.value;
  const { width, height } = element.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  size = { w: Math.max(1, width), h: Math.max(1, height), dpr };
  element.width = Math.max(1, Math.round(width * dpr));
  element.height = Math.max(1, Math.round(height * dpr));
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  render();
}

function animate(now) {
  const dt = lastFrame === null ? 0 : Math.min((now - lastFrame) / 1000, .1);
  lastFrame = now;
  elapsed += dt * rate.value;
  value.value = Math.min(1, value.value + dt * rate.value / DURATION[props.scene]);
  if (value.value >= 1) {
    value.value = 0;
  }
  render();
  frameId = requestAnimationFrame(animate);
}

function syncPlayback() {
  if (playing.value && visible && !document.hidden) {
    if (!frameId) frameId = requestAnimationFrame(animate);
  } else {
    cancelAnimationFrame(frameId);
    frameId = 0;
    lastFrame = null;
  }
}

function setValue(event) {
  playing.value = false;
  value.value = Number(event.target.value);
}

watch(playing, syncPlayback);
watch(value, render);
watch(() => i18n.isEn, render);

onMounted(() => {
  context = canvas.value.getContext('2d');
  if (!context) return;
  resize();
  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas.value);
  if ('IntersectionObserver' in window) {
    intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    intersection.observe(canvas.value);
  } else {
    visible = true;
  }
  document.addEventListener('visibilitychange', syncPlayback);
  playing.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frameId);
  intersection?.disconnect();
  resizeObserver?.disconnect();
  document.removeEventListener('visibilitychange', syncPlayback);
});
</script>

<template>
  <figure class="ach-diagram" :data-scene="scene">
    <div class="screen">
      <canvas ref="canvas" role="img" :aria-label="local(description)">{{ local(description) }}</canvas>
    </div>
    <figcaption>
      <div class="bar">
        <button type="button" class="play" :aria-label="t(playing ? 'pause' : 'play')" @click="playing = !playing">
          <span aria-hidden="true">{{ playing ? 'Ⅱ' : '▶' }}</span> {{ t(playing ? 'pause' : 'play') }}
        </button>
        <div class="speed" role="group" :aria-label="t('speed')">
          <button v-for="option in SPEEDS" :key="option" type="button" class="opt" :aria-pressed="rate === option" @click="rate = option">{{ option }}×</button>
        </div>
      </div>
      <label v-if="scene === 'altitude'" class="slider">
        <span>{{ t('scrubLabel') }} <b>{{ altitudeReadout }}</b></span>
        <input type="range" min="0" max="1" step="0.001" :value="value" @input="setValue" />
      </label>
      <p class="note">{{ local(label) }}</p>
    </figcaption>
  </figure>
</template>

<style scoped>
.ach-diagram {
  min-width: 0;
  margin: 0;
}
.screen {
  aspect-ratio: 8 / 5;
  border-radius: 8px;
  overflow: hidden;
  background: #03060d;
  box-shadow: 0 30px 60px -36px rgba(0, 0, 0, .9), inset 0 0 0 1px rgba(143, 180, 234, .08);
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
figcaption {
  display: grid;
  gap: 8px;
  margin-block-start: 12px;
  color: var(--ink-3);
  font-size: 12px;
  line-height: 1.6;
}
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.play,
.opt {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 12px;
  border: 1px solid var(--rule-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--ink-2);
  font: inherit;
  cursor: pointer;
}
.play span {
  color: var(--history-accent);
}
.speed {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--rule);
  border-radius: 999px;
}
.opt {
  min-width: 40px;
  justify-content: center;
  border-color: transparent;
}
.opt[aria-pressed='true'] {
  background: color-mix(in srgb, #7ee2c5 22%, transparent);
  color: var(--ink);
}
.slider label,
.slider {
  display: grid;
  gap: 4px;
  color: var(--ink-2);
}
.slider input {
  width: 100%;
  min-height: 34px;
  margin: 0;
  accent-color: #7ee2c5;
}
.slider b {
  margin-inline-start: 4px;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.note {
  margin: 0;
  color: var(--ink-3);
}
</style>
