<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const canvas = ref(null);
const status = ref('idle');
const ready = computed(() => status.value === 'ready');
let exhibit, drag;

async function loadModel() {
  if (status.value === 'loading' || exhibit) return;
  status.value = 'loading';
  try {
    const { createExhibit } = await import('@/utils/c919');
    if (!canvas.value) return;
    exhibit = await createExhibit(canvas.value);
    if (!canvas.value) exhibit.dispose();
    else {
      status.value = 'ready';
      await nextTick();
      canvas.value?.focus({ preventScroll: true });
    }
  } catch (error) {
    status.value = 'failed';
    console.warn('C919 3D', error);
  }
}
onBeforeUnmount(() => exhibit?.dispose());

async function restore() {
  await nextTick();
  if (!canvas.value || !exhibit) return;
  exhibit.reset();
  status.value = 'ready';
}

function start(event) {
  if (!event.isPrimary || event.button !== 0) return;
  canvas.value.setPointerCapture(event.pointerId);
  drag = event;
}
function move(event) {
  if (event.pointerId !== drag?.pointerId) return;
  exhibit.turn(event.clientX - drag.clientX, event.clientY - drag.clientY);
  drag = event;
}
function keydown(event) {
  const step = canvas.value.clientWidth / 22;
  const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, 32], ArrowDown: [0, -32] };
  if (!delta[event.key]) return;
  event.preventDefault();
  exhibit.turn(...delta[event.key]);
}
</script>

<template>
  <figure>
    <div class="stage">
      <svg class="beam" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="cone" x2="0" y2="1">
            <stop stop-color="#fff" stop-opacity="0"/>
            <stop offset=".13" stop-color="#fff" stop-opacity=".83"/>
            <stop offset=".64" stop-color="#dbe2f3" stop-opacity=".29"/>
            <stop offset="1" stop-color="#dbe2f3" stop-opacity="0"/>
          </linearGradient>
          <filter id="soft" x="-50%" width="200%"><feGaussianBlur stdDeviation="18 10"/></filter>
        </defs>
        <g filter="url(#soft)" fill="url(#cone)" transform="translate(0 17)">
          <path d="M480 0 H520 L826 412 H174Z"/>
          <path d="M489 0 H511 L679 400 H321Z" opacity=".45"/>
        </g>
      </svg>
      <img v-if="!ready" src="/models/c919.webp" alt="COMAC C919" decoding="async" @click="loadModel">
      <canvas ref="canvas" :class="{ ready }" :tabindex="ready ? 0 : -1"
        :aria-label="i18n.isEn ? 'C919 in 3D. Drag or use arrow keys to rotate.' : 'C919 三维模型，拖动或使用方向键旋转。'"
        @pointerdown="start" @pointermove="move" @lostpointercapture="drag = null" @keydown="keydown"
        @webglcontextlost="status = 'loading'" @webglcontextrestored="restore" />
    </div>
    <figcaption>
      <span>COMAC <b>C919</b></span>
      <template v-if="ready">
        <span class="hint">{{ i18n.isEn ? 'Drag to rotate' : '拖动旋转' }}</span>
        <button @click="exhibit.top()">{{ i18n.isEn ? 'Top view' : '俯视' }}</button>
        <button @click="exhibit.reset()">↺ {{ i18n.isEn ? 'Reset view' : '重置视角' }}</button>
      </template>
      <button v-else type="button" :disabled="status === 'loading'" @click="loadModel">
        {{ status === 'loading' ? (i18n.isEn ? 'Loading…' : '加载中…') :
           status === 'failed' ? (i18n.isEn ? 'Retry 3D' : '重试三维模型') : (i18n.isEn ? 'View in 3D' : '查看三维模型') }}
      </button>
    </figcaption>
  </figure>
</template>

<style scoped>
figure { margin: 0; }
.stage { position: relative; aspect-ratio: 2; }
canvas, img, .beam { position: absolute; inset: 0; width: 100%; height: 100%; }
.beam { pointer-events: none; opacity: var(--beam, 1); mask-image: linear-gradient(transparent, black 6%); }
img { cursor: pointer; }
canvas { visibility: hidden; }
canvas.ready { visibility: visible; cursor: grab; touch-action: pan-y; }
canvas:active { cursor: grabbing; }
figcaption { display: flex; align-items: center; gap: 18px; font-size: 14px; color: #c3cedb; }
figcaption span:first-child { margin-right: auto; font: italic 800 clamp(16px, 1.7vw, 24px) var(--font-sans); color: white; }
b { color: #ff654f; }
button { padding: 9px 14px; border: 1px solid var(--rule-strong); cursor: pointer; background: none; }
button:hover { color: white; border-color: currentColor; }
@media (max-width: 540px) {
  figcaption { gap: 10px; font-size: 12px; }
  .hint { display: none; }
  button { padding-inline: 8px; }
  .stage { margin-inline: calc(-1 * var(--gutter)); }
}
</style>
