<script setup>
import '@/styles/ocean.css';
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { oceanChapters } from '@/data/ocean-chapters';
import { observations, zones } from '@/data/ocean';
import OceanLab from '@/components/OceanLab.vue';
import OceanDive from '@/components/OceanDive.vue';

const props = defineProps({ chapter: { type: Object, required: true } });
const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const index = oceanChapters.findIndex(item => item.id === props.chapter.id);
const next = oceanChapters[index + 1];
const observation = observations[props.chapter.id];
const selected = ref(0);
const zone = computed(() => zones[selected.value]);
</script>

<template>
  <article class="container">
    <header>
      <RouterLink class="home" :to="{ name: 'discovery-ocean', hash: '#' + (chapter.image ? chapter.id : 'lab') }">
        ← {{ t('海洋专题', 'Ocean home') }}
      </RouterLink>
      <div class="title">
        <div>
          <p class="ocean-caption">{{ String(index + 1).padStart(2, '0') }} / {{ String(oceanChapters.length).padStart(2, '0') }}</p>
          <h1>{{ t(...chapter.name) }}</h1>
          <p>{{ t(...chapter.intro) }}</p>
        </div>
        <img v-if="!chapter.image" :srcset="'/images/ocean/' + chapter.id + '-480.webp 480w, /images/ocean/' + chapter.id + '.webp 800w'"
          sizes="(max-width: 720px) 92vw, 45vw" :src="'/images/ocean/' + chapter.id + '.webp'" :alt="t(...chapter.alt)" width="800" height="394" />
        <img v-else :src="'/images/ocean/' + chapter.image + '-1024.webp'" :alt="t(...chapter.alt)" :class="chapter.id" />
      </div>
    </header>

    <OceanDive v-if="chapter.id === 'dive'" />
    <section v-else-if="chapter.id === 'zones'" class="zones" :aria-label="t('按深度探索', 'Explore by depth')">
      <div class="scale">
        <button v-for="(item, i) in zones" :key="item.id" :aria-pressed="selected === i" @click="selected = i">
          {{ t(...item.name) }} <small>{{ item.range }}</small>
        </button>
      </div>
      <div class="scene" aria-live="polite">
        <img :src="'/images/ocean/' + zone.id + '.webp'" :alt="t(...zone.alt)"
          :srcset="'/images/ocean/' + zone.id + '-1024.webp 1024w, /images/ocean/' + zone.id + '.webp 1983w'"
          sizes="(max-width: 720px) 650px, (max-width: 1200px) 100vw, 1150px" />
        <div>
          <h2>{{ t(...zone.name) }}</h2>
          <p>{{ t(...zone.description) }}</p>
        </div>
      </div>
    </section>
    <OceanLab v-else :id="chapter.id" />

    <section class="observe">
      <h2>{{ t('观察与思考', 'Think it through') }}</h2>
      <p>{{ t(...observation.task) }}</p>
      <details>
        <summary>{{ t('查看解析', 'Show explanation') }}</summary>
        <p>{{ t(...observation.answer) }}</p>
      </details>
    </section>
    <nav>
      <a :href="'https://oceanservice.noaa.gov/' + observation.source" target="_blank" rel="noopener noreferrer">
        {{ t('延伸阅读', 'Further reading') }} · NOAA ↗
      </a>
      <RouterLink v-if="next" class="space-button" :to="{ name: 'ocean-' + next.id }">
        {{ t('下一节', 'Next') }} · {{ t(...next.name) }} <span aria-hidden="true">→</span>
      </RouterLink>
      <RouterLink v-else class="space-button" :to="{ name: 'discovery-ocean' }">{{ t('返回海洋专题', 'Back to Ocean') }} <span aria-hidden="true">↑</span></RouterLink>
    </nav>
  </article>
</template>

<style scoped>
article { padding-block: 32px 70px; }
.home, summary { color: var(--sea); cursor: pointer; }
.home:hover, nav a:first-child:hover { text-decoration: underline; }
.title { display: grid; grid-template-columns: 1fr 1fr; gap: 7%; align-items: center; margin: 26px 0 48px; }
.title img { width: 100%; height: auto; aspect-ratio: 2 / 1; object-fit: cover; }
.title .dive { object-position: left; }
.title .zones { object-position: right; }
h1 { font-size: clamp(46px, 5vw, 78px); margin: 12px 0 18px; }
h2 { font-size: clamp(25px, 2.5vw, 36px); margin-bottom: 15px; }
p { color: var(--ink-2); font-size: 17px; line-height: 1.9; }
section.zones { padding-top: 10px; }
.scale { display: grid; grid-template-columns: repeat(3,1fr); }
.scale button {
  position: relative; border: 0; border-top: 1px solid var(--rule-strong); padding: 20px 0; cursor: pointer;
  text-align: left; font-weight: 600; color: var(--ink-2);
  background: repeating-linear-gradient(90deg, var(--rule-strong) 0 1px, transparent 1px 12px) left top / 100% 6px no-repeat;
}
.scale button::before {
  content: ''; position: absolute; left: 0; top: -5px; width: 9px; height: 9px; border-radius: 50%;
  background: currentColor; box-shadow: 0 0 0 3px var(--paper);
}
.scale button:is(:hover,[aria-pressed=true]) { color: var(--sea); border-color: currentColor; }
.scale button[aria-pressed=true]::before { box-shadow: 0 0 0 4px var(--paper), 0 0 0 5px; }
.scale small { margin-left: 10px; }
.scene { position: relative; isolation: isolate; display: flex; align-items: center; min-height: clamp(360px, 40vw, 480px); }
.scene img { position: absolute; z-index: -1; width: 100%; height: 100%; object-fit: cover; object-position: 29% center; }
.scene div { width: 43%; padding: 4%; }
.scene p { color: var(--ink); text-shadow: 0 1px 6px #021320; }
.observe { margin-top: 52px; padding: 36px 0; border-block: 1px solid var(--rule); }
summary { width: fit-content; padding: 12px 0; }
nav { margin-top: 36px; color: var(--ink-2); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 24px; }
@media (max-width: 720px) {
  .title { grid-template-columns: 1fr; gap: 22px; margin-bottom: 28px; }
  .title img { max-height: 220px; }
  .title .zones { display: none; }
  .scale small { display: block; font-size: 11px; margin: 3px 0 0; }
  .scene { display: block; background: var(--card); min-height: 0; }
  .scene img { position: static; height: 54vw; object-position: 71% center; }
  .scene div { width: 100%; padding: 22px; }
  p { font-size: 16px; }
}
</style>
