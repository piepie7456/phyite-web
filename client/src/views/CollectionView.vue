<script setup>
import { computed, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { subjects, stages, subjectById, stageById, localName } from '@/data/taxonomy';
import { inCell } from '@/data/catalog';
import { useI18n } from '@/stores/i18n';
import { applyMeta } from '@/utils/seo';
import AnimationResults from '@/components/AnimationResults.vue';
import ManuscriptBackdrop from '@/components/deco/ManuscriptBackdrop.vue';

const i18n = useI18n();
const route = useRoute();
const subject = computed(() => subjectById[route.params.subject]);
const stage = computed(() => stageById[route.params.stage]);
const items = computed(() => inCell(route.params.subject, route.params.stage));

const sName = (s) => localName(s, i18n.isEn);
const subLine = computed(() =>
  i18n.isEn
    ? `— ${stage.value.descEn}. ${subject.value.mottoEn}`
    : `—— ${stage.value.desc}。${subject.value.motto}`,
);

watchEffect(() => {
  const cell = i18n.isEn ? `${subject.value.en} · ${stage.value.en}` : `${stage.value.name}${subject.value.name}`;
  const description = i18n.isEn
    ? `${items.value.length} topics for ${subject.value.en} · ${stage.value.en}. ${subject.value.mottoEn}`
    : `${items.value.length} 个${subject.value.name}${stage.value.name}主题。${subject.value.motto}`;
  applyMeta({ title: cell, description, path: route.path });
});
</script>

<template>
  <div class="collection" :style="{ '--c': subject.color }">
    <section class="head">
      <ManuscriptBackdrop variant="page" />
      <div class="container head-inner">
        <nav class="crumb" :aria-label="i18n.t('a11y.breadcrumb')">
          <RouterLink to="/explore">{{ i18n.t('collection.explore') }}</RouterLink>
          <span>/</span>
          <RouterLink :to="{ name: 'explore', query: { subject: subject.id } }">{{ sName(subject) }}</RouterLink>
          <span>/</span>
          <b>{{ i18n.isEn ? stage.en : stage.name }}</b>
        </nav>
        <h1>
          <span class="roman">{{ stage.roman }}</span>
          <span>{{ i18n.isEn ? stage.en : stage.name }}{{ i18n.isEn ? ' ' : '' }}<span class="s">{{ sName(subject) }}</span></span>
        </h1>
        <p class="sub">
          <i>{{ i18n.isEn ? `${stage.en} · ${subject.en}` : `${subject.en} · ${stage.en}` }}</i>
          {{ subLine }}
        </p>

        <div class="switch">
          <div>
            <RouterLink v-for="s in subjects" :key="s.id" :to="`/explore/${s.id}/${stage.id}`" :class="{ on: s.id === subject.id }" :style="{ '--k': s.color }">{{ sName(s) }}</RouterLink>
          </div>
          <div>
            <RouterLink v-for="st in stages" :key="st.id" :to="`/explore/${subject.id}/${st.id}`" :class="{ on: st.id === stage.id }" :style="{ '--k': 'var(--ink)' }">{{ i18n.isEn ? st.en : st.name }}</RouterLink>
          </div>
        </div>
      </div>
    </section>

    <AnimationResults :items="items" />
  </div>
</template>

<style scoped>
.head {
  position: relative;
  padding: 40px 0 44px;
  margin-bottom: 40px;
  border-bottom: 1px solid var(--rule);
}
.head-inner {
  position: relative;
  z-index: 1;
}
.crumb {
  display: flex;
  gap: 10px;
  font-size: 14px;
  color: var(--ink-3);
}
.crumb a:hover {
  color: var(--ink);
}
.crumb b {
  color: var(--c);
  font-weight: 500;
}
h1 {
  display: flex;
  align-items: baseline;
  gap: 18px;
  margin-top: 18px;
  font-family: var(--font-serif-cn);
  font-size: clamp(40px, 6vw, 72px);
  font-weight: 900;
}
h1 .roman {
  font-family: var(--font-display);
  font-weight: 500;
  color: var(--gold);
}
h1 > span:last-child {
  display: flex;
  gap: 18px;
}
h1 .s {
  color: var(--c);
}
.sub {
  margin-top: 12px;
  color: var(--ink-2);
  font-family: var(--font-serif-cn);
}
.sub i {
  font-family: var(--font-display);
  font-size: 18px;
}
.switch {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 32px;
  margin-top: 28px;
}
.switch > div {
  display: flex;
  border: 1px solid var(--rule-strong);
  border-radius: 999px;
  padding: 3px;
  background: var(--card);
}
.switch a {
  padding: 5px 18px;
  border-radius: 999px;
  font-size: 14px;
  color: var(--ink-2);
  transition: background 0.25s, color 0.25s;
}
.switch a:hover {
  color: var(--k);
}
.switch a.on {
  background: var(--k);
  color: var(--paper);
}

@media (max-width: 760px) {
  .head {
    padding-block: 16px 20px;
    margin-bottom: 18px;
  }
  .crumb {
    align-items: center;
    flex-wrap: wrap;
    gap: 0 8px;
  }
  .crumb a {
    display: inline-flex;
    align-items: center;
    min-height: var(--tap-size);
  }
  h1 {
    gap: 10px;
    margin-top: 6px;
    font-size: clamp(30px, 7.2vw, 44px);
    overflow-wrap: anywhere;
  }
  h1 > span:last-child {
    display: block;
  }
  .switch {
    flex-direction: column;
    gap: 8px;
    margin-top: 16px;
  }
  .switch > div {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    border-radius: 8px;
  }
  .switch a {
    display: grid;
    place-items: center;
    min-height: var(--tap-size);
    padding: 4px 2px;
    border-radius: var(--radius);
    font-size: 13px;
    text-align: center;
    overflow-wrap: anywhere;
  }
}

</style>
