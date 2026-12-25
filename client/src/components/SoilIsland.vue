<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from '@/stores/i18n';
import { whenNearby } from '@/utils/viewport';
import { horizons, paths, waterBudget } from '@/data/soil';

const i18n = useI18n();
const t = (zh,en) => i18n.isEn ? en : zh;
const stage = ref(null);
const canvas = ref(null);
const status = ref('loading');
const expanded = ref(false);
const selected = ref(1);
const raining = ref(false);
const forest = ref(true);
const wet = ref(false);
const rain = ref(40);
const progress = ref(0);
const playing = ref(false);
const budget = computed(() => waterBudget(rain.value,forest.value,wet.value,progress.value));
const state = computed(() => ({
  expanded: expanded.value, selected: selected.value, raining: raining.value,
  forest: forest.value, progress: progress.value, budget: budget.value,
}));
const results = computed(() => [true,false].map(cover => waterBudget(rain.value,cover,wet.value)));
const current = computed(() => results.value[forest.value ? 0 : 1]);
let scene, drag, cancelLoad, timer, visibility;

watch(state, value => scene?.update(value));

onMounted(() => {
  cancelLoad = whenNearby(stage.value, async () => {
    try {
      const { createIsland } = await import('@/utils/soil-scene');
      if (!canvas.value) return;
      scene = createIsland(canvas.value, stage.value.querySelectorAll('.marker'));
      scene.update(state.value);
      status.value = 'ready';
    } catch (error) {
      status.value = 'fallback';
      console.warn('3D island', error);
    }
  });
  if ('IntersectionObserver' in window) {
    visibility = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) pause();
    });
    visibility.observe(stage.value);
  }
});
onBeforeUnmount(() => {
  cancelLoad?.();
  pause();
  visibility?.disconnect();
  scene?.dispose();
});

function startDrag(e) {
  if (!e.isPrimary || e.button !== 0) return;
  canvas.value.setPointerCapture(e.pointerId);
  drag = { id:e.pointerId, x:e.clientX, y:e.clientY, moved:false };
}
function turn(e) {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
  if (!drag.moved && Math.hypot(dx,dy)<4) return;
  scene?.rotate(dx,dy);
  drag = { id:e.pointerId, x:e.clientX, y:e.clientY, moved:true };
}
function endDrag(e) {
  if (drag?.id !== e.pointerId) return;
  if (!drag.moved && !raining.value) {
    const layer = scene?.pick(e.clientX,e.clientY);
    if (layer != null) selected.value = layer;
  }
  drag = null;
}
function keydown(e) {
  const step = { ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,25],ArrowDown:[0,-25] }[e.key];
  if (step) {
    e.preventDefault();
    scene?.rotate(...step);
  }
}

function pause() {
  playing.value = false;
  cancelAnimationFrame(timer);
}
function play() {
  if (playing.value) return pause();
  if (progress.value === 1) progress.value = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || status.value === 'fallback') {
    progress.value = 1;
    return;
  }
  playing.value = true;
  let last = performance.now();
  function tick(now) {
    progress.value = Math.min(1,progress.value+Math.min(120,now-last)/9000);
    last = now;
    if (progress.value === 1) pause();
    else timer = requestAnimationFrame(tick);
  }
  timer = requestAnimationFrame(tick);
}
watch([rain,wet,forest,raining], () => {
  pause();
  progress.value = 0;
});
</script>

<template>
  <div class="lab">
    <div class="mode" role="group" :aria-label="t('选择实验','Choose activity')">
      <button :aria-pressed="!raining" @click="raining=false">
        <svg viewBox="0 0 24 24"><path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/></svg>
        {{ t('土壤剖面','Soil profile') }}
      </button>
      <button :aria-pressed="raining" @click="raining=true">
        <svg viewBox="0 0 24 24"><path d="M5 15a4 4 0 0 1 0-8 7 7 0 0 1 13 1 4 4 0 0 1 1 7M9 13l-2 4m7-3-3 7m7-4-2 4"/></svg>
        {{ t('降雨实验','Rain lab') }}
      </button>
    </div>
    <div ref="stage" class="stage" :class="{ storm:playing }">
      <div class="shadow"></div>
      <canvas ref="canvas" tabindex="0" :aria-label="t('可旋转的土壤剖面。拖动或使用方向键旋转。','Soil island. Drag or use arrow keys to rotate.')"
        @pointerdown="startDrag" @pointermove="turn" @pointerup="endDrag" @pointercancel="drag=null" @keydown="keydown"></canvas>
      <div v-show="!raining && status==='ready'" class="markers">
        <button v-for="(item,i) in horizons" :key="item.code" class="marker" :aria-label="item.code+' '+t(...item.name)"
          :aria-pressed="selected===i" @click="selected=i">{{ item.code }}</button>
      </div>
      <img v-if="status==='loading'" class="loading" src="/images/ecology/forest-pool.webp" loading="lazy" width="1106" height="857" alt="" />
      <div v-if="status==='fallback'" class="fallback">
        <div v-for="(item,i) in horizons" v-show="i || forest || !raining" :key="item.code" :style="{background:item.color}">
          {{ item.code }} · {{ t(...item.name) }}
        </div>
        <small>{{ t('当前设备无法显示 3D，已切换到剖面示意图。','3D unavailable. Showing a diagram instead.') }}</small>
      </div>
      <div class="tools">
        <button v-if="!raining && status==='ready'" :aria-pressed="expanded" @click="expanded=!expanded">
          <svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16M9 5l3-3 3 3M9 19l3 3 3-3"/></svg>
          {{ expanded ? t('合拢土层','Stack layers') : t('展开土层','Separate layers') }}
        </button>
        <strong v-if="raining">{{ forest ? t('林地','Forest') : t('压实裸地','Compacted soil') }} · {{ Math.round(progress*60) }} min</strong>
        <button v-if="status==='ready'" class="reset" :aria-label="t('重置视角','Reset view')" :title="t('重置视角','Reset view')" @click="scene.reset()">
          <svg viewBox="0 0 24 24"><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/></svg>
        </button>
      </div>
      <div v-if="raining" class="playback">
        <button class="play" @click="play">
          {{ playing ? t('暂停','Pause') : progress===1 ? t('再下一场雨','Replay') : progress ? t('继续','Resume') : t('开始降雨','Start rain') }}
        </button>
        <input v-model.number="progress" type="range" min="0" max="1" step=".001" @input="pause" :aria-label="t('降雨进度','Rain progress')" />
        <b>{{ (progress*rain).toFixed(1) }} mm</b>
      </div>
      <p v-else-if="status==='ready'" class="hint">
        <b>{{ horizons[selected].code }} · {{ t(...horizons[selected].name) }}</b>
        {{ t('拖动旋转 · 点击土层查看详情','Drag to rotate · Select a layer') }}
      </p>
    </div>

    <div v-if="!raining" class="panel profile">
      <h3>{{ t('从落叶到基岩','From leaves to bedrock') }}</h3>
      <div v-for="(item,i) in horizons" :key="item.code" class="row" :class="{ active:selected===i }">
        <button :aria-expanded="selected===i" @click="selected=i">
          <span :style="{ background:item.color }">{{ item.code }}</span>
          {{ t(...item.name) }}
          <small>{{ t(...item.feature) }}</small>
          <svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <p v-if="selected===i">{{ t(...item.body) }}</p>
      </div>
      <p class="note">{{ t('沿林坡向下看，溪水流入池塘。转动模型，比较林地与池岸下方的剖面。土层厚度已放大，基岩不属于土壤。','Follow the stream downhill to the pond. Rotate the model to compare the forest and pond bank. Soil depths are exaggerated. Bedrock is not soil.') }}</p>
    </div>

    <div v-else class="panel experiment">
      <h3>{{ t('一场雨，水都去了哪里？','Where does the rain go?') }}</h3>
      <div class="switches">
        <button :aria-pressed="forest" @click="forest=true">{{ t('林地','Forest') }}</button>
        <button :aria-pressed="!forest" @click="forest=false">{{ t('压实裸地','Compacted bare soil') }}</button>
        <label><input type="checkbox" v-model="wet"/>{{ t('雨前土壤已湿','Wet start') }}</label>
      </div>
      <label class="amount">
        {{ t('一小时雨量','Rain in one hour') }} <b>{{ rain }} mm</b>
        <input type="range" min="10" max="80" step="5" v-model.number="rain" />
      </label>
      <div class="bar">
        <span v-for="path in paths" :key="path.key" :style="{ width:100*budget[path.key]/rain+'%', background:path.color }"></span>
      </div>
      <div class="metrics">
        <div v-for="path in paths" :key="path.key"><i :style="{ background:path.color }"></i>{{ t(...path.name) }}
          <b>{{ budget[path.key].toFixed(1) }} mm</b>
        </div>
      </div>
      <div class="forecast">
        <strong>{{ t('相同降雨下的径流量','Runoff after one hour') }}</strong>
        <small>{{ t('一小时模拟值','Simulation') }}</small>
        <div v-for="(result,i) in results" :key="i">
          {{ i ? t('压实裸地','Bare soil') : t('林地','Forest') }}
          <span><i :style="{width:100*result.runoff/rain+'%'}"></i></span>
          <b>{{ result.runoff }} mm</b>
        </div>
      </div>
      <p v-if="wet">{{ t('湿土只剩 4 mm 的储水空间。水填满空隙后，如果深层排水也来不及，地表就会出现径流。取消勾选，对比同一场雨。','Wet soil has only 4 mm of free storage. Once it fills, water can run off if deeper layers cannot drain fast enough. Clear the checkbox to compare.') }}</p>
      <p v-else-if="!forest">{{ t('裸地没有枝叶拦住雨滴，土壤被压实后，连通的大孔隙也减少了。切换到林地，比较有多少水沿地表流走。','With no leaves to intercept rain and fewer large pores in compacted soil, less water can enter per hour. Switch to forest and compare runoff.') }}</p>
      <p v-else-if="current.runoff">{{ t('雨水到达地面的速度超过入渗能力，多出来的水沿地表流走。试试减小雨量，看看径流何时消失。','Water reaches the ground faster than it can soak in. Reduce the rainfall and see when surface runoff stops.') }}</p>
      <p v-else>{{ t('这场雨没有超过地面的入渗能力。没有被枝叶截留的水都进入了土中，但不一定全留在根系周围。','Rain reaching the ground can all soak in. Some of that water may still drain below the roots.') }}</p>
    </div>
  </div>
  <div class="lesson">
    <h3>{{ t('森林怎样涵养水源？','How do forests hold and release water?') }}</h3>
    <p>{{ t('树冠和枯枝落叶先接住一部分雨水，减缓雨滴冲击。根道和土壤孔隙让水渗入地下，部分水留在根区，供植物慢慢吸收。另一部分穿过土层，可能沿岩石裂隙补给地下水，在雨停后继续为溪流供水。','Leaves and litter catch some rain and soften its impact. Root channels and pores let water soak in. Some stays near the roots for plants to use. Some drains deeper and may recharge groundwater through fractures, feeding streams after the rain stops.') }}</p>
    <p>{{ t('涵养水源有助于延缓径流，并不意味着森林能留住所有雨水。枝叶上的水会蒸发，植物也会蒸腾。暴雨或土壤饱和时，林地同样会产生径流。','Water retention delays runoff. It cannot hold back all rain. Water evaporates from leaves, plants transpire, and heavy storms or saturated soils can still produce runoff.') }}</p>
    <details>
      <summary>{{ t('实验假设与参考资料','Model assumptions and sources') }}</summary>
      <p>{{ t('这是教学示例，参数为假设值。均匀降雨一小时，林地枝叶和枯落物先截留最多 3 mm，压实裸地不截留。地表入渗能力分别设为每小时 50 和 18 mm。根区可储水 24 mm，湿土为 4 mm。进入土中的水先填根区，剩余的向深层下渗，一小时最多 16 mm。超过入渗或储排能力的水计入地表径流。模型忽略蒸散、侧向流和水流时滞，水滴只示意路径。','Illustrative values, not a forecast. Under uniform rain for an hour, forest canopy and litter intercept up to 3 mm and bare soil none. Surface intake limits are 50 and 18 mm/h respectively. Water fills 24 mm of root-zone storage (4 mm if wet), then drains deeper, up to 16 mm in the hour. Excess runs off. We ignore evaporation, transpiration, lateral flow and travel time. Drops show pathways only.') }}</p>
      <p>{{ t('降雨量 = 截留量 + 土壤新增储水量 + 深层下渗量 + 地表径流量。1 mm 雨量相当于每平方米 1 升水。','Rain = interception + added soil water + deep drainage + runoff. 1 mm of rain equals 1 liter per square meter.') }}</p>
      <a href="https://www.soils.org/files/s4t/soilprofilelessonplan.pdf" target="_blank" rel="noopener">SSSA · A Soil Profile ↗</a>
      <a href="https://www.usgs.gov/water-science-school/science/infiltration-and-water-cycle" target="_blank" rel="noopener">USGS · Infiltration and the Water Cycle ↗</a>
    </details>
  </div>
</template>

<style scoped>
.lab {
  display: grid;
  grid-template-columns: minmax(0, 1.52fr) minmax(380px, 1fr);
  grid-template-rows: auto 1fr;
  border-radius: 18px;
  overflow: hidden;
  background: var(--cream);
  border: 1px solid #ced5bb;
}
button { border: 0; padding: 0; background: transparent; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 550; }
button:focus-visible { outline-offset: -3px; }
svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.65; stroke-linecap: round; stroke-linejoin: round; }
.mode { display: flex; margin: 24px 26px 0; padding: 4px; border-radius: 12px; background: #e7ecdf; }
.mode button { flex: 1; min-height: 42px; border-radius: 9px; }
.mode button[aria-pressed=true], .play { background: var(--pine); color: white; }
.stage {
  grid-column: 1; grid-row: 1 / 3;
  position: relative; isolation: isolate; overflow: hidden;
  background: radial-gradient(ellipse at 55% 38%,#fffce5aa 0%,transparent 63%),linear-gradient(#c6e7e5,#e9f1dc 76%,#d4e6c9);
  min-height: 568px;
}
.stage.storm { background: linear-gradient(#abcdd7,#e2eee7); }
canvas { width: 100%; height: 100%; position: absolute; inset: 0; cursor: grab; touch-action: none; }
canvas:active { cursor: grabbing; }
canvas:focus-visible { outline-offset: -4px; }
.shadow { position: absolute; width: 66%; left: 17%; bottom: 4%; height: 14%; background: radial-gradient(ellipse,#29412550 0%,transparent 70%); filter: blur(6px); }
.tools, .playback, .hint { position: absolute; display: flex; align-items: center; gap: 12px; left: 20px; right: 20px; font-size: 14px; pointer-events: none; }
.tools { top: 18px; }
.tools button, .playback { background: #fffef2eb; border-radius: 25px; box-shadow: 0 2px 8px #243c3614; }
.tools button { min-height: 42px; padding: 0 16px; pointer-events: auto; }
.tools button:hover { background: white; }
.tools .reset { margin-left: auto; width: 42px; padding: 0; }
.hint { bottom: 13px; justify-content: center; color: #3b5744; }
.hint b { display: none; }
.marker { position: absolute; transform: translate(-100%,-50%); width: 76px; justify-content: flex-start; font: 700 17px var(--font-sans); color: #365340; height: 34px; }
.marker::before { content:''; background: #fffef2; width: 30px; height: 30px; position: absolute; z-index: -1; left: -8px; border-radius: 50%; box-shadow: 0 1px 3px #233d2730; }
.marker::after { content:''; flex: 1; height: 1px; background: currentColor; margin-left: 2px; box-shadow: 0 1px 0 #ffffff70; }
.marker[aria-pressed=true], .marker:hover { color:white; }
.marker[aria-pressed=true]::before, .marker:hover::before { background: var(--pine); }
.marker[aria-pressed=true]::after, .marker:hover::after { height: 2px; background: var(--pine); }
.loading, .fallback { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); text-align: center; }
.loading { width: 84%; height: auto; max-height: 80%; object-fit: contain; }
.fallback { width: 80%; }
.fallback div { color: white; font-weight: 650; text-shadow: 0 1px 4px #332719; border-radius: 10px; padding: 8px; }
.panel { padding: 24px 28px; }
h3 { font: 700 clamp(21px,1.75vw,27px)/1.35 var(--font-display); margin-bottom: 14px; }
.row { border-bottom: 1px solid var(--rule); }
.row button { min-height: 53px; width: 100%; gap: 12px; text-align: left; }
.row span { border-radius: 9px; color: white; text-shadow: 0 1px 4px #46241099; font-size: 15px; width: 31px; line-height: 31px; text-align: center; }
.row small { margin-left: auto; font-size: 13px; color: #576949; font-weight: 400; }
.row svg { width: 17px; }
.row.active svg { transform: rotate(180deg); }
.row.active button, .row:hover button { color: #31794c; }
.panel p, .lesson p { color: #3d5040; font-size: 15px; line-height: 1.8; }
.row p { padding: 0 6px 14px 43px; }
.panel .note { font-size: 13px; color: #58654f; margin-top: 18px; }
.playback { bottom: 16px; padding: 5px 14px 5px 5px; pointer-events: auto; }
.play { padding: 6px 18px; min-height: 40px; border-radius: 24px; }
input { accent-color: var(--pine); cursor: pointer; margin: 0; }
input[type=range] { min-width: 48px; flex: 1; }
.playback b { min-width: 72px; font-variant-numeric: tabular-nums; }
.switches, .amount, .forecast div, .metrics div { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.switches, .amount { flex-wrap: wrap; }
.switches button { padding: 6px 12px; border: 1px solid #bbceaf; border-radius: 22px; }
.switches button[aria-pressed=true] { color: white; background: var(--pine); }
.switches label { display: flex; align-items: center; gap: 6px; margin-left: auto; }
.amount { margin: 19px 0 12px; }
.amount input { flex-basis: 100%; }
.bar, .forecast span { display: flex; height: 10px; border-radius: 6px; overflow: hidden; background: #e4e6d8; }
.metrics { margin: 12px 0; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 20px; }
.metrics i { width: 9px; height: 9px; border-radius: 50%; }
.metrics b, .forecast b { margin-left: auto; white-space: nowrap; font-variant-numeric: tabular-nums; }
.forecast { background: #ecefdf; border-radius: 10px; margin: 15px 0; padding: 14px; font-size: 15px; }
.forecast small { margin-left: 10px; }
.forecast div { display: grid; grid-template-columns: 5em 1fr 54px; margin-top: 6px; }
.forecast span { background: #d6decd; }
.forecast i { background: #b05928; }
.forecast b { min-width: 54px; text-align: right; }
.lesson { padding: 26px 2px 0; column-gap: 34px; display: grid; grid-template-columns: 1fr 1fr; }
.lesson h3, details { grid-column: 1 / -1; }
details { margin-top: 16px; font-size: 14px; }
summary { cursor: pointer; font-weight: 600; }
details p { margin: 10px 0; }
details a { display: inline-block; margin-right: 20px; text-decoration: underline; }
@media (max-width: 1080px) {
  .panel { padding-inline: 20px; }
  .mode { margin-inline: 20px; }
}
@media (max-width: 900px) {
  .lab { grid-template-columns: 1fr; grid-template-rows: auto auto auto; }
  .mode { grid-row: 1; margin: 12px; }
  .stage { grid-row: 2; min-height: 0; height: clamp(370px, 94vw, 560px); }
  .lesson { display: block; }
  .lesson p+p { margin-top: 10px; }
}
@media (max-width: 620px) {
  .markers { display: none; }
  .tools, .playback { left: 10px; right: 10px; font-size: 13px; gap: 7px; }
  .tools { top: 10px; }
  .hint { bottom: 6px; font-size: 13px; }
  .hint b { display: block; }
  .hint:lang(en) { font-size: 11px; gap: 5px; }
  .playback { bottom: 7px; }
  .play { padding-inline: 10px; }
  .panel { padding: 18px 14px; }
  .row button { gap: 7px; font-size: 15px; }
  .row small { font-size: 12px; }
  .row p { padding-left: 0; }
  .mode button { font-size: 14px; gap: 5px; }
  .metrics { gap: 6px 12px; }
  .metrics div { font-size: 13px; gap: 4px; }
  .metrics:lang(en) { grid-template-columns: 1fr; }
}
</style>
