<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { solarViews } from '@/data/solar-system';
import { useI18n } from '@/stores/i18n';

const route = useRoute();
const i18n = useI18n();
const frameSrc = computed(() => {
  const requested = route.query.view;
  const view = solarViews.includes(requested) ? requested : solarViews[0];
  return `/simulations/solar-system.html?view=${view}`;
});
</script>

<template>
  <section class="viewer" aria-labelledby="solar-viewer-title">
    <header class="viewer-bar">
      <a class="back" href="/discover/cosmos#cosmos-solar-system">
        <span aria-hidden="true">←</span> {{ i18n.t('cosmos.solar.backToCosmos') }}
      </a>
      <h1 id="solar-viewer-title">{{ i18n.t('cosmos.solar.viewerTitle') }}</h1>
    </header>
    <iframe
      :src="frameSrc"
      :title="i18n.t('cosmos.solar.viewerTitle')"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      allowfullscreen
    />
  </section>
</template>

<style scoped>
.viewer {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background: #030508;
}
.viewer-bar {
  display: flex;
  min-height: 48px;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0 clamp(14px, 3vw, 42px);
  border-block-end: 1px solid var(--rule);
  background: var(--paper);
}
h1 {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  text-align: end;
}
.back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  color: var(--ink-2);
  font-size: 13px;
}
.back:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
iframe {
  flex: 1 1 0;
  width: 100%;
  min-height: 0;
  border: 0;
  background: #030508;
}
</style>
