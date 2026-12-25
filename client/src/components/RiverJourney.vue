<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { riverStops } from '@/data/geography';
import RiverLandscape from './RiverLandscape.vue';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const current = ref(0);
const stop = computed(() => riverStops[current.value]);
const strip = ref(null);

function visit(i) {
  current.value = i;
  const el = strip.value;
  el.scrollTo({
    left: el.scrollWidth * stop.value.x / 1200 - el.clientWidth / 2,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}
</script>

<template>
  <div class="journey">
    <div ref="strip" class="strip">
      <div class="map">
        <RiverLandscape />
        <button v-for="(place, i) in riverStops" :key="place.x" class="pin"
          :aria-label="t(...place.name)" :aria-pressed="i === current"
          :style="{ left: place.x / 12 + '%', top: place.y / 4.2 + '%' }" @click="visit(i)">
          <span><b>{{ i + 1 }}</b></span>
        </button>
      </div>
    </div>
    <div class="stations">
      <button v-for="(place, i) in riverStops" :key="place.x" :aria-pressed="i === current" @click="visit(i)">
        <span>0{{ i + 1 }}</span>
        <span class="full">{{ t(...place.name) }}</span>
        <span class="short">{{ t(...place.short) }}</span>
      </button>
    </div>
    <div class="story" aria-live="polite">
      <div>
        <h3>{{ t(...stop.title) }}</h3>
        <p>{{ t(...stop.text) }}</p>
      </div>
      <div class="observe">
        <b>{{ t('沿途思考', 'Field question') }}</b>
        <p>{{ t(...stop.prompt) }}</p>
        <details :key="current">
          <summary>{{ t('查看解释', 'Show explanation') }}</summary>
          <p>{{ t(...stop.reveal) }}</p>
        </details>
      </div>
    </div>
    <div class="foot">
      <small>{{ t('河流示意图 · 点击图中编号，沿河探索五站', 'Illustrative river · Select a number to visit each stop') }}</small>
      <button @click="visit((current + 1) % riverStops.length)">
        {{ current === riverStops.length - 1 ? t('回到源头', 'Back to source') : t('下一站', 'Next stop') }} →
      </button>
    </div>
  </div>
</template>

<style scoped>
.journey { background: var(--card); color: var(--geo-ink); border-radius: 10px; overflow: hidden; border: 1px solid var(--rule); }
.strip { overflow-x: auto; scrollbar-width: thin; }
.map { position: relative; min-width: 680px; }
.map svg { width: 100%; }
button, summary { cursor: pointer; }
button { background: transparent; border: 0; min-height: 44px; font-weight: 600; }
button:focus-visible { outline-offset: -4px; }
.pin {
  position: absolute;
  width: 48px;
  height: 48px;
  padding: 0;
  transform: translate(-50%, -65%);
  display: grid;
  place-items: center;
}
.pin span {
  display: grid;
  place-items: center;
  width: 35px;
  height: 35px;
  background: var(--geo-ink);
  color: white;
  border: 2px solid white;
  border-radius: 50% 50% 50% 4px;
  transform: rotate(-45deg);
  box-shadow: 0 3px 6px #26251e55;
}
.pin span b { font-size: 16px; transform: rotate(45deg); }
.pin:hover span, .pin[aria-pressed=true] span { background: #ac4427; box-shadow: 0 0 0 6px #ffffff66; }
.stations { display: grid; grid-template-columns: repeat(5,1fr); background: var(--geo-panel); }
.stations button { padding: 14px 5px; }
.stations span:first-child { font: italic 600 20px var(--font-display); margin-right: 10px; }
.stations .short { display: none; }
.stations button:hover { text-decoration: underline; text-underline-offset: 4px; }
.stations [aria-pressed=true] { background: var(--geo-ink); color: white; }
.story { display: grid; grid-template-columns: 1.5fr 1fr; gap: 4%; padding: clamp(22px, 3vw, 44px); }
h3 { font-size: clamp(24px, 2.2vw, 34px); line-height: 1.35; }
p { line-height: 1.95; color: var(--ink-2); margin-top: 12px; }
.observe { border-left: 1px solid var(--rule); padding-left: 10%; }
.observe b { color: #934523; }
summary { padding-block: 8px; font-weight: 600; }
.foot { border-top: 1px solid var(--rule); padding: 8px clamp(20px, 3vw, 44px); display: flex; align-items: center; justify-content: space-between; gap: 16px; }
small { color: var(--ink-3); }
.foot button { flex: none; }
.foot button:hover, summary:hover { text-decoration: underline; }
@media (max-width: 800px) {
  .story { grid-template-columns: 1fr; gap: 18px; }
  .observe { padding: 16px 0 0; border: 0; border-top: 1px solid var(--rule); }
  .stations span:first-child { display: block; margin: 0 0 4px; }
  .stations button { font-size: 13px; padding: 8px 2px; line-height: 1.4; overflow-wrap: anywhere; }
  .foot { padding-inline: 14px; }
}
@media (max-width: 375px) {
  .stations .full { display: none; }
  .stations .short { display: inline; }
}
@media (max-width: 520px) {
  .stations:lang(en) .full { display: none; }
  .stations:lang(en) .short { display: inline; }
}
</style>
