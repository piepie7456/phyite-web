<script setup>
import { useI18n } from '@/stores/i18n';
import { debate } from '@/data/solar-history';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.history.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);

function statusOf(model, index) {
  const seen = debate.events.slice(0, index + 1);
  if (seen.some((event) => event.rulesOut.includes(model.id))) return 'excluded';
  if (seen.some((event) => event.challenges.includes(model.id))) return 'challenged';
  return model.year <= debate.events[index].year ? 'alive' : 'notYet';
}

function warBoard(index) {
  return debate.models.map((model) => ({
    id: model.id,
    title: local(model.title),
    status: t(`status.${statusOf(model, index)}`),
  }));
}
</script>

<template>
  <div class="debate">
    <p class="lede">{{ local(debate.hook) }}</p>

    <section class="objections" :aria-labelledby="'objections-title'">
      <h3 id="objections-title" class="section-title">{{ local(debate.objectionsTitle) }}</h3>
      <div v-for="(item, index) in debate.objections" :key="index" class="duel">
        <p class="objection">
          <span class="duel-label">{{ t('objection') }}</span>
          {{ local(item.objection) }}
        </p>
        <p class="reply">
          <span class="duel-label">{{ t('reply') }}</span>
          {{ local(item.reply) }}
        </p>
      </div>
    </section>

    <section class="timeline" :aria-labelledby="'timeline-title'">
      <h3 id="timeline-title" class="section-title">{{ local(debate.timelineTitle) }}</h3>
      <ol class="beats">
        <li v-for="(event, index) in debate.events" :key="index" class="beat">
          <p class="beat-year">{{ local(event.yearLabel) }}</p>
          <h4>{{ local(event.title) }}</h4>
          <p class="beat-text">{{ local(event.text) }}</p>
          <p class="war-board">
            <span class="war-label">{{ t('warBoard') }}</span>
            <span v-for="model in warBoard(index)" :key="model.id" :class="['war-item', model.id]">
              {{ model.title }}：{{ model.status }}
            </span>
          </p>
        </li>
      </ol>
    </section>

    <p class="honest-note">{{ local(debate.note) }}</p>
  </div>
</template>

<style scoped>
.debate {
  display: grid;
  gap: clamp(40px, 6vw, 72px);
}
.lede {
  margin: 0;
  color: var(--ink-2);
  font-size: clamp(17px, 1.3vw, 18px);
  line-height: 1.95;
}
.section-title {
  margin: 0 0 22px;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(30px, 3.6vw, 44px);
  font-weight: 600;
  line-height: 1.2;
}
.duel {
  display: grid;
  gap: 10px;
  margin-block-end: 28px;
  padding-inline-start: 22px;
  border-inline-start: 1px solid var(--rule-strong);
}
.objection {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-serif-cn);
  font-size: clamp(18px, 1.6vw, 20px);
  line-height: 1.7;
}
.reply {
  margin: 0;
  color: var(--ink-2);
  font-size: clamp(16px, 1.25vw, 17px);
  line-height: 1.9;
}
.duel-label {
  display: inline-block;
  min-width: 4.6em;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .08em;
}
.beats {
  margin: 0;
  padding: 0 0 0 28px;
  border-inline-start: 1px solid var(--rule-strong);
  list-style: none;
}
.beat {
  position: relative;
  padding-block-end: 40px;
}
.beat::before {
  position: absolute;
  inset-inline-start: -33px;
  top: 8px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--history-accent);
  content: '';
}
.beat-year {
  margin: 0 0 4px;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .06em;
}
.beat h4 {
  margin: 0 0 10px;
  color: var(--ink);
  font-family: var(--font-serif-cn);
  font-size: clamp(20px, 2vw, 24px);
  font-weight: 700;
  line-height: 1.35;
}
.beat-text {
  max-width: 34em;
  margin: 0;
  color: var(--ink-2);
  font-size: clamp(16px, 1.25vw, 17px);
  line-height: 1.9;
}
.war-board {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 12px 0 0;
  color: var(--ink-3);
  font-size: 12px;
  line-height: 1.6;
}
.war-label {
  color: var(--ink-3);
  letter-spacing: .08em;
}
.honest-note {
  max-width: 34em;
  margin: 0;
  padding-inline-start: 18px;
  border-inline-start: 2px solid var(--history-accent);
  color: var(--ink-2);
  font-size: clamp(16px, 1.25vw, 17px);
  line-height: 1.9;
}
@media (max-width: 720px) {
  .beats {
    padding-inline-start: 22px;
  }
  .beat::before {
    inset-inline-start: -28px;
  }
}
</style>
