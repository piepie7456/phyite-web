<script setup>
import { useI18n } from '@/stores/i18n';
import { ecologyChapters } from '@/data/ecology-chapters';

const i18n = useI18n();
const year = new Date().getFullYear();
</script>

<template>
  <footer class="ecology-footer">
    <div class="container">
      <nav :aria-label="i18n.isEn ? 'Ecology links' : '生态专题链接'">
        <RouterLink class="brand" :to="{name:'discovery-ecology'}">
          <img src="/logo/phyite-mark.svg" width="38" height="38" alt="PhyitE" />
          {{ i18n.isEn ? 'Ecology' : '生态' }}
        </RouterLink>
        <RouterLink v-for="item in ecologyChapters" :key="item.id" :to="{name:'ecology-'+item.id}">
          {{ item.title[i18n.isEn ? 1 : 0] }}
        </RouterLink>
        <a class="top" href="#main">{{ i18n.isEn ? 'Back to top' : '回到顶部' }} ↑</a>
      </nav>
      <div class="credit">
        <span>© {{ year }} PhyitE · phyite.cn</span>
        <span>{{ i18n.isEn ? 'Nature illustrations and wildlife scenes generated with AI' : '自然插画与动物场景由 AI 生成' }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer { background: #0e1c14; color: var(--lichen); border-top: 1px solid #deedcf30; }
nav, .credit { display: flex; gap: 8px 32px; align-items: center; flex-wrap: wrap; }
nav { padding-block: 26px; font-size: 15px; }
a { display: inline-flex; align-items: center; min-height: 44px; }
.brand { color: var(--dew); font: 600 24px var(--font-display); gap: 12px; margin-right: auto; }
.brand img { filter: brightness(0) invert(1); }
.top, a:hover { color: var(--leaf); }
.credit { border-top: 1px solid #deedcf30; padding-block: 20px; font-size: 13px; justify-content: space-between; }
@media(max-width: 720px) {
  nav { display: grid; grid-template-columns: repeat(2,1fr); gap: 0 12px; }
  .brand { grid-column: 1 / -1; margin-bottom: 12px; }
}
</style>
