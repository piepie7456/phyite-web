<script setup>
import SiteHeader from '@/components/SiteHeader.vue';
import SiteFooter from '@/components/SiteFooter.vue';
import { useRoute } from 'vue-router';
import { computed, defineAsyncComponent, watch } from 'vue';
import { useI18n } from '@/stores/i18n';
import { applyRouteMeta } from '@/utils/seo';

const route = useRoute();
const i18n = useI18n();
const isCosmos = computed(() => route.name === 'discovery-space');
const isSolarViewer = computed(() => route.name === 'space-solar-viewer');
const isCosmosTheme = computed(() => isCosmos.value || route.name?.startsWith('space-'));
const GeographyFooter = defineAsyncComponent(() => import('@/components/GeographyFooter.vue'));
const CosmosFooter = defineAsyncComponent(() => import('@/components/CosmosFooter.vue'));
const OceanFooter = defineAsyncComponent(() => import('@/components/OceanFooter.vue'));
const EcologyFooter = defineAsyncComponent(() => import('@/components/EcologyFooter.vue'));
const theme = computed(() => ({
  'cosmos-theme': isCosmosTheme.value,
  'geo-theme': route.meta.geography,
  'ocean-theme': route.meta.ocean,
  'eco-theme': route.meta.ecology,
}));

// 语言切换时，用路由 meta 刷新标题与描述（自设元信息的页面由其 watchEffect 处理）
watch(() => i18n.locale, () => {
  applyRouteMeta(route.meta, route.path, i18n.isEn);
});
</script>

<template>
  <a class="skip-link" href="#main">{{ i18n.t('a11y.skip') }}</a>
  <SiteHeader v-if="!isSolarViewer" :cosmos="isCosmosTheme" :class="theme" />
  <main id="main" tabindex="-1" :class="theme">
    <RouterView v-slot="{ Component, route: r }">
      <component :is="Component" :key="r.path" />
    </RouterView>
  </main>
  <CosmosFooter v-if="isCosmos" class="cosmos-theme" />
  <GeographyFooter v-else-if="route.meta.geography" class="geo-theme" />
  <OceanFooter v-else-if="route.meta.ocean" class="ocean-theme" />
  <EcologyFooter v-else-if="route.meta.ecology" class="eco-theme" />
  <SiteFooter v-else-if="route.name && !isCosmosTheme" :class="theme" :style="route.name === 'home' ? { '--footer-gap': '0px' } : undefined" />
</template>

<style>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
main {
  flex: 1;
}
.cosmos-theme {
  --paper: #020406;
  --paper-2: #070b11;
  --card: #080c12;
  --ink: #f4f6f8;
  --ink-2: #a5afbb;
  --ink-3: #8a96a3;
  --rule: rgba(255, 255, 255, 0.16);
  --rule-strong: rgba(255, 255, 255, 0.38);
  --math: #fc3d21;
  --physics: #83bcff;
  --chemistry: #cfb0f8;
  --biology: #91d9b9;
  --gold: #fc3d21;
  --shadow-lift: 0 18px 40px rgba(0, 0, 0, 0.42);
  color: var(--ink);
  background-color: var(--paper);
}
/* 跳转链接把焦点移到主内容区时不绘制整块焦点框 */
main:focus {
  outline: none;
}
</style>
