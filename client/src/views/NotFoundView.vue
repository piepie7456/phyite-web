<script setup>
import { useI18n } from '@/stores/i18n';
import MathText from '@/components/MathText.vue';
const i18n = useI18n();
</script>

<template>
  <div class="nf container">
    <p class="code">4<span>0</span>4</p>
    <h1>{{ i18n.t('notfound.h1') }}</h1>
    <p class="hand"><MathText :text="i18n.t('notfound.hand')" /></p>
    <RouterLink to="/explore" class="btn btn-primary">{{ i18n.t('notfound.back') }}</RouterLink>
  </div>
</template>

<style scoped>
.nf {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: 90px;
  gap: 14px;
}
.code {
  font-family: var(--font-display);
  font-size: clamp(120px, 20vw, 220px);
  font-weight: 600;
  line-height: 0.9;
}
.code span {
  color: var(--math);
  font-style: italic;
}
h1 {
  font-family: var(--font-serif-cn);
  font-size: 26px;
}
.hand {
  font-size: 26px;
  color: var(--ink-3);
  margin-bottom: 18px;
}
</style>
