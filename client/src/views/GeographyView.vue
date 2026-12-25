<script setup>
import '@/styles/geography.css';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { landscapes } from '@/data/geography';
import { geographyChapters as chapters } from '@/data/geography-chapters';
import WaterCycle from '@/components/WaterCycle.vue';
import EarthLayers from '@/components/EarthLayers.vue';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const index = ref(0);
const scene = computed(() => landscapes[index.value]);
function step(delta) {
  index.value = (index.value + delta + landscapes.length) % landscapes.length;
}

function guideImages(image) {
  const base = '/images/geography/' + image;
  const width = image.endsWith('-960') ? 960 : 1080;
  return `${base}-480.webp 480w, ${base}.webp ${width}w`;
}

const water = chapters.find(item => item.id === 'water-cycle');
const earth = chapters.find(item => item.id === 'earth');
const groups = [
  { id:'fieldwork', caption:['地质 · 地貌 · 大气','Geology · Landforms · Atmosphere'], title:['大地与天空','Forces that shape Earth'] },
  { id:'society', caption:['资源 · 人文 · 实验','Resources · People · Experiments'], title:['人类与大地','People and the land'] },
];
const guides = id => chapters.filter(item => item.anchor === '#' + id && item.id !== 'climate');
const river = chapters.find(item => item.id === 'river');
</script>

<template>
  <article class="geography">
    <header class="hero" :aria-label="t('地理风光', 'Landscapes')">
      <picture>
        <source media="(max-width: 480px) and (min-resolution: 1.5dppx)"
          :srcset="'/images/geography/' + scene.image + '-portrait.webp'" />
        <img class="panorama" :src="'/images/geography/' + scene.image + '.webp'"
          :srcset="'/images/geography/' + scene.image + '-960.webp 960w, /images/geography/' + scene.image + '.webp 1920w'"
          sizes="(max-width: 680px) 800px, 100vw" :alt="t(...scene.alt)" fetchpriority="high" />
      </picture>
      <div class="container cover">
        <div class="intro">
          <p class="kicker" lang="en">
            <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="12"/><path d="M16 0v6m0 20v6M0 16h6m20 0h6M22 9l-4 9-9 5 5-10zM14 13l4 5"/>
            </svg>
            {{ t('Geography', 'Field Atlas') }}
          </p>
          <h1 :class="{ english: i18n.isEn }">{{ t('地理', 'Geography') }}</h1>
          <p class="lead">{{ t('从山川到城市，探索自然与人如何共同塑造地表。', 'From mountains to cities, discover how nature and people shape the land.') }}</p>
          <RouterLink class="start" to="#world">
            {{ t('开始探索', 'Explore topics') }}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
          </RouterLink>
          <RouterLink class="lab-link" :to="{ name: 'geography-water-cycle' }">{{ t('地球水循环', 'Water cycle') }} →</RouterLink>
        </div>
        <div class="controls">
          <div class="steps">
            <span>0{{ index + 1 }}</span>
            <button v-for="(item, i) in landscapes" :key="item.image" :aria-label="t(...item.title)"
              :aria-pressed="i === index" @click="index = i"></button>
            <span>0{{ landscapes.length }}</span>
          </div>
          <p class="caption" aria-live="polite">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
            </svg>
            {{ t(...scene.title) }}
          </p>
          <button v-for="d in [-1, 1]" :key="d" class="circle" :aria-label="d < 0 ? t('上一张', 'Previous') : t('下一张', 'Next')" @click="step(d)">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" :style="{ transform: d < 0 ? 'rotate(180deg)' : '' }">
              <path d="M3 12h17m-7-7 7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <section id="world" class="island-feature" aria-labelledby="world-title">
      <div class="container feature-layout">
        <div class="feature-copy">
          <p class="eyebrow">{{ t('三维互动 · 经纬网','Interactive globe') }}</p>
          <h2 id="world-title">{{ t(...earth.title) }}</h2>
          <p class="summary">{{ t(...earth.intro) }}</p>
          <RouterLink class="entry" :to="{name:'geography-earth'}">{{ t(...earth.action) }} →</RouterLink>
        </div>
        <img class="planet" width="720" height="405" src="/images/cosmos/bodies/earth-720.webp" loading="lazy" :alt="t(...earth.alt)" />
      </div>
    </section>
    <template v-for="group in groups" :key="group.id">
      <section :id="group.id" class="fieldwork">
        <div class="container">
          <p class="eyebrow">{{ t(...group.caption) }}</p>
          <h2>{{ t(...group.title) }}</h2>
          <div class="guides">
            <RouterLink v-for="guide in guides(group.id)" :key="guide.id" class="guide" :to="{ name: 'geography-' + guide.id }">
              <div class="photo">
                <EarthLayers v-if="guide.id === 'geology'" />
                <ResponsiveImage v-else :srcset="guideImages(guide.image)" sizes="(max-width: 760px) 92vw, (max-width: 1240px) 30vw, 368px"
                  :src="'/images/geography/' + guide.image + '.webp'" width="900" height="600"
                  loading="lazy" decoding="async" :alt="t(...guide.alt)" />
              </div>
              <h3>{{ t(...guide.title) }}</h3>
              <p class="summary">{{ t(...guide.intro) }}</p>
              <span class="more">{{ t(...guide.action) }} <span aria-hidden="true">→</span></span>
            </RouterLink>
          </div>
          <RouterLink v-if="group.id === 'fieldwork'" class="more climate-link" :to="{ name:'geography-climate' }">
            {{ t('读懂气候图 · 比较三种气候','Climate charts · Compare three climates') }} →
          </RouterLink>
        </div>
      </section>
      <section v-if="group.id === 'fieldwork'" id="atlas" class="island-feature" aria-labelledby="island-title">
        <div class="container feature-layout">
          <div class="feature-copy">
            <p class="eyebrow">{{ t('三维互动 · 山海剖面', '3D landscape') }}</p>
            <h2 id="island-title">{{ t(...water.title) }}</h2>
            <p class="summary">{{ t(...water.intro) }}</p>
            <RouterLink class="entry" :to="{ name: 'geography-water-cycle' }">
              {{ t(...water.action) }} <span aria-hidden="true">→</span>
            </RouterLink>
            <RouterLink class="more related" :to="{ name: 'geography-river' }">{{ t(...river.title) }} →</RouterLink>
          </div>
          <div class="model">
            <svg class="contours" viewBox="-360 -300 720 600" aria-hidden="true">
              <path v-for="i in 26" :key="i" :transform="'scale(' + (.42 + i*.045) + ') rotate(' + (i*.95) + ')'"
                d="M-240-70C-240-200-110-150-30-203S107-207 190-139 320-10 257 93 93 132 38 182-96 205-142 149-269 124-241 25Q-234-6-240-70Z"/>
            </svg>
            <WaterCycle preview />
          </div>
        </div>
      </section>

    </template>
  </article>
</template>

<style scoped>
.geography {
  --cream: #fffaf0;
  overflow: clip;
}
.hero svg, .contours {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linejoin: round;
  stroke-linecap: round;
}
button {
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
}
.hero {
  position: relative;
  isolation: isolate;
  color: white;
  background: var(--geo);
}
.panorama, .hero::before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.hero::before {
  content: '';
  z-index: -1;
  background: linear-gradient(90deg, rgb(5 36 28 / 75%), transparent 71%),
    linear-gradient(0deg, var(--geo), transparent 35%);
}
.cover {
  min-height: clamp(510px, 70svh, 790px);
  display: flex;
  flex-direction: column;
  padding-block: 54px 30px;
}
.intro { margin-block: auto; padding-bottom: 38px; }
.kicker, .controls, .steps, .caption {
  display: flex;
  align-items: center;
}
.kicker {
  gap: 14px;
  color: #ffe3a6;
  text-transform: uppercase;
  font-size: 14px;
  letter-spacing: .28em;
  font-weight: 600;
}
.kicker svg { stroke-width: 1.4; }
h1 {
  font-size: clamp(82px, 8.1vw, 124px);
  letter-spacing: .09em;
  margin: 15px 0 21px;
}
h1.english { font-size: clamp(52px, 8vw, 112px); letter-spacing: -.04em; }
.lead {
  font-size: clamp(17px, 1.45vw, 21px);
  max-width: 44ch;
  text-shadow: 0 1px 6px #13221e;
}
.start {
  display: inline-flex;
  gap: 22px;
  align-items: center;
  padding: 12px 24px;
  margin-top: 32px;
  background: var(--sand);
  color: var(--geo-dark);
  font-size: 15px;
  font-weight: 600;
  border-radius: 30px;
  transition: background .2s;
}
.start:hover { background: #ffe3a6; }
.controls { gap: 12px; }
.steps { gap: 5px; font-size: 13px; font-variant-numeric: tabular-nums; }
.steps span:first-child { margin-right: 9px; }
.steps span:last-child { margin-left: 9px; color: #ddd; }
.steps button { width: clamp(34px, 4vw, 56px); height: 44px; }
.steps button::after {
  content: '';
  display: block;
  background: #ffffff65;
  height: 3px;
}
.steps button[aria-pressed=true]::after, .steps button:hover::after { background: #ffe3a6; }
.caption { margin: 0 14px 0 auto; gap: 8px; font-size: 14px; letter-spacing: .05em; }
.circle {
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  color: white;
  background: #22221f35;
  border: 1px solid #ffffffaa;
  transition: background .2s, color .2s;
}
.circle:hover { background: var(--sand); color: var(--geo-dark); }
.lab-link { display: inline-block; margin-left: 22px; padding: 10px 0; font-size: 15px; text-shadow: 0 1px 5px #222; }
.lab-link:hover { text-decoration: underline; text-underline-offset: 5px; }
@media (max-width: 760px) {
  .lab-link { margin-left: 10px; font-size: 14px; }
  .start { gap: 10px; padding-inline: 16px; }
  .cover { min-height: clamp(490px, 67svh, 600px); padding-block: 40px 20px; }
  .intro { padding-bottom: 20px; }
  .lead { max-width: 17em; text-wrap: balance; }
  .controls { display: grid; grid-template-columns: 1fr auto auto; gap: 6px 10px; }
  .caption { grid-row: 1; grid-column: 1 / -1; margin: 0; font-size: 13px; }
  .hero::before { background: linear-gradient(90deg, #071e1da8, #071e1d22), linear-gradient(0deg, var(--geo), transparent 55%); }
}
@media (max-width: 375px) {
  h1.english { font-size: 46px; }
}

#atlas, #fieldwork, #world, #society { scroll-margin-top: var(--header-height); }
.island-feature {
  background: radial-gradient(ellipse at 71% 58%, var(--geo-glow) 0%, transparent 44%);
  overflow: hidden;
}
.feature-layout {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 5%;
  align-items: center;
  padding-block: clamp(48px, 6vw, 100px);
}
.model { position: relative; min-width: 0; }
@media (min-width: 761px) {
  #atlas .feature-layout { grid-template-columns: 2fr 3fr; }
}
.contours {
  pointer-events: none;
  position: absolute;
  inset: -10% -15%;
  width: 130%;
  max-width: none;
  height: 120%;
  color: #c1eaba;
  stroke-width: 1;
  opacity: .21;
  mask-image: radial-gradient(ellipse, black 34%, transparent 72%);
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 16px;
  color: var(--sand);
  letter-spacing: .16em;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
}
.eyebrow::before { content: ''; width: 42px; height: 1px; background: currentColor; }
h2 { margin-top: 20px; font-size: clamp(36px, 4.2vw, 66px); line-height: 1.25; }
.summary { margin-top: 22px; color: var(--mist); line-height: 1.95; font-size: clamp(16px,1.35vw,19px); }
.entry, .more {
  display: inline-flex;
  align-items: center;
  gap: 24px;
  font-size: 15px;
  font-weight: 600;
  color: var(--sand);
}
.entry {
  border: 1px solid currentColor;
  border-radius: 32px;
  padding: 10px 24px;
  margin-top: 32px;
  transition: background .25s, color .25s;
}
.feature-layout { position: relative; }
.entry::after { content: ''; position: absolute; inset: 0; z-index: 1; }
.entry:hover { color: var(--geo); background: var(--sand); border-color: var(--sand); }
.more span, .entry span { font-size: 21px; line-height: 1; }
.fieldwork { padding-block: clamp(60px, 7.5vw, 130px); }
.fieldwork { background: var(--geo-light); }
.guides {
  display: grid;
  gap: clamp(22px,2.6vw,44px);
  grid-template-columns: repeat(3, minmax(0,1fr));
  margin-top: clamp(28px, 4vw, 52px);
}
.guide { display: flex; flex-direction: column; }
.photo { border-radius: 5px; overflow: hidden; }
.photo :deep(img) { width: 100%; height: auto; aspect-ratio: 1.42; object-fit: cover; transition: transform .7s var(--ease); }
.guide:hover :deep(img) { transform: scale(1.05); }
.guide:hover .more { text-decoration: underline; text-underline-offset: 5px; }
h3 { margin-top: 26px; font-size: clamp(26px, 2.3vw, 36px); line-height: 1.25; }
.guide p { font-size: 16px; margin: 15px 0 22px; }
.more { margin-top: auto; }
.planet { width: 100%; height: auto; mix-blend-mode: screen; transform: scale(1.23); }
.photo svg { width: 100%; aspect-ratio: 1.42; background: #092c27; }
.related { margin: 24px 0 0 18px; }
.climate-link { margin-top: 36px; padding-top: 22px; border-top: 1px solid #ffffff38; width: 100%; }
#atlas .entry::after { content: none; }
@media (max-width: 760px) {
  .feature-layout, .guides { grid-template-columns: 1fr; gap: 24px; }
  .model { width: min(100%, 620px); margin: auto; }
  .island-feature { background: radial-gradient(ellipse at 50% 70%, var(--geo-glow), transparent 50%); }
  .guides { gap: 48px; }
  h3 { margin-top: 20px; }
  .guide p { margin-block: 10px 14px; }
  .entry { margin-top: 20px; }
  .eyebrow { font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .guide:hover :deep(img) { transform: none; }
}
</style>
