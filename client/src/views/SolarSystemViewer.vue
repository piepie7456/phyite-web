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
      <RouterLink class="back" to="/discover/space#space-solar-system">
        <span aria-hidden="true">←</span> {{ i18n.t('cosmos.solar.backToSpace') }}
      </RouterLink>
      <h1 id="solar-viewer-title">{{ i18n.t('cosmos.solar.viewerTitle') }}</h1>
    </header>
    <!--
      allow-same-origin 是必需的：演示页的脚本/贴图/字体放在 /simulations/assets/ 下，
      沙箱文档若是不透明源，CSP 的 'self' 匹配不到自己的同源资源，页面会卡在 LOADING。
      本站是纯静态、无后端、无账号，演示页也只用白名单参数、外链已补 rel="noopener noreferrer"，
      因此接受同源访问换取资源可缓存（复访约 16 KB）。
    -->
    <iframe
      :src="frameSrc"
      :title="i18n.t('cosmos.solar.viewerTitle')"
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      referrerpolicy="no-referrer"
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
