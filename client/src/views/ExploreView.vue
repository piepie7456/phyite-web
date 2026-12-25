<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { subjects, stages, localName } from '@/data/taxonomy';
import { catalog } from '@/data/catalog';
import { useI18n } from '@/stores/i18n';
import AnimationResults from '@/components/AnimationResults.vue';
import SubjectGlyph from '@/components/deco/SubjectGlyph.vue';
import ManuscriptBackdrop from '@/components/deco/ManuscriptBackdrop.vue';
import MathText from '@/components/MathText.vue';
import { stripMathForMeta } from '@/utils/meta-text';

const i18n = useI18n();
const route = useRoute();
const router = useRouter();
const sName = (s) => localName(s, i18n.isEn);

// 选择状态保存在 URL 中，便于分享与返回
const subject = computed(() => subjects.find((s) => s.id === route.query.subject));
const stage = computed(() => stages.find((st) => st.id === route.query.stage));

function pick(key, value) {
  const q = { ...route.query };
  if (q[key] === value) delete q[key];
  else q[key] = value;
  router.replace({ query: q });
}

const items = computed(() => catalog.filter((a) =>
  (!subject.value || a.subject === subject.value.id) &&
  (!stage.value || a.stage === stage.value.id),
));
</script>

<template>
  <section aria-labelledby="explore-title">
    <header class="head">
      <ManuscriptBackdrop variant="page" />
      <div class="container head-inner">
        <h1 id="explore-title">{{ i18n.t('explore.h1a') }}{{ i18n.isEn ? ' ' : '' }}<em>{{ i18n.t('explore.h1b') }}</em></h1>

        <div class="pickers">
          <div class="picker" role="group" :aria-label="stripMathForMeta(i18n.t('explore.axisX'))">
            <span class="axis-label"><MathText :text="i18n.t('explore.axisX')" /></span>
            <div class="seals">
              <button
                v-for="s in subjects"
                :key="s.id"
                class="seal"
                type="button"
                :class="{ on: subject?.id === s.id, en: i18n.isEn }"
                :style="{ '--c': s.color }"
                :aria-pressed="subject?.id === s.id"
                @click="pick('subject', s.id)"
              >
                <SubjectGlyph :subject="s.id" class="seal-art" />
                <span class="seal-name">{{ sName(s) }}</span>
                <span class="seal-en">{{ i18n.isEn ? s.name : s.en }}</span>
              </button>
            </div>
          </div>

          <div class="picker" role="group" :aria-label="stripMathForMeta(i18n.t('explore.axisY'))">
            <span class="axis-label"><MathText :text="i18n.t('explore.axisY')" /></span>
            <div class="ruler">
              <span class="ruler-line" aria-hidden="true" />
              <button
                v-for="st in stages"
                :key="st.id"
                class="node"
                type="button"
                :class="{ on: stage?.id === st.id }"
                :aria-pressed="stage?.id === st.id"
                @click="pick('stage', st.id)"
              >
                <span class="pin" aria-hidden="true" />
                <span class="node-roman" aria-hidden="true">{{ st.roman }}</span>
                <span class="node-name">{{ sName(st) }}</span>
                <span class="node-alt" :lang="i18n.isEn ? 'zh-CN' : 'en'">{{ localName(st, !i18n.isEn) }}</span>
              </button>
            </div>
          </div>
        </div>

        <div v-if="subject || stage" class="filter-actions">
          <button class="reset" type="button" @click="router.replace({ query: {} })">{{ i18n.t('explore.reset') }}</button>
        </div>
      </div>
    </header>

    <AnimationResults :items="items" :show-path="!stage" :style="{ '--c': subject?.color ?? 'var(--ink)' }" />
  </section>
</template>

<style scoped>
.head {
  position: relative;
  padding: 40px 0 28px;
}
.head-inner {
  position: relative;
  z-index: 1;
}
h1 {
  font-family: var(--font-serif-cn);
  font-size: clamp(38px, 5.4vw, 64px);
  font-weight: 900;
}
h1 em {
  font-style: normal;
  color: var(--physics);
  background: linear-gradient(transparent 70%, rgba(184, 145, 58, 0.3) 70%);
}

.pickers {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 56px;
  margin-top: 36px;
}
.filter-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 12px;
}
.reset {
  border: 0;
  background: none;
  font-size: 14px;
  color: var(--math);
  cursor: pointer;
}
.axis-label {
  display: block;
  margin-bottom: 18px;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 18px;
  color: var(--ink-3);
}

.axis-label:lang(zh) { font-style: normal; color: var(--ink-2); }

/* subject seals */
.seals {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
.seal {
  --size: 118px;
  --ring-inset: 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  border: 1.5px solid var(--c);
  background: var(--card);
  color: var(--c);
  cursor: pointer;
  box-shadow: inset 0 0 0 var(--ring-inset) var(--card),
    inset 0 0 0 calc(var(--ring-inset) + 1px) color-mix(in srgb, var(--c) 40%, transparent), var(--shadow-card);
  transition: background 0.35s var(--ease), color 0.35s var(--ease), transform 0.35s var(--ease);
}
.seal.on {
  background: var(--c);
  color: var(--paper);
  box-shadow: inset 0 0 0 var(--ring-inset) var(--c),
    inset 0 0 0 calc(var(--ring-inset) + 1px) rgba(255, 255, 255, 0.5), var(--shadow-lift);
}
.seal-art {
  width: 44px;
  margin-bottom: 4px;
}
.seal-name {
  max-width: 100%;
  font-family: var(--font-serif-cn);
  font-size: 20px;
  font-weight: 900;
  line-height: 1.2;
}
.seal.en .seal-name {
  font-size: 15px;
}
.seal-en {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 13px;
  opacity: 0.8;
}

/* stage ruler */
.ruler {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding-top: 18px;
}
.ruler-line {
  position: absolute;
  left: 0;
  right: 0;
  top: 26px;
  height: 14px;
  border-top: 1.5px solid var(--ink);
  background: repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 12px) top / 100% 6px no-repeat,
    repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 60px) top / 100% 12px no-repeat;
  opacity: 0.55;
}
.node {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 0 10px 0 0;
  border: 0;
  background: none;
  text-align: left;
  cursor: pointer;
}
.pin {
  width: 17px;
  height: 17px;
  border-radius: 50%;
  border: 1.5px solid var(--ink);
  background: var(--paper);
  margin-bottom: 20px;
  transition: background 0.3s, transform 0.3s var(--ease);
}
.node.on .pin {
  background: var(--gold);
  border-color: var(--gold);
  box-shadow: 0 0 0 5px rgba(184, 145, 58, 0.2);
}
.node-roman {
  font-family: var(--font-display);
  font-size: 15px;
  color: var(--gold);
  letter-spacing: 0.1em;
}
.node-name {
  font-family: var(--font-serif-cn);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  transition: color 0.3s;
}
.node.on .node-name {
  color: var(--gold);
}
.node-alt {
  font-family: var(--font-display);
  font-size: 15px;
  font-style: italic;
  line-height: 1.3;
  color: var(--ink-3);
}

@media (hover: hover) {
  .seal:hover {
    transform: translateY(-3px) rotate(-3deg);
  }
  .node:hover .pin {
    transform: scale(1.2);
  }
}

@media (max-width: 1000px) {
  .pickers {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
@media (max-width: 760px) {
  .head {
    padding-block: 24px 18px;
  }
  h1 {
    font-size: clamp(29px, 7.4vw, 46px);
  }
  .pickers {
    gap: 20px;
    margin-top: 20px;
  }
  .axis-label {
    margin-bottom: 10px;
    color: var(--ink-2);
    font-size: 16px;
  }
  .seals {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(8px, 2.4vw, 14px);
    max-width: 444px;
  }
  .seal {
    --ring-inset: 3px;
    width: 100%;
    height: auto;
    min-height: var(--tap-size);
    aspect-ratio: 1;
    padding: 3px;
    line-height: 1.15;
  }
  .seal-art {
    width: clamp(22px, 6.4vw, 36px);
    margin-bottom: 2px;
  }
  .seal-name {
    font-size: clamp(14px, 3.8vw, 18px);
  }
  .seal.en .seal-name {
    font-family: var(--font-display);
    font-size: clamp(11px, 3.1vw, 15px);
  }
  .seal-en {
    font-size: clamp(11px, 2.8vw, 13px);
  }
  .ruler {
    --pin-size: 14px;
    --track-offset: 8px;
    max-width: 444px;
    padding-top: var(--track-offset);
  }
  .ruler-line {
    inset-inline: 5%;
    top: calc(var(--track-offset) + var(--pin-size) / 2);
  }
  .node {
    align-items: center;
    min-height: var(--tap-size);
    padding: 0 4px 4px;
    text-align: center;
  }
  .pin {
    width: var(--pin-size);
    height: var(--pin-size);
    margin-bottom: 9px;
  }
  .node-roman {
    font-size: 13px;
    line-height: 1.2;
  }
  .node-name {
    font-size: clamp(15px, 4vw, 20px);
  }
  .node-name:lang(en) {
    font-size: clamp(13px, 3.5vw, 18px);
  }
  .node.on .node-name {
    color: color-mix(in srgb, var(--gold) 60%, var(--ink));
  }
  .node-alt {
    font-size: 13px;
  }
  .filter-actions {
    margin-top: 4px;
  }
  .reset {
    min-height: var(--tap-size);
  }
}
</style>
