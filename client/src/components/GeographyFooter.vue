<script setup>
import { geographyChapters } from '@/data/geography-chapters';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
</script>

<template>
  <footer class="atlas-footer">
    <div class="container">
      <nav :aria-label="t('地理专题导航', 'Geography navigation')">
        <RouterLink class="atlas-brand" :to="{ name: 'discovery-geography' }">
          <img src="/icons/discovery/geology.svg" width="34" height="34" alt="" loading="lazy"/>
          {{ t('地理', 'Geography') }}
        </RouterLink>
        <RouterLink v-for="item in geographyChapters" :key="item.id" :to="{ name: 'geography-' + item.id }">
          {{ t(...item.title) }}
        </RouterLink>
      </nav>
      <div class="credit">
        <RouterLink to="/">© {{ new Date().getFullYear() }} PhyitE · phyite.cn</RouterLink>
        <a href="#main">{{ t('回到顶部', 'Back to top') }} ↑</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.atlas-footer { background: var(--geo-dark); color: var(--mist); border-top: 1px solid #ffffff24; }
nav, .credit { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 28px; }
nav { padding-block: 30px; }
a { display: inline-flex; align-items: center; min-height: 44px; }
.atlas-brand { margin-right: auto; gap: 14px; font: 600 26px var(--font-display); color: var(--cream, #fffaf0); }
.atlas-brand img { filter: brightness(0) invert(1); }
a:hover, .router-link-exact-active { color: var(--sand); }
.credit { justify-content: space-between; border-top: 1px solid #ffffff24; padding-block: 12px 24px; font-size: 13px; }
nav { display:grid; grid-template-columns:repeat(5,1fr); font-size:14px; }
.atlas-brand { grid-column:1/-1; }
@media (max-width: 960px) {
  nav { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; font-size: 14px; }
  .atlas-brand { grid-column: 1/-1; margin-bottom: 10px; }
}
</style>
