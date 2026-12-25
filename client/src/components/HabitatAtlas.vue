<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { habitats } from '@/data/ecology';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const route = useRoute();
const habitat = computed(() => habitats.find(item => item.id === route.query.habitat) ?? habitats[0]);
const answers = ref({});
const answer = computed(() => answers.value[habitat.value.id]);
const solved = computed(() => answer.value === habitat.value.correct);
</script>

<template>
  <section :aria-label="t('选择生境','Choose a habitat')">
    <div class="tabs">
      <RouterLink v-for="item in habitats" :key="item.id"
        :to="{ name:'ecology-habitats', query: { habitat: item.id }, hash: '#atlas' }"
        :class="{current: habitat.id === item.id}" :aria-current-value="item.id === habitat.id ? 'page' : 'false'">
        {{ t(...item.name) }}
      </RouterLink>
    </div>
    <div class="spread">
      <figure>
        <img :src="'/images/ecology/' + habitat.id + '.webp'" :alt="t(...habitat.alt)" width="760" height="504" />
        <figcaption>{{ t(...habitat.alt) }}</figcaption>
      </figure>
      <div class="lesson">
        <h2>{{ t(...habitat.question) }}</h2>
        <p>{{ t(...habitat.story) }}</p>
        <h3>{{ t('补全食物链', 'Complete the food chain') }}</h3>
        <div class="chain">
          <span>{{ t(...habitat.start) }}</span><span class="arrow">→</span>
          <b>{{ solved ? t(...habitat.choices[answer]) : '?' }}</b><span class="arrow">→</span>
          <span>{{ t(...habitat.end) }}</span>
        </div>
        <div class="choices">
          <button v-for="(choice, i) in habitat.choices" :key="i" :aria-pressed="i === answer"
            @click="answers[habitat.id] = i">{{ t(...choice) }}</button>
        </div>
        <p role="status" class="feedback">
          <template v-if="answer === undefined">{{ t('箭头从食物指向取食者。试着选出中间的一环。', 'Arrows point from food to consumer. Choose the missing link.') }}</template>
          <template v-else-if="solved">{{ t('答对了！', 'Correct! ') }}{{ t(...habitat.reason) }}</template>
          <template v-else>{{ t('再想想。', 'Try again. ') }}{{ t(...habitat.hint) }}</template>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
section { background: var(--cream); border-radius: 16px; overflow: hidden; }
.tabs { display: grid; grid-template-columns: repeat(4,1fr); gap: 4px; padding: 9px; background: #e4ead6; }
.tabs a { padding: 11px 0; border-radius: 9px; text-align: center; font-weight: 600; }
.tabs a:hover { background: #d1dfc1; }
.tabs .current, .tabs .current:hover, button[aria-pressed=true] { background: var(--pine); color: white; }
.spread { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); padding: clamp(18px,3vw,42px); gap: clamp(22px,3vw,46px); }
figure { margin: 0; }
img { width: 100%; height: auto; border-radius: 9px; }
figcaption { color: var(--moss); margin-top: 12px; font-size: 14px; }
h2 { font-size: clamp(24px,2.3vw,34px); margin-bottom: 14px; line-height: 1.35; }
p { color: #374938; }
h3 { margin: 22px 0 12px; padding-top: 22px; border-top: 1px solid var(--rule); font-size: 20px; }
.chain { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; gap: 6px; align-items: center; text-align: center; background: #e8eddf; padding: 12px 6px; border-radius: 6px; }
.choices { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 10px; }
button { border: 1px solid var(--moss); padding: 8px 14px; border-radius: 24px; cursor: pointer; background: none; }
button:hover { box-shadow: inset 0 0 0 1px var(--pine); }
.feedback { font-size: 15px; }
@media (max-width: 820px) {
  .spread { grid-template-columns: 1fr; }
  .tabs { font-size: 14px; padding: 6px; }
  .chain, button { font-size: 14px; }
  button { padding-inline: 10px; }
}
@media (max-width: 460px), (min-width: 821px) and (max-width: 1020px) {
  .chain:lang(en) { grid-template-columns: 1fr; }
  .chain:lang(en) .arrow { justify-self: center; transform: rotate(90deg); }
}
</style>
