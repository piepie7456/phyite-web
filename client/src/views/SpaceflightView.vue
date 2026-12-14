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
    <h1>{{ i18n.t('cosmos.flightTitle') }}</h1>
    <SpaceflightStory />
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
h1 {
  margin-block: clamp(24px, 3vw, 48px);
  font-size: clamp(34px, 4.6vw, 66px);
}
</style>
