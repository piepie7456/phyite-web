<script setup>
import '@/styles/geography.css';
import { defineAsyncComponent } from 'vue';
import { geographyChapters } from '@/data/geography-chapters';
import { useI18n } from '@/stores/i18n';

const props = defineProps({ chapter: { type: Object, required: true } });
const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const views = {
  earth: () => import('@/components/GeoGlobe.vue'),
  geology: () => import('@/components/GeoGeology.vue'),
  atmosphere: () => import('@/components/GeoWinds.vue'),
  resources: () => import('@/components/GeoLandUse.vue'),
  human: () => import('@/components/GeoLandUse.vue'),
  'water-cycle': () => import('@/components/WaterCycle.vue'),
  topics: () => import('@/components/GeographyTopics.vue'),
  river: () => import('@/components/RiverJourney.vue'),
  lab: () => import('@/components/GeographyLab.vue'),
  climate: () => import('@/components/ClimateChart.vue'),
};
const content = defineAsyncComponent(views[props.chapter.id]);
const index = geographyChapters.findIndex(item => item.id === props.chapter.id);
const next = geographyChapters[index + 1];
</script>

<template>
  <article class="geo-page" :class="{ basin: chapter.id === 'water-cycle' }">
    <div class="container">
      <header class="page-intro">
        <RouterLink class="back" :to="{ name: 'discovery-geography', hash: chapter.anchor }">
          ← {{ t('地理专题', 'Geography') }}
        </RouterLink>
        <h1>{{ t(...chapter.title) }}</h1>
        <p>{{ t(...chapter.intro) }}</p>
      </header>
      <div :id="chapter.id" class="activity">
        <component :is="content" v-bind="chapter.id === 'human' ? { human:true } : {}" />
      </div>
      <nav :aria-label="t('地理专题目录', 'Geography chapters')">
        <RouterLink class="home" :to="{ name: 'discovery-geography' }">
          ← {{ t('地理首页', 'Geography home') }}
        </RouterLink>
        <RouterLink v-if="next" class="next" :to="{ name: 'geography-' + next.id }">
          {{ t(...next.title) }} →
        </RouterLink>
        <RouterLink v-else class="next" :to="{ name: 'geography-earth' }">
          {{ t('回到地球仪', 'Return to the globe') }} →
        </RouterLink>
      </nav>
    </div>
  </article>
</template>

<style scoped>
.geo-page {
  background: radial-gradient(ellipse at 85% 0%, #1c5342 0%, transparent 58%);
  padding-block: clamp(28px, 4vw, 64px) clamp(38px, 6vw, 88px);
}
.back, .next { color: var(--sand); }
a { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; font-size: 15px; }
a:hover { text-decoration: underline; text-underline-offset: 5px; }
h1 { font-size: clamp(34px, 4vw, 60px); line-height: 1.25; margin: 14px 0; }
.page-intro p {
  max-width: 72ch;
  font-size: clamp(16px, 1.3vw, 19px);
  line-height: 1.85;
  color: var(--mist);
}
.activity { margin-block: clamp(26px, 3vw, 46px); color: var(--ink); }
.activity :deep(.review) { border-color: #efece43d; color: var(--sand); }
.activity :deep(.review p) { color: var(--mist); }
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #ffffff38;
  gap: 22px;
  padding-top: 20px;
}
.next { text-align: right; }
.basin { padding-top: 14px; }
.basin .activity { margin-top: 24px; }
.basin h1 { margin: 0; }
@media (min-width: 900px) {
  .basin .page-intro { display: grid; grid-template-columns: .9fr 1.6fr; gap: 8px 32px; align-items: center; }
  .basin .back { grid-column: 1/-1; justify-self: start; }
  .basin .page-intro p { font-size: 16px; }
}
@media (max-width: 899px) {
  .basin h1 { margin-bottom: 12px; }
  .basin .page-intro p { font-size: 15px; }
}
@media (max-width: 480px) {
  nav a { font-size: 14px; }
  .geo-page { padding-top: 18px; }
}
</style>
