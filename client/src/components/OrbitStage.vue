<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { useI18n } from '@/stores/i18n';
import { useDiagramCanvas } from '@/composables/useDiagramCanvas';
import {
  bodies,
  drawComparison,
  drawMechanism,
  drawWorld,
  drawTycho,
  imageReady,
  orders,
} from '@/utils/planetary-atlas';
import { equantPoint, positions, span, station, TAU } from '@/utils/mars-motion';

const props = defineProps({ scene: { type: String, required: true }, description: String });
const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const world = orders[props.scene];
const mars = props.scene === 'mars';
const tycho = props.scene === 'tycho';
const followSun = ref(false);
const epi = props.scene === 'epicycle';
const focus = ref('');
const trace = ref(true);
const marsView = ref('both');
const explanations = computed(() => [
  {
    id: 'helio',
    title: tr('日心说', 'Heliocentric'),
    text: tr('地球从内圈超越火星', 'Earth overtakes Mars on the inner orbit'),
  },
  {
    id: 'geo',
    title: tr('地心说', 'Geocentric'),
    text: tr('圆心 P 沿均轮走，火星绕 P 转', 'P follows the deferent. Mars circles P.'),
  },
]);
const marsGuide = computed(() => {
  if (marsView.value === 'helio') {
    return tr('蓝色和橙色箭头分别表示地球和火星接下来 26 天的路程。看白线何时向右转。', 'Blue and orange arrows show 26 days of travel for Earth and Mars. Watch the white line turn right.');
  }
  if (marsView.value === 'geo') {
    return tr('金箭头表示 P 沿均轮前进，绿箭头表示火星绕 P 的运动。橙色点迹是两种运动合成的结果。', 'Gold shows P moving along the deferent. Green shows Mars moving around P. The orange trail combines the two motions.');
  }
  return tr('白线从地球指向火星。注意两条视线怎样一起转向。', 'Each white line points from Earth to Mars. Watch them reverse together.');
});
const marsDaysPerSecond = 2 * span / 8;
const parameter = ref(epi ? 0.55 : 0.32);
const progress = ref(mars ? -span : epi ? 105 : 58);
const start = progress.value;
const atEnd = computed(() => mars && progress.value >= span);
const stop = mars ? span : 360;
const stops = [-span, -station, 0, station, span];
const names = computed(() =>
  tr(['追近', '第一次留', '冲日', '第二次留', '远离'], ['Approach', 'Station I', 'Opposition', 'Station II', 'Ahead']),
);
const readout = computed(() => positions(progress.value));
const sweep = computed(() => {
  const angle = (progress.value * TAU) / 360;
  const e = parameter.value;
  const p = equantPoint(angle, e);
  const next = equantPoint(angle + TAU / 12, e);
  const a = Math.atan2(p.y, p.x + e);
  const b = Math.atan2(next.y, next.x + e);
  return ((((b - a + TAU) % TAU) * 360) / TAU).toFixed(1);
});
const status = computed(() => {
  if (Math.abs(readout.value.speed) < 0.005) return tr('留 · 转向', 'Station');
  return readout.value.speed < 0 ? tr('逆行 · 向西 →', 'Retrograde · W →') : tr('← 顺行 · 向东', '← Direct · E');
});
const pursuit = computed(() => {
  const day = progress.value;
  if (marsView.value === 'both' && Math.abs(day) < .5) return tr('冲日当天，地球正超越火星，右图的火星也转到本轮最内侧。', 'At opposition, Earth passes Mars on the left. On the right, Mars reaches the innermost point of the epicycle.');
  if (Math.abs(day + station) < .5) return tr('第一次留，火星看似停了下来，即将向西。', 'First station. Mars appears to pause before heading west.');
  if (Math.abs(day - station) < .5) return tr('第二次留，逆行结束，火星即将恢复顺行。', 'Second station. The westward drift ends here.');
  if (marsView.value === 'geo') {
    if (day < -station) return tr('火星逐渐转到本轮内侧，视线向左转得越来越慢。', 'Mars approaches the inside of its epicycle. The sightline turns left more slowly.');
    if (day > station) return tr('火星离开本轮内侧，视线重新向左转。', 'Mars leaves the inner arc and the sightline turns left again.');
    return tr('火星在本轮内侧向右的运动超过了 P 向左的运动，视线转向右边。', 'On the inner arc, Mars moves right faster than P moves left. The sightline swings right.');
  }
  if (day < -station) return tr('地球追近，火星向左移动得越来越慢。', 'Earth gains on Mars. Its apparent drift to the left slows.');
  if (day > station) return tr('地球拉开距离，火星又向左移动。', 'Earth pulls ahead. Mars drifts left again.');
  if (Math.abs(day) < .5) return tr('冲日，地球正好在太阳和火星之间，火星看起来退得最快。', 'At opposition Earth is between the Sun and Mars. The apparent reversal is fastest.');
  if (marsView.value === 'both') return tr('左图中地球超越火星，右图中火星转到本轮内侧。两条视线都在向右转。', 'Earth overtakes Mars on the left. Mars rounds the inside of its epicycle on the right. Both sightlines turn right.');
  return tr('地球从内圈超越，视线向右转。火星看似倒退，公转方向没变。', 'Earth overtakes Mars. The sightline sweeps right, making Mars appear to reverse.');
});
const days = computed(() => {
  const n = Math.round(progress.value);
  if (!n) return tr('冲日', 'Opposition');
  return n < 0
    ? tr('冲日前 ' + -n + ' 天', -n + ' days before opposition')
    : tr('冲日后 ' + n + ' 天', n + ' days after opposition');
});
const { canvas, playing, rate, render, seek } = useDiagramCanvas({
  maxPixels: mars ? 1_000_000 : 540_000,
  threshold: mars ? 0.6 : 0,
  advance(time, dt) {
    if (world) return;
    const next = progress.value + dt * (mars ? marsDaysPerSecond : epi ? 42 : 32);
    if (mars && next >= span) {
      progress.value = span;
      playing.value = false;
    } else progress.value = mars ? next : next % 360;
  },
  draw(g, elapsed, size) {
    if (tycho) drawTycho(g, size, elapsed, focus.value, i18n.isEn, followSun.value);
    else if (world) drawWorld(g, size, props.scene, elapsed, focus.value, i18n.isEn);
    else if (mars) drawComparison(g, size, progress.value, i18n.isEn, trace.value, marsView.value);
    else drawMechanism(g, size, props.scene, (progress.value * TAU) / 360, parameter.value, i18n.isEn);
  },
});

function jump(value) {
  playing.value = false;
  progress.value = Number(value);
  render();
}
function play() {
  if (atEnd.value) progress.value = -span;
  playing.value = !playing.value;
}
function reset() {
  seek(0);
  focus.value = '';
  followSun.value = false;
  parameter.value = epi ? 0.55 : 0.32;
  rate.value = 1;
  trace.value = true;
  marsView.value = 'both';
  jump(start);
}
watch([focus, followSun, parameter, trace, marsView, () => i18n.isEn], render);
let disposed = false;
imageReady.then(() => {
  if (!disposed) render();
});
onBeforeUnmount(() => {
  disposed = true;
});
</script>

<template>
  <div class="stage" :class="{ comparison: mars, world }">
    <div class="copy" v-if="!mars">
      <div><slot /></div>
      <slot v-if="world" name="plate" />
      <div v-else class="parameter">
        <label>
          <span>
            {{
              epi
                ? tr('本轮半径 ÷ 均轮半径', 'Epicycle / deferent radius')
                : tr('偏移量 EO ÷ 均轮半径', 'Offset EO / deferent radius')
            }}
          </span>
          <b>{{ parameter.toFixed(2) }}</b>
          <input v-model.number="parameter" type="range" :min="epi ? 0 : 0.2" :max="epi ? 0.8 : 0.5" step=".01" />
        </label>
        <p class="hint" v-if="epi">
          {{
            tr(
              '先拖到 0，只留均轮。再慢慢增大本轮，看火星的轨迹何时开始打圈。',
              'Set the radius to zero, then increase it until loops form.',
            )
          }}
        </p>
        <p class="hint" v-else>
          {{
            tr(
              '接下来同一段时间内，绿线 QP 转过 30°，蓝线 EP 转过 ',
              'Over the next interval, QP turns 30° while EP turns ',
            )
          }}
          <b>{{ sweep }}°</b>
        </p>
      </div>
    </div>
    <figure>
      <template v-if="mars">
        <p class="guide">{{ marsGuide }}</p>
        <div class="mars-columns" :class="{ solo: marsView !== 'both' }">
          <button v-for="item in explanations" v-show="marsView === 'both' || item.id === marsView"
            :key="item.id" type="button" :aria-expanded="marsView === item.id"
            :title="marsView === 'both' ? tr('单独查看', 'Expand view') : tr('返回双栏', 'Back to both models')"
            @click="marsView = marsView === 'both' ? item.id : 'both'">
            <strong>
              {{ item.title }}
              <svg v-if="marsView === 'both'" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"
                fill="none" stroke="currentColor" stroke-width="1.4">
                <path d="M9 2h5v5M14 2 9 7M7 14H2V9m0 5 5-5"/>
              </svg>
              <small v-else>← {{ tr('返回双栏', 'Back to both models') }}</small>
            </strong>
            <span>{{ item.text }}</span>
          </button>
        </div>
      </template>
      <div v-if="tycho" class="frames">
        <button
          v-for="mode in [false, true]"
          :key="String(mode)"
          :aria-pressed="followSun === mode"
          @click="followSun = mode"
        >
          {{ mode ? tr('固定太阳', 'Fix the Sun') : tr('固定地球 · 第谷', 'Fix Earth · Tycho') }}
        </button>
      </div>
      <div class="screen" :class="{ split: mars && marsView === 'both' }">
        <canvas ref="canvas" role="img" :aria-label="mars && marsView !== 'both' ? marsGuide : description">{{ description }}</canvas>
      </div>
      <figcaption>
        <div v-if="mars" class="reading">
          <b>{{ days }}</b>
          <strong :class="{ reverse: readout.speed < -0.005 }">{{ status }}</strong>
          <span>
            {{ tr('视黄经变化率', 'Longitude rate') }}
            {{ Math.abs(readout.speed) < 0.005 ? '0.00' : readout.speed.toFixed(2) }}°/{{ tr('天', 'day') }}
          </span>
        </div>
        <p v-if="mars" class="pursuit">{{ pursuit }}</p>
        <div class="tools">
          <button type="button" class="play" @click="play">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path :d="playing ? 'M3 2h3v12H3z M10 2h3v12h-3z' : 'M3 1l11 7-11 7z'" />
            </svg>
            {{ playing ? tr('暂停', 'Pause') : atEnd ? tr('重播', 'Replay') : tr('播放', 'Play') }}
          </button>
          <input
            v-if="!world"
            class="time"
            type="range"
            :aria-label="mars ? tr('距冲日天数', 'Days from opposition') : tr('旋转角度', 'Rotation angle')"
            :aria-valuetext="mars ? days + ' · ' + status : Math.round(progress) + '°'"
            :min="mars ? -span : 0"
            :max="stop"
            step="0.1"
            :value="progress"
            @input="jump($event.target.value)"
          />
          <button
            type="button"
            class="reset"
            :aria-label="tr('重置', 'Reset')"
            :title="tr('重置', 'Reset')"
            @click="reset"
          >
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              aria-hidden="true"
            >
              <path d="M3 3v5h5M3.5 8a7 7 0 1 1 .5 5" />
            </svg>
          </button>
          <div class="rates" role="group" :aria-label="tr('播放速度', 'Playback speed')">
            <button
              v-for="speed in [0.5, 1, 2]"
              :key="speed"
              type="button"
              :aria-pressed="rate === speed"
              @click="rate = speed"
            >
              {{ speed }}×
            </button>
          </div>
          <label v-if="mars" class="trace">
            <input v-model="trace" type="checkbox" />
            {{ tr('显示轨迹', 'Show trails') }}
          </label>
        </div>
        <div v-if="mars" class="stops">
          <button
            v-for="(d, i) in stops"
            :key="d"
            type="button"
            :aria-pressed="Math.abs(progress - d) < 0.5"
            @click="jump(d)"
          >
            <span>{{ names[i] }}</span>
            <small>{{ d > 0 ? '+' : '' }}{{ Math.round(d) }} {{ tr('天', 'd') }}</small>
          </button>
        </div>
        <p v-if="world" class="hint">
          {{
            tr(
              '轨道层次示意，大小、距离和转速未按比例。',
              'Schematic ordering. Sizes, spacing and speeds are illustrative.',
            )
          }}
        </p>
        <slot v-else name="legend" />
        <div v-if="world" class="selection">
          <p class="hint">
            {{
              tycho
                ? tr('点选天体，找出它的绕转中心', 'Select a body and find its center of motion')
                : tr('由内向外 · 点选天体高亮轨道', 'Inside out · Select a body to highlight its orbit')
            }}
          </p>
          <div class="order">
            <button
              v-for="name in world"
              :key="name"
              type="button"
              :aria-pressed="focus === name"
              :style="{ '--tint': bodies[name][2] }"
              @click="focus = focus === name ? '' : name"
            >
              {{ bodies[name][+i18n.isEn] }}
              <small v-if="name === 'earth' && scene === 'helio'">{{ tr('＋月球', ' + Moon') }}</small>
            </button>
          </div>
        </div>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.frames {
  display: flex;
  justify-content: center;
  gap: 12px;
}
.frames button {
  padding: 0 14px;
  border: 1px solid var(--rule);
}
.frames button[aria-pressed='true'] {
  border-color: var(--brass);
  background: #ebc48912;
}
.stage {
  display: grid;
  grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
  gap: clamp(36px, 6vw, 92px);
  align-items: center;
}
.copy,
figure {
  min-width: 0;
}
figure {
  margin: 0;
  scroll-margin-top: calc(var(--header-height) + 8px);
}
.screen {
  aspect-ratio: 1.3;
  background: #060d17;
  border: 1px solid var(--rule);
}
.world .screen {
  aspect-ratio: 1.16;
  border: 0;
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}
canvas {
  display: block;
  width: 100%;
  height: 100%;
}
.hint {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
}
.selection .hint {
  margin-top: 12px;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border: 0;
  color: #c5d3df;
  font-size: 14px;
  padding: 0;
  background: none;
  min-height: 42px;
  cursor: pointer;
}
button:hover,
button[aria-pressed='true'] {
  color: var(--brass);
}
.order {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  margin: 4px 0 0;
}
.order button {
  border-bottom: 1px solid transparent;
}
.order button::before {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tint);
}
.order button[aria-pressed='true'] {
  border-bottom-color: var(--brass);
}
.order small {
  margin-left: -6px;
}
.parameter {
  margin-top: 24px;
  border-top: 1px solid var(--rule);
  padding-top: 20px;
}
.parameter label {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 5px;
  font-size: 15px;
}
.parameter b {
  color: var(--brass);
  font-variant-numeric: tabular-nums;
}
input {
  accent-color: var(--brass);
  cursor: pointer;
  margin: 0;
}
input[type='range'] {
  width: 100%;
  grid-column: 1/-1;
  min-width: 0;
  height: 34px;
}
.parameter .hint {
  margin-top: 4px;
}
.tools,
.reading {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-block: 10px;
  border-bottom: 1px solid var(--rule);
}
.world .tools {
  justify-content: center;
  border: 0;
  padding: 0;
}
.world figcaption .hint {
  text-align: center;
  margin-top: 6px;
}
.tools button {
  min-width: 42px;
  flex: none;
}
.tools .play {
  color: #101721;
  background: var(--brass);
  border-radius: 3px;
  padding-inline: 16px;
  font-weight: 700;
}
.play:hover {
  background: #ffe0a7;
}
.rates {
  display: flex;
  gap: 2px;
}
.rates button {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.rates button[aria-pressed='true'] {
  background: #edc78c14;
}
.comparison {
  display: block;
}
.comparison .screen {
  aspect-ratio: auto;
  height: clamp(406px, min(49vw, 55svh), 570px);
}
.reading {
  font-size: 15px;
  justify-content: space-between;
  font-variant-numeric: tabular-nums;
}
.reading strong {
  color: #84ccff;
}
.reading strong.reverse {
  color: #ff8e6c;
}
.reading span {
  font-size: 13px;
  color: var(--muted);
}
.trace {
  white-space: nowrap;
  font-size: 14px;
  display: flex;
  gap: 7px;
  align-items: center;
  cursor: pointer;
  min-height: 40px;
}
.mars-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border: 1px solid var(--rule);
  border-bottom: none;
  background: #101c2b;
}
.mars-columns.solo { grid-template-columns: 1fr; }
.mars-columns button {
  flex-direction: column;
  align-self: stretch;
  padding: 12px 6px;
  text-align: center;
  font-size: 14px;
  line-height: 1.5;
  gap: 4px;
}
.mars-columns:not(.solo) button + button { border-left: 1px solid var(--rule); }
.mars-columns button:hover { background: #ebc4890d; }
.mars-columns strong {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--brass);
  font-size: 19px;
  font-weight: 600;
}
.mars-columns small { font-size: 13px; font-weight: 400; }
.mars-columns svg { opacity: .8; }
.guide {
  font-size: 14px;
  color: #c0d3e5;
  text-align: center;
  line-height: 1.6;
  margin: 0 0 12px;
}
.pursuit {
  margin-top: 10px;
  min-height: 1.6em;
  color: var(--brass);
  line-height: 1.6;
  text-align: center;
}
.stops {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin-top: 12px;
}
.stops button {
  flex-direction: column;
  gap: 3px;
  line-height: 1.3;
  padding-block: 8px;
  text-align: center;
}
.stops small {
  font-variant-numeric: tabular-nums;
  color: var(--muted);
}
.stops [aria-pressed='true'] {
  background: #edc78c12;
}
@media (max-width: 860px) {
  .stage {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
  .world .copy {
    display: contents;
  }
  .world figure {
    grid-row: 2;
  }
  .selection .hint {
    margin-top: 0;
  }
  .parameter {
    margin-top: 14px;
  }
  figure {
    width: 100%;
    max-width: 580px;
    justify-self: center;
  }
  .comparison figure {
    max-width: none;
  }
  .order {
    margin-bottom: 5px;
  }
  .screen {
    aspect-ratio: 1.1;
  }
  .world .screen {
    aspect-ratio: 1;
  }
  .comparison .screen {
    height: clamp(395px, 84vw, 520px);
  }
}
@media (max-width: 620px) {
  .tools {
    gap: 6px;
    flex-wrap: wrap;
  }
  .tools .play {
    padding-inline: 12px;
  }
  .tools .time {
    order: -1;
    flex: 1 0 100%;
  }
  .tools .rates {
    margin-left: auto;
  }
  .world .rates {
    margin-left: 8px;
  }
  .trace {
    font-size: 13px;
    margin-left: auto;
  }
  .comparison .trace:lang(en) {
    margin-inline: auto;
  }
  .reading:lang(en) {
    font-size: 13px;
  }
  .reading {
    gap: 4px;
    flex-wrap: wrap;
    font-size: 14px;
  }
  .reading span { display: none; }
  .pursuit { min-height: 3.2em; font-size: 14px; }
  .mars-columns button { font-size: 12px; padding: 9px 4px; justify-content: flex-start; }
  .mars-columns strong { font-size: 16px; gap: 5px; }
  .comparison .screen.split { height: clamp(325px, 96vw, 420px); }
  .guide { font-size: 13px; margin: 8px 0; }
  .stops button {
    font-size: 12px;
  }
  .stops button:lang(en) {
    font-size: 11px;
  }
}
</style>
