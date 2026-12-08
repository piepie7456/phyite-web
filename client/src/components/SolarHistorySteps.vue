<script setup>
import SolarHistoryDiagram from '@/components/SolarHistoryDiagram.vue';
import { useI18n } from '@/stores/i18n';

defineProps({
  steps: { type: Array, required: true },
});

const i18n = useI18n();
const local = (text) => (i18n.isEn ? text.en : text.zh);
</script>

<template>
  <ol class="steps" role="list">
    <li v-for="step in steps" :key="step.scene" class="step">
      <div class="step-copy">
        <p class="step-era">{{ local(step.era) }}</p>
        <h3>{{ local(step.title) }}</h3>
        <p class="step-text">{{ local(step.text) }}</p>
        <p v-if="step.explains" class="step-notes">
          <span>{{ i18n.t('cosmos.history.explains') }}</span> {{ local(step.explains) }}
        </p>
        <p v-if="step.struggles" class="step-notes">
          <span>{{ i18n.t('cosmos.history.struggles') }}</span> {{ local(step.struggles) }}
        </p>
      </div>
      <SolarHistoryDiagram class="step-figure" :scene="step.scene" />
    </li>
  </ol>
</template>

<style scoped>
.steps {
  width: min(1180px, calc(100% - 2 * var(--gutter)));
  margin: clamp(32px, 5vw, 64px) auto;
  padding: 0;
  list-style: none;
}
.step {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: clamp(16px, 4vw, 56px);
  padding-block: clamp(24px, 3.6vw, 48px);
}
.step + .step {
  border-block-start: 1px solid var(--rule);
}
.step:first-child {
  padding-block-start: 0;
}
.step:last-child {
  padding-block-end: 0;
}
.step-era {
  margin: 0 0 6px;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .08em;
}
.step h3 {
  margin: 0 0 14px;
  font-family: var(--font-serif-cn);
  font-size: clamp(24px, 2.6vw, 32px);
  font-weight: 700;
  line-height: 1.35;
}
.step-text {
  max-width: 34em;
  margin: 0;
  color: var(--ink-2);
  font-size: clamp(17px, 1.3vw, 18px);
  line-height: 1.95;
}
.step-notes {
  max-width: 34em;
  margin: 14px 0 0;
  color: var(--ink-3);
  font-size: 14px;
  line-height: 1.7;
}
.step-notes span {
  color: var(--history-accent);
  font-weight: 600;
}
.step-figure {
  width: 100%;
  max-width: 560px;
}
@media (min-width: 800px) {
  .step {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
    align-items: center;
  }
}
</style>
