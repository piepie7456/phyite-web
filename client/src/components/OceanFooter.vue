<script setup>
import { oceanChapters } from '@/data/ocean-chapters';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
</script>

<template>
  <footer>
    <div class="container">
      <nav :aria-label="t('海洋专题导航', 'Ocean navigation')">
        <RouterLink :to="{ name: 'discovery-ocean' }">{{ t('海洋专题', 'Ocean home') }}</RouterLink>
        <RouterLink v-for="chapter in oceanChapters" :key="chapter.id" :to="{ name: 'ocean-' + chapter.id }">
          {{ t(...chapter.name) }}
        </RouterLink>
      </nav>
      <div class="foot">
        <span>© {{ new Date().getFullYear() }} PhyitE</span>
        <span>{{ t('海洋场景与插图由 AI 生成，供教学示意。', 'AI-generated imagery for educational illustration.') }}</span>
        <a href="#main">{{ t('回到顶部', 'Back to top') }} ↑</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer { border-top: 1px solid var(--rule); }
nav, .foot { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 28px; }
nav { padding-block: 30px; font-size: 15px; }
nav a:first-child { margin-right: auto; font: 600 24px var(--font-display); }
a:is(.router-link-exact-active, :hover) { color: var(--sea); }
.foot { border-top: 1px solid var(--rule); padding-block: 24px 40px; font-size: 13px; color: var(--ink-3); }
.foot a { margin-left: auto; }
@media (max-width: 780px) {
  nav a:first-child { width: 100%; }
  .foot span:nth-child(2) { order: 3; width: 100%; }
  nav { gap: 10px 20px; }
}
</style>
