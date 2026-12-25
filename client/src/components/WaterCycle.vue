<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from '@/stores/i18n';
import { waterSteps } from '@/data/water-cycle';
import { flows, initialView, project } from '@/utils/watershed';
import { whenNearby } from '@/utils/viewport';

const props = defineProps({ preview: Boolean });
const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const overview = waterSteps.length - 1;
const step = ref(overview);
const lesson = computed(() => waterSteps[step.value]);
const playing = ref(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const canvas = ref(null);
const ready = ref(false);
const fallback = ref(false);
const view = ref(initialView);
const labels = ref(!props.preview);
const viewport = ref(null);
const sceneWidth = ref(1100);
let resize;
const routes = computed(() => {
  const placed = [];
  const unit = 1000 / sceneWidth.value;
  const reversed = Math.cos(view.value.yaw) < 0;
  const size = sceneWidth.value < 600 ? 10 : 15;
  const height = unit * (size + (size === 10 ? 11 : 25));
  for (const [id, flow] of flows.entries()) {
    if (step.value !== overview && step.value !== flow.step) continue;
    // 转到山体背面时，地下水沿当前可见的切面展示。
    const screen = ([x,y,z]) => project([x,y,reversed && flow.step === 4 ? -z : z],view.value);
    const [a,b,c,d] = flow.points.map(screen);
    const [x,y] = screen(flow.tag);
    const [dx,dy] = flow.offset;
    const label = i18n.isEn && size === 10 && flow.short ? flow.short : t(...flow.label);
    const width = unit * (label.length * size * (i18n.isEn ? .59 : 1) + (size === 10 ? 12 : 38));
    const anchor = Math.max(width/2,Math.min(1000-width/2,x + (reversed ? -dx : dx)));
    const start = Math.max(height/2,Math.min(568-height/2,y + dy));
    // 先沿竖直方向避让，侧视重叠时再向左右寻找空位。
    let left = anchor, top = start, best = Infinity;
    for (const shift of [0, -width*.28, width*.28, -width*.6, width*.6, -width, width, -width*2, width*2]) {
      const col = anchor + shift;
      if (col < width/2 || col > 1000-width/2) continue;
      for (let n=0; n<20; n++) {
        const dy = Math.ceil(n/2)*(n%2 ? -height : height);
        const row = start + dy;
        const distance = Math.abs(dy) + Math.abs(shift);
        if (distance>=best || row < height/2 || row > 568-height/2) continue;
        if (placed.some(other => Math.abs(other.left-col)<(other.width+width)/2 && Math.abs(other.top-row)<height-.1)) continue;
        top = row;
        left = col;
        best = distance;
        break;
      }
      if (best === 0) break;
    }
    const leader = best > 12*unit ? 'M'+[x,y]+' L'+[left,top] : '';
    placed.push({ id, step:flow.step, label, left, top, width, leader, path:'M'+a+' C'+b+' '+c+' '+d });
  }
  return placed;
});
let model, cancel, disposed = false, drag;
function turn(dx,dy) {
  const {yaw,pitch} = view.value;
  view.value = {yaw:yaw-dx, pitch:Math.min(.95,Math.max(.04,pitch+dy))};
}
function reset() { view.value = initialView; }

function showPoster() {
  ready.value = false;
  fallback.value = true;
  reset();
  model?.dispose();
  model = null;
}

onMounted(() => {
  resize = new ResizeObserver(([entry]) => {
    if (entry.contentRect.width) sceneWidth.value = entry.contentRect.width;
  });
  resize.observe(viewport.value);
  cancel = whenNearby(canvas.value, async () => {
    try {
      const { createIsland } = await import('@/utils/jelly-island');
      if (disposed) return;
      model = createIsland(canvas.value);
      if (!model) return showPoster();
      model.set(step.value,playing.value,view.value);
      ready.value = true;
    } catch (e) {
      console.warn('Water cycle preview', e);
      showPoster();
    }
  });
});
onBeforeUnmount(() => {
  disposed = true;
  resize?.disconnect();
  cancel?.();
  model?.dispose();
});
watch(step, () => { labels.value = true; });
watch([step,playing,view],([i,run,angle])=>model?.set(i,run,angle));

function grab(e) {
  if (!model || !e.isPrimary || e.button !== 0) return;
  canvas.value.setPointerCapture(e.pointerId);
  drag = { id:e.pointerId, x:e.clientX, y:e.clientY };
}
function rotate(e) {
  if (!model || drag?.id !== e.pointerId) return;
  const scale = 4 / canvas.value.clientWidth;
  turn((e.clientX-drag.x)*scale,(e.clientY-drag.y)*scale);
  drag.x = e.clientX;
  drag.y = e.clientY;
}
function turnKey(e) {
  const dir = {ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]}[e.key];
  if (!dir || !model) return;
  e.preventDefault();
  turn(...dir);
}
</script>

<template>
  <div class="island" :class="{ preview }">
    <div class="stage">
      <div ref="viewport" class="viewer">
        <canvas ref="canvas" v-show="!fallback" :tabindex="ready ? 0 : -1" role="img"
          :aria-label="t('山地到海洋的水循环剖面，拖动或使用方向键旋转', 'Mountain to ocean water cycle. Drag or use arrow keys to rotate.')"
          @pointerdown="grab" @pointermove="rotate" @lostpointercapture="drag = null" @keydown="turnKey" @webglcontextlost="showPoster" />
        <img v-if="!ready" loading="lazy" src="/images/geography/watershed.webp" :alt="t('从雪山、森林和河流延伸到海底的地形剖面', 'A cross section from snowy mountains and forest to the seabed')" />
        <template v-if="(ready || fallback) && labels">
          <svg class="flow-lines" viewBox="0 0 1000 568" aria-hidden="true" :class="{ running: playing && ready }">
            <defs>
              <marker id="flow-tip" orient="auto" markerUnits="userSpaceOnUse" markerWidth="18" markerHeight="18" refX="14" refY="9">
                <path d="M1 1L16 9 1 17 4 9Z" fill="#006c8b" stroke="white" stroke-width="1.6" stroke-linejoin="round"/>
              </marker>
            </defs>
            <g v-for="flow in routes" :key="flow.id">
              <path v-if="flow.leader" :d="flow.leader" stroke="#135970" stroke-dasharray="3 3" stroke-width="1.5"/>
              <path class="edge" :d="flow.path" />
              <path class="line" :d="flow.path" marker-end="url(#flow-tip)" />
              <path class="pulse" :d="flow.path" />
            </g>
          </svg>
          <button v-for="flow in routes" :key="flow.id" class="tag" :aria-label="t(...flows[flow.id].label)"
            :style="{left:flow.left/10 + '%', top:flow.top/5.68 + '%'}" @click="step = flow.step">
            {{ flow.label }}
          </button>
        </template>
        
      </div>
      <div class="tools">
        <small v-if="!preview">{{ step !== overview ? t(...lesson.watch) : fallback ? t('静态剖面图 · 点击标注查看讲解','Still view · Select a label') : t('拖动旋转 · 点击标注查看讲解','Drag to rotate · Select a label') }}</small>
        <button v-if="preview && step !== overview" @click="step = overview">{{ t('全景','Overview') }}</button>
        <button v-else :aria-pressed="labels" @click="labels = !labels">{{ labels ? t('隐藏标注','Hide labels') : t('显示标注','Show labels') }}</button>
        <template v-if="!fallback">
          <button :disabled="!ready" @click="view = { yaw:0, pitch:.09 }">{{ t('正视剖面','Section') }}</button>
          <button :disabled="!ready" @click="view = { yaw:0, pitch:.94 }">{{ t('俯瞰','Above') }}</button>
          <button :disabled="!ready" @click="reset">{{ t('复位', 'Reset') }} ↺</button>
          <button :disabled="!ready" @click="playing = !playing">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path v-if="playing" d="M3 2h3v12H3zM10 2h3v12h-3z"/><path v-else d="M3 1l11 7L3 15z"/>
            </svg>
            {{ playing ? t('暂停','Pause') : t('播放','Play') }}
          </button>
        </template>
      </div>
      <p v-if="preview" class="hint" aria-live="polite">
        {{ step !== overview ? t(...lesson.watch)
          : fallback ? t('静态剖面图 · 显示标注查看水流路径','Still view · Show labels to trace the flow')
          : !ready ? t('正在加载三维模型…','Loading 3D model…')
          : labels ? t('点击标注追踪水流路径','Select a label to trace a path')
          : t('拖动旋转 · 也可使用方向键','Drag or use arrow keys to rotate') }}
      </p>
    </div>
    <div v-if="!preview" class="guide">
      <div class="paths">
        <button class="overview" :aria-pressed="step === overview" @click="step = overview">{{ t('完整水循环','Full cycle') }}</button>
        <div class="routes" v-for="(group, j) in [[0,1,2],[3,4,5]]" :key="j">
          <b>{{ j ? t('雨落在陆地上，可能去哪里？','Where can rain go on land?') : t('从海面到天空，再落回地面','From sea to sky and back down') }}</b>
          <div class="options">
            <button v-for="i in group" :key="i" :aria-pressed="step === i" @click="step = i">
              <span>{{ j ? ['A','B','C'][i-3] : i+1 }}</span>{{ t(...waterSteps[i].name) }}
            </button>
          </div>
        </div>
      </div>
      <div aria-live="polite" class="explanation">
        <h2>{{ t(...lesson.title) }}</h2>
        <p>{{ t(...lesson.text) }}</p>
        <p class="watch">{{ t(...lesson.watch) }}</p>
        <div class="actions">
          <button v-if="step !== overview" @click="step = overview">{{ t('查看全景','Overview') }}</button>
          <button v-else @click="step = 2">{{ t('雨水的去向','Follow rain') }}</button>
          <button @click="step = (step + 1) % waterSteps.length">
            {{ step === overview ? t('从蒸发开始','Start at sea') : step === 5 ? t('看完整循环','See the cycle') : step >= 3 ? t('换条路看','Another path') : step === 2 ? t('先看地表径流','Follow runoff') : t('下一步','Next') }} →
          </button>
        </div>
      </div>
    </div>
  </div>
  <details v-if="!preview" class="review">
    <summary>{{ t('想一想：如果水一直在循环，为什么还会缺水？', 'If water keeps cycling, why can we run short?') }}</summary>
    <p>{{ t('水循环没有固定的起点，也没有统一的速度。一滴水可能很快回到空气里，也可能在冰川或地下停留很久。海水含盐，许多淡水又储存在冰雪和地下。对一座城市来说，能用上多少淡水，还取决于雨下在哪里、什么时候下、水质怎样，以及取水是否快于补给。', 'Water has no fixed starting point or timetable. It may evaporate quickly or stay in ice or underground for a long time. Oceans are salty, and much fresh water is stored in ice and aquifers. Local supplies depend on when and where rain falls, water quality and how fast people withdraw water compared with recharge.') }}</p>
  </details>
</template>

<style scoped>
.island {
  border-radius: 16px;
  overflow: hidden;
  background: #fffdf6;
  color: var(--geo-ink);
}
.stage {
  background: radial-gradient(ellipse at 75% 31%, #fff4cd99,transparent 38%),
    linear-gradient(180deg,#a8d9e8,#e6f3ed 48%,#f5f5e9 82%,#f2f4e9);
}
.viewer { position: relative; aspect-ratio: 1000/568; isolation: isolate; }
.viewer::before {
  position: absolute;
  content: '';
  bottom: 7%;
  left: 8%;
  width: 85%;
  height: 21%;
  z-index: -1;
  background: radial-gradient(ellipse,#25403770, transparent 70%);
  transform: rotate(6deg);
  filter: blur(9px);
}
canvas, img, .flow-lines { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
canvas { touch-action: pan-y; cursor: grab; outline-offset: -5px; }
canvas:active { cursor: grabbing; }

.flow-lines { pointer-events:none; fill:none; stroke-linecap:round; }
.edge { stroke:#f7ffff; stroke-width:6.5; }
.line { stroke:#006c8b; stroke-width:3.8; }
.pulse { stroke:#93f8fa; stroke-dasharray:4 18; stroke-width:2; }
.running .pulse { animation: flow 1s infinite linear; }
@keyframes flow { to { stroke-dashoffset:-44; } }
button {
  color: inherit;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  min-height: 44px;
  border: 1px solid #35363136;
  background: #ffffff87;
  border-radius: 8px;
  padding: 6px 14px;
}
button:hover:not(:disabled) { border-color: var(--geo-ink); }
button:disabled { cursor: default; opacity: .55; }
.tag {
  position: absolute;
  color: #063f54;
  transform: translate(-50%,-50%);
  min-height: 0;
  border: 1px solid #fff;
  border-radius: 30px;
  background: #fffffff2;
  box-shadow: 0 2px 8px #06344724;
  font-size: clamp(11px,1.2vw,15px);
  padding: .29em .85em;
  white-space: nowrap;
}
.tag:hover { color:white; background:#075566; }
.tools, .actions { display: flex; align-items: center; gap: 10px; }
.tools { padding: 0 3% 18px; }
.tools small { margin-right: auto; }
.tools button { flex: none; display: flex; gap: 6px; align-items: center; border-radius: 24px; }
.guide { display: grid; grid-template-columns: 1fr 1.14fr; gap: 6%; padding: clamp(20px, 3vw, 44px); }
h2 { font: 600 clamp(23px,2vw,32px)/1.38 var(--font-display); margin-bottom: 12px; }
p { color: var(--ink-2); line-height: 1.85; font-size: 16px; }
.routes { margin-top: 18px; font-size: 14px; }
.options { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 7px; margin-top: 8px; }
.options button { padding: 6px 2px; line-height: 1.45; }
.overview { width: 100%; }
.options span { color: #96632d; margin-right: 6px; font-family: var(--font-display); font-size: 18px; }
.paths [aria-pressed=true], .actions button:last-child { background: var(--geo-ink); color: white; }
.options [aria-pressed=true] span { color: #ffdd8c; }
@media (min-width: 761px) { .watch { display: none; } }
.watch { margin-top: 14px; padding-left: 12px; border-left: 3px solid #e6b444; color: var(--geo-ink); font-size: 14px; }
.actions { margin-top: 18px; justify-content: space-between; }
.actions button:first-child { border: 0; background: none; padding-left: 0; }
.review { color: var(--geo-ink); margin-top: 12px; border-block: 1px solid var(--rule); }
summary { cursor: pointer; padding: 15px 4px; font-weight: 600; }
.review p { padding-bottom: 18px; max-width: 85ch; }
@media (max-width: 1000px) {
  .options span { display: block; margin: 0; }
}
@media (max-width: 850px) {
  .guide { grid-template-columns: 1fr; gap: 22px; }
  .tools button { padding-inline: 10px; }
  .routes { margin-top: 12px; }
}
@media (max-width: 760px) {
  .guide { padding: 18px 14px; }
  .tools { padding: 5px 6px 10px; gap: 4px; justify-content: center; flex-wrap: wrap; }
  .tools button { font-size: 12px; padding: 6px; gap: 2px; min-height: 38px; }
  .options button { font-size: 13px; }
  .options:lang(en) button { font-size: 12px; overflow-wrap: anywhere; }
  .tools small { display: none; }
  .tag { font-size: 10px; padding: 1px 4px; line-height: 1.4; }
  .tag:lang(en) { font-size: 9px; }
}
@media (max-width: 360px) {
  .options:lang(en) { gap: 4px; grid-template-columns: .83fr 1fr 1.06fr; }
  .options:lang(en) button { font-size: 11px; letter-spacing: -.2px; }
  .routes:first-of-type .options:lang(en) { grid-template-columns: 1fr .8fr 1fr; }
}
.preview, .preview .stage { position: relative; background: transparent; color: var(--cream, #fffaf0); }
.preview .viewer { filter: drop-shadow(0 14px 15px #03191555); }
.preview .tools { justify-content: center; flex-wrap: wrap; gap: 6px; padding: 12px 0 0; }
.preview .tools button {
  min-height: 40px;
  padding: 6px 12px;
  font-size: 13px;
  background: #092c2780;
  border-color: #c1d7ce66;
}
.preview .tools button:is(:hover,[aria-pressed=true]) { color: var(--sand); border-color: var(--sand); }
.hint { margin-top: 10px; text-align: center; font-size: 13px; color: var(--mist); }
.preview .tag { font-size: 12px; padding: 2px 6px; }
@media (max-width: 1050px) {
  .preview .tools button { padding: 5px 7px; font-size: 12px; }
  .preview .tag { font-size: 10px; padding: 1px 4px; }
  .preview .tag:lang(en) { font-size: 9px; }
}
</style>
