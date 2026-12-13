<script setup>
import { computed, ref, watch } from 'vue';
import { useDiagramCanvas } from '@/composables/useDiagramCanvas';
import { useI18n } from '@/stores/i18n';
import { diagramLabels, historyDiagrams } from '@/data/solar-history';
import { cannonOutcome, diagramColors, drawSolarDiagram } from '@/utils/solar-history-diagrams';

const props = defineProps({
  scene: { type: String, required: true },
  wide: { type: Boolean, default: false },
});

const SYNODIC = 1 / (1 - 1 / 1.88);
const RETRO_START = .46;
const RETRO_RATE = .05;
const SPEEDS = [.5, 1, 2];

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.history.${key}`);
const local = (text) => i18n.isEn ? text.en : text.zh;
const diagram = computed(() => historyDiagrams[props.scene]);
const control = computed(() => diagram.value.control ?? null);
const isGravity = computed(() => props.scene === 'gravity');
const isCannon = computed(() => props.scene === 'cannon');
const isRetro = computed(() => diagram.value.auto === 'retrograde');
const description = computed(() => diagram.value.trail ? `${local(diagram.value.description)} ${t('orbitLineDescription')}` : local(diagram.value.description));
const lineEntries = ['deferent', 'epicycle', 'sight', 'inner', 'outer'];
const value = ref(control.value?.value ?? (isRetro.value ? RETRO_START : 1));
const controlReadout = computed(() => {
  if (control.value?.key === 'scrub') {
    const days = Math.round((value.value - .5) * SYNODIC * 365);
    return `${t('fromOpposition')} ${days >= 0 ? '+' : ''}${days} ${t('days')}`;
  }
  return value.value.toFixed(control.value?.decimals ?? 2);
});
const cannonNote = computed(() => `${(7.9 * value.value).toFixed(1)} km/s · ${t(`cannon.${cannonOutcome(value.value)}`)}`);
const gravityRate = Math.PI * 2 / 6;
const { canvas, playing, rate, render, seek, setAutoplay } = useDiagramCanvas({
  autoplay: () => !isGravity.value,
  advance(elapsed) {
    if (isGravity.value) value.value = Number((1.5 - .5 * Math.cos(elapsed * gravityRate)).toFixed(2));
    else if (isRetro.value) value.value = (RETRO_START + elapsed * RETRO_RATE) % 1;
  },
  draw(context, elapsed, size) {
    drawSolarDiagram(context, props.scene, elapsed, value.value, { ...size, isEn: i18n.isEn });
  },
});

function setValue(event) {
  const next = Number(event.target.value);
  if (isGravity.value) {
    playing.value = false;
    seek(Math.acos(3 - 2 * next) / gravityRate);
  } else if (isRetro.value) {
    playing.value = false;
    seek(((next - RETRO_START + 1) % 1) / RETRO_RATE);
  } else if (isCannon.value) {
    seek(0);
  }
  value.value = next;
  render();
}

watch(() => props.scene, () => {
  value.value = control.value?.value ?? (isRetro.value ? RETRO_START : 1);
  seek(0);
  setAutoplay();
  render();
});
watch(() => i18n.isEn, render);
</script>

<template>
  <figure class="history-diagram" :class="{ wide }" :data-scene="scene">
    <div class="diagram-screen">
      <canvas ref="canvas" role="img" :aria-label="description">
        {{ description }}
      </canvas>
    </div>
    <figcaption>
      <div class="control-bar">
        <button type="button" class="diagram-play" :aria-label="t(playing ? 'pauseDiagram' : 'playDiagram')" @click="playing = !playing">
          <span aria-hidden="true">{{ playing ? 'Ⅱ' : '▶' }}</span>
          {{ t(playing ? 'pauseDiagram' : 'playDiagram') }}
        </button>
        <div v-if="!isGravity" class="speed" role="group" :aria-label="t('speed')">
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
      <ul class="diagram-legend" role="list">
        <li v-if="diagram.trail" class="line-key dashed" :style="{ '--legend-color': diagramColors[diagram.trail] }">{{ t('motionTrail') }}</li>
        <li v-for="key in diagram.legend" :key="key" :class="{ 'line-key': lineEntries.includes(key) }" :style="{ '--legend-color': diagramColors[key] }">
          {{ local(diagramLabels[key]) }}
        </li>
      </ul>
      <div v-if="isGravity" class="scene-control">
        <label>
          <span>{{ t('distance') }} <b>{{ value.toFixed(2) }} r₀</b> · {{ t('relativeForce') }} <b>{{ (1 / value ** 2).toFixed(2) }} F₀</b></span>
          <input type="range" min="1" max="2" step="0.01" :value="value" @input="setValue" />
        </label>
      </div>
      <div v-else-if="control" class="scene-control">
        <label>
          <span>{{ control.key === 'scrub' ? t('timeLabel') : local(control.label) }} <b>{{ controlReadout }}</b></span>
          <input type="range" :min="control.min" :max="control.max" :step="control.step" :value="value" @input="setValue" />
        </label>
        <p v-if="isCannon" class="scene-note">{{ cannonNote }}</p>
      </div>
    </figcaption>
  </figure>
</template>

<style scoped>
.history-diagram {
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
.history-diagram.wide .diagram-screen {
  aspect-ratio: 2 / 1;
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
  background: color-mix(in srgb, var(--history-accent) 22%, transparent);
  color: var(--ink);
}
.diagram-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.diagram-legend:empty {
  display: none;
}
.diagram-legend li::before {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-inline-end: 5px;
  border-radius: 50%;
  background: var(--legend-color);
  content: '';
}
.diagram-legend .line-key::before {
  width: 14px;
  height: 0;
  border-top: 2px solid var(--legend-color);
  border-radius: 0;
  background: none;
  vertical-align: middle;
}
.diagram-legend .dashed::before {
  border-top-style: dashed;
}
.scene-control {
  display: grid;
  gap: 4px;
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
  accent-color: var(--history-accent);
}
.scene-control b {
  margin-inline-start: 4px;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.scene-note {
  margin: 0;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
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
