<script setup>
import DiscoveryIcon from '@/components/deco/DiscoveryIcon.vue';
import { localName } from '@/data/taxonomy';
import { useI18n } from '@/stores/i18n';

defineProps({ topic: { type: Object, required: true } });

const i18n = useI18n();
</script>

<template>
  <article class="container discovery">
    <header class="intro">
      <DiscoveryIcon :topic="topic" class="hero-icon" />
      <div>
        <p class="category">{{ i18n.t('discovery.category') }}</p>
        <h1 :style="{ color: topic.color }">{{ localName(topic, i18n.isEn) }}</h1>
        <p class="description">{{ i18n.isEn ? topic.descriptionEn : topic.description }}</p>
      </div>
    </header>

    <section class="questions" aria-labelledby="observation-title">
      <h2 id="observation-title">{{ i18n.t('discovery.observations') }}</h2>
      <ul>
        <li v-for="question in topic.questions" :key="question.zh">{{ i18n.isEn ? question.en : question.zh }}</li>
      </ul>
    </section>
  </article>
</template>

<style scoped>
.discovery {
  padding-block-start: clamp(44px, 9vw, 104px);
}
.intro {
  display: flex;
  align-items: center;
  gap: clamp(18px, 4vw, 42px);
}
.hero-icon {
  --discovery-icon-size: clamp(72px, 14vw, 136px);
}
.category {
  color: var(--ink-2);
  font-size: 14px;
}
h1 {
  font-family: var(--font-serif-cn);
  font-size: clamp(38px, 7vw, 76px);
  font-weight: 700;
  margin-top: 6px;
}
.description {
  max-width: 54ch;
  margin-top: 12px;
  color: var(--ink-2);
}
.questions {
  max-width: 640px;
  margin-top: 48px;
  padding-top: 22px;
  border-top: 1px solid var(--rule-strong);
}
.questions h2 {
  font-family: var(--font-serif-cn);
  font-size: 20px;
}
.questions ul {
  padding-left: 1.3em;
  color: var(--ink-2);
}
.questions li + li {
  margin-top: 8px;
}
@media (max-width: 560px) {
  .intro {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
