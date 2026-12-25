<script setup>
import { nextTick, ref, shallowRef } from 'vue';
import { useI18n } from '@/stores/i18n';
import { topics } from '@/data/geography';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const reader = ref(null);
const selected = shallowRef(null);
const answer = ref(null);

async function read(topic) {
  selected.value = topic;
  answer.value = null;
  await nextTick();
  if (!reader.value.open) reader.value.showModal();
  else reader.value.querySelector('.close').focus();
  reader.value.scrollTop = 0;
}
</script>

<template>
  <div class="grid">
    <button v-for="(topic, i) in topics" :key="topic.image" class="topic" aria-haspopup="dialog" @click="read(topic)">
      <img :src="'/images/geography/' + topic.image + '.webp'" alt="" loading="lazy" />
      <span class="number">0{{ i + 1 }}</span>
      <strong>{{ t(...topic.name) }}</strong>
      <span class="question">{{ t(...topic.question) }}</span>
      <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
    </button>
  </div>
  <dialog ref="reader" aria-labelledby="question" @click.self="reader.close()">
    <div v-if="selected" class="lesson">
      <img :src="'/images/geography/' + selected.image + '.webp'" :alt="t(...selected.alt)" />
      <button class="circle close" :aria-label="t('关闭', 'Close')" autofocus @click="reader.close()">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>
      </button>
      <div class="copy">
        <b>{{ t(...selected.name) }}</b>
        <h2 id="question">{{ t(...selected.question) }}</h2>
        <p>{{ t(...selected.explanation) }}</p>
        <h3>{{ t(...selected.quiz) }}</h3>
        <button v-for="(choice, i) in selected.options" :key="i" class="choice" :aria-pressed="answer === i" @click="answer = i">
          {{ t(...choice) }}
        </button>
        <p role="status" class="feedback">
          <template v-if="answer !== null">
            {{ answer === selected.correct ? t('答对了！', 'Correct! ') : t('再想一想。', 'Try again. ') }}{{ t(...selected.reason) }}
          </template>
        </p>
        <button v-if="answer !== null" class="continue" @click="read(topics[(topics.indexOf(selected) + 1) % topics.length])">
          {{ t('下一主题', 'Next theme') }} →
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
svg {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linejoin: round;
  stroke-linecap: round;
}
button {
  border: 0;
  padding: 0;
  background: transparent;
  cursor: pointer;
}
.topic {
  position: relative;
  isolation: isolate;
  color: white;
  background: var(--geo);
}
.topic img, .topic::before {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
}
.topic::before { content: ''; z-index: -1; }
.circle {
  display: grid;
  place-items: center;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  color: white;
  background: #26262235;
  border: 1px solid #ffffffaa;
  transition: background .2s, color .2s;
}
.circle:hover { background: #fffbef; color: var(--geo-ink); }
.continue { padding: 10px 0; color: var(--geo-ink); font-weight: 600; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(16px, 2vw, 28px); }
.topic {
  text-align: left;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  flex-direction: column;
  overflow: hidden;
  min-height: clamp(260px, 24vw, 340px);
  border-radius: 8px;
  padding: clamp(18px, 2vw, 30px);
}
.topic::before { background: linear-gradient(0deg, #061c1bf5, #071b1a99 30%, transparent 67%), linear-gradient(150deg, #101c2277, transparent 40%); }
.topic img { transition: transform .65s var(--ease); }
.topic:hover img { transform: scale(1.05); }
.number { margin-bottom: auto; font: italic 600 24px var(--font-display); }
.topic strong { font: 600 clamp(24px, 2vw, 32px)/1.3 var(--font-display); margin: 60px 26px 10px 0; }
.question { font-size: 15px; }
.topic svg { position: absolute; top: 24px; right: 22px; filter: drop-shadow(0 1px 4px #0008); }
dialog {
  width: min(600px, 92vw);
  max-height: 90svh;
  padding: 0;
  border: none;
  border-radius: 12px;
  background: var(--card);
  color: var(--ink);
  overscroll-behavior: contain;
}
dialog::backdrop { background: #201f1bc4; }
:global(body:has(.geo-theme dialog[open])) { overflow: hidden; }
.lesson img { width: 100%; height: clamp(140px, 28svh, 270px); object-fit: cover; }
.close { position: absolute; top: 14px; right: 14px; background: #242421b3; }
.copy { padding: clamp(20px, 4vw, 36px); }
.copy b, .feedback { color: var(--geo-ink); font-size: 14px; }
.copy h2 { font-size: 28px; margin: 8px 0 16px; line-height: 1.35; }
.copy h3 { font: 600 16px/1.6 var(--font-sans); margin: 22px 0 6px; }
.choice {
  padding: 9px 15px;
  margin: 6px 8px 0 0;
  border-radius: 6px;
  border: 1px solid var(--geo-ink);
}
.choice:hover { background: var(--geo-panel); }
.choice[aria-pressed=true] { background: var(--geo-ink); color: #fff; }
.feedback { margin-top: 12px; min-height: 3.4em; }
@media (max-width: 760px) {
  .grid { grid-template-columns: 1fr; }
  .topic { min-height: 235px; padding: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .topic:hover img { transform: none; }
}
</style>
