<script setup>
import { computed, ref, watch } from 'vue';
import { useDiagramCanvas } from '@/composables/useDiagramCanvas';
import { useI18n } from '@/stores/i18n';
import { drawApollo } from '@/utils/apollo-diagrams';

const props = defineProps({
  scene: { type: String, required: true },
  label: { type: Object, required: true },
  description: { type: Object, required: true },
});

const SPEEDS = [.5, 1, 2];
const DURATION = { saturn: 40, moonmap: 60, descent: 30, reentry: 24 };
const DEFAULT = { saturn: .42, moonmap: .45, descent: .8, reentry: .02, jump: 2.4 };

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.apollo.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);
const value = ref(DEFAULT[props.scene]);
const isJump = computed(() => props.scene === 'jump');
const readout = computed(() => (isJump.value ? `${value.value.toFixed(1)} m/s` : `${Math.round(value.value * 100)}%`));
const { canvas, playing, rate, render } = useDiagramCanvas({
  advance(_elapsed, dt) {
    if (!isJump.value) value.value = (value.value + dt / DURATION[props.scene]) % 1;
  },
  draw(context, elapsed, size) {
    drawApollo(context, props.scene, elapsed, value.value, { ...size, isEn: i18n.isEn });
  },
});

function setValue(event) {
  playing.value = false;
  value.value = Number(event.target.value);
  render();
}

watch(() => i18n.isEn, render);
</script>

<template>
  <figure class="apollo-diagram" :data-scene="scene">
    <div class="diagram-screen">
      <canvas ref="canvas" role="img" :aria-label="local(description)">
        {{ local(description) }}
      </canvas>
    </div>
    <figcaption>
      <div class="control-bar">
        <button type="button" class="diagram-play" :aria-label="t(playing ? 'pause' : 'play')" @click="playing = !playing">
          <span aria-hidden="true">{{ playing ? 'Ⅱ' : '▶' }}</span>
          {{ t(playing ? 'pause' : 'play') }}
        </button>
        <div class="speed" role="group" :aria-label="t('speed')">
          <button
            v-for="option in SPEEDS"
            :key="option"
            type="button"
            class="speed-option"
            :aria-pressed="rate === option"
            @click="rate = option"
          >{{ option }}×</button>
        </div>
      </div>
      <div class="scene-control">
        <label>
          <span>{{ isJump ? t('hopLabel') : t('scrubLabel') }} <b>{{ readout }}</b></span>
          <input
            type="range"
            :min="isJump ? 1.5 : 0"
            :max="isJump ? 3 : 1"
            :step="isJump ? 0.1 : 0.001"
            :value="value"
            @input="setValue"
          />
        </label>
      </div>
      <p class="schematic">{{ local(label) }}</p>
    </figcaption>
  </figure>
</template>

<style scoped>
.apollo-diagram {
  min-width: 0;
  margin: 0;
}
.diagram-screen {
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
.control-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.diagram-play,
.speed-option {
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
.diagram-play span {
  color: var(--history-accent);
}
.speed {
  display: inline-flex;
  padding: 2px;
  border: 1px solid var(--rule);
  border-radius: 999px;
}
.speed-option {
  min-width: 40px;
  justify-content: center;
  border-color: transparent;
  padding: 0 10px;
}
.speed-option[aria-pressed='true'] {
  background: color-mix(in srgb, #fc3d21 22%, transparent);
  color: var(--ink);
}
.scene-control label {
  display: grid;
  gap: 4px;
  color: var(--ink-2);
}
.scene-control input {
  width: 100%;
  min-height: 34px;
  margin: 0;
  accent-color: #fc3d21;
}
.scene-control b {
  margin-inline-start: 4px;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.schematic {
  margin: 0;
  color: var(--ink-3);
}

/* 触屏设备把播放/倍速按钮抬到 44px，便于拇指点按 */
@media (pointer: coarse), (max-width: 860px) {
  .diagram-play,
  .speed-option {
    min-height: 44px;
  }
  .speed-option {
    min-width: 44px;
  }
}
</style>
