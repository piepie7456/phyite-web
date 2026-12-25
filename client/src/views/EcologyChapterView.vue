<script setup>
import '@/styles/ecology.css';
import { defineAsyncComponent } from 'vue';
import { useI18n } from '@/stores/i18n';
import { ecologyChapters } from '@/data/ecology-chapters';

const props = defineProps({ chapter: { type: Object, required: true } });
const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const activities = {
  'soil-island': () => import('@/components/SoilIsland.vue'),
  habitats: () => import('@/components/HabitatAtlas.vue'),
  'field-notes': () => import('@/components/EcologyWalk.vue'),
};
const Activity = defineAsyncComponent(activities[props.chapter.id]);
const index = ecologyChapters.indexOf(props.chapter);
const next = ecologyChapters[(index + 1) % ecologyChapters.length];
</script>

<template>
  <article class="study">
    <div class="container">
      <nav :aria-label="t('生态专题目录', 'Ecology chapters')">
        <RouterLink class="back" :to="{ name: 'discovery-ecology' }">← {{ t('生态首页', 'Ecology home') }}</RouterLink>
        <div class="chapters">
          <RouterLink v-for="item in ecologyChapters" :key="item.id" :to="{ name: 'ecology-' + item.id }">
            {{ t(...item.title) }}
          </RouterLink>
        </div>
      </nav>
      <header>
        <h1>{{ t(...chapter.title) }}</h1>
        <p>{{ t(...chapter.intro) }}</p>
      </header>
      <div class="activity" :id="chapter.id === 'habitats' ? 'atlas' : chapter.id">
        <Activity />
      </div>
      <div class="continue">
        <RouterLink :to="{ name: 'discovery-ecology', hash: '#eco-' + chapter.id }">
          ← {{ t('返回专题', 'Back to ecology') }}
        </RouterLink>
        <RouterLink :to="{ name: 'ecology-' + next.id }">{{ t(...next.title) }} →</RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.study {
  --pine: #204f39;
  --cream: #fffdf4;
  --moss: #536c4f;
  background: radial-gradient(ellipse 70% 480px at 74% 0%,#345031,transparent), var(--forest);
  isolation: isolate;
  overflow: hidden;
  padding-block: 26px 48px;
}
nav, .chapters, .continue { display: flex; align-items: center; gap: 24px; }
nav, .continue { justify-content: space-between; }
nav { font-size: 15px; color: var(--lichen); }
a { display: inline-flex; align-items: center; min-height: 44px; }
nav a[aria-current], nav a:hover, .back { color: var(--leaf); }
nav a[aria-current] { text-decoration: underline; text-underline-offset: 8px; }
header { margin: 25px 0 32px; }
h1 { font-size: clamp(38px,4vw,58px); font-weight: 700; }
p { color: #deead6; margin-top: 14px; max-width: 72ch; }
.activity { color: var(--pine); min-height: 360px; position: relative; scroll-margin-top: calc(var(--header-height) + 15px); }
.activity::before { content:''; position: absolute; inset: 92px -100vw -240px; z-index: -1; background: #eff1e5; }
.continue { border-top: 1px solid #29432842; margin-top: 38px; padding-top: 16px; font-weight: 600; color: var(--pine); }
.continue a:hover { text-decoration: underline; }
@media (max-width: 700px) {
  .study { padding-block: 6px 22px; }
  nav { flex-wrap: wrap; gap: 0; font-size: 14px; }
  .chapters { width: 100%; justify-content: space-between; gap: 6px; border-block: 1px solid #deedcf30; }
  header { margin: 24px 0; }
  p { font-size: 15px; }
  .continue { font-size: 14px; gap: 10px; }
}
</style>
