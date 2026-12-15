<script setup>
import SpaceflightStory from '@/components/SpaceflightStory.vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
</script>

<template>
  <article class="container spaceflight">
    <RouterLink class="back" :to="{ name: 'discovery-space', hash: '#space-spaceflight' }">
      ← {{ i18n.t('cosmos.kicker') }}
    </RouterLink>
    <RouterLink class="part" to="/discover/space#space-spaceflight">{{ i18n.isEn ? 'Part 3' : '第三篇' }} · {{ i18n.t('cosmos.courseOrbit') }}</RouterLink>
    <h1>{{ i18n.t('cosmos.flightTitle') }}</h1>
    <SpaceflightStory />
    <footer>
      <RouterLink :to="{ name: 'space-aviation' }">← {{ i18n.t('cosmos.courseAir') }}</RouterLink>
      <RouterLink to="/discover/space#space-spaceflight">{{ i18n.t('cosmos.kicker') }} ↑</RouterLink>
      <RouterLink class="space-button" :to="{ name: 'space-achievements' }">{{ i18n.t('cosmos.achievements.title') }} →</RouterLink>
    </footer>
  </article>
</template>

<style scoped>
.spaceflight {
  --space-text: var(--ink);
  --space-muted: #bcc7d4;
  --space-dim: #9daebe;
  padding-block: clamp(24px, 4vw, 60px) clamp(52px, 7vw, 110px);
}
.back { color: var(--space-muted); }
.back:hover { color: var(--ink); }
.part { display: block; width: fit-content; margin-top: 28px; color: #ff795f; }
footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px; margin-top: 42px; padding-top: 24px; border-top: 1px solid var(--rule); }
h1 {
  margin-block: 8px clamp(24px, 3vw, 48px);
  font-size: clamp(34px, 4.6vw, 66px);
}
</style>
