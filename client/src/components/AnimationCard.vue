<script setup>
import { computed } from 'vue';
import { subjectById, stageById, localName } from '@/data/taxonomy';
import { localized } from '@/data/catalog';
import { useI18n } from '@/stores/i18n';
import LessonGlyph from './deco/LessonGlyph.vue';
import SubjectGlyph from './deco/SubjectGlyph.vue';
import MathText from './MathText.vue';

const i18n = useI18n();
const props = defineProps({
  item: { type: Object, required: true },
  showPath: Boolean,
  /** 沿用首页学科卡片的纸卡样式和简化插图。 */
  framed: Boolean,
  typeset: { type: Boolean, default: true },
});
const subject = computed(() => subjectById[props.item.subject]);
const stage = computed(() => stageById[props.item.stage]);
const ready = computed(() => !!props.item.file);
const view = computed(() => localized(props.item, i18n.isEn));
</script>

<template>
  <component
    :is="ready ? 'RouterLink' : 'div'"
    :to="ready ? `/a/${item.id}` : undefined"
    class="anim-card"
    :class="{ soon: !ready, framed }"
    :style="{ '--c': subject.color }"
  >
    <div class="cover">
      <LessonGlyph :id="item.id" class="glyph">
        <SubjectGlyph :subject="item.subject" hide-labels />
      </LessonGlyph>
      <span v-if="!ready" class="stamp">{{ i18n.t('catalog.soon') }}</span>
      <span v-else class="play" aria-hidden="true">
        <svg viewBox="0 0 20 20"><path d="M7 5.5v9l7.5-4.5z" fill="currentColor" /></svg>
      </span>
    </div>
    <div class="body">
      <div class="meta">
        <span class="sub">{{ localName(subject, i18n.isEn) }}</span>
        <span v-if="showPath"> · {{ i18n.isEn ? stage.en : stage.name }}</span>
      </div>
      <h3><MathText :text="view.title" :typeset="typeset" /></h3>
      <p><MathText :text="view.summary" :typeset="typeset" /></p>
      <div class="tags">
        <span v-for="t in view.tags" :key="t">#{{ t }}</span>
      </div>
    </div>
  </component>
</template>

<style scoped>
.anim-card {
  display: flex;
  flex-direction: column;
  background: var(--card);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  transition: transform 0.4s var(--ease), box-shadow 0.4s var(--ease), border-color 0.3s;
}
@media (hover: hover) {
  a.anim-card:hover {
    transform: translateY(-4px);
    border-color: color-mix(in srgb, var(--c) 45%, var(--rule));
    box-shadow: var(--shadow-lift);
  }
}

/* 首页精选：沿用学科框栏的纸卡语言 */
.anim-card.framed {
  position: relative;
  flex: 1;
  min-width: 0;
  border-radius: 0;
  border-top: 3px solid var(--c);
  overflow: visible;
}
.anim-card.framed::before {
  /* tape */
  content: '';
  position: absolute;
  top: -14px;
  left: 50%;
  z-index: 2;
  width: 84px;
  height: 24px;
  translate: -50% 0;
  rotate: 2deg;
  background: rgba(184, 145, 58, 0.22);
  border: 1px solid rgba(184, 145, 58, 0.25);
}
.anim-card.framed .cover {
  overflow: hidden;
}
a.anim-card.framed:hover {
  transform: translateY(-6px);
}
.anim-card.framed .body {
  padding: 16px clamp(14px, 1.5vw, 20px) 18px;
}
.anim-card.framed h3 {
  font-size: clamp(15px, 1.2vw, 17px);
  line-height: 1.45;
}
.anim-card.framed .body > p {
  font-size: 14px;
  line-height: 1.6;
}
.anim-card.framed .tags {
  font-size: 12px;
}
.cover {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  color: var(--c);
  background:
    linear-gradient(color-mix(in srgb, var(--c) 9%, transparent) 1px, transparent 1px) 0 0 / 16px 16px,
    linear-gradient(90deg, color-mix(in srgb, var(--c) 9%, transparent) 1px, transparent 1px) 0 0 / 16px 16px,
    color-mix(in srgb, var(--c) 5%, var(--paper));
  border-bottom: 1px solid var(--rule);
}
.glyph {
  width: 39%;
  max-width: 130px;
  transition: transform 0.6s var(--ease);
}
a.anim-card:hover .glyph {
  transform: scale(1.06);
}
.play {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--ink);
  color: var(--paper);
  transform: scale(0.85);
  opacity: 0.85;
  transition: transform 0.35s var(--ease), background 0.35s;
}
.play svg {
  width: 20px;
}
a.anim-card:hover .play {
  transform: scale(1);
  background: var(--c);
}
.stamp {
  position: absolute;
  right: 14px;
  top: 14px;
  padding: 2px 10px;
  border: 1.5px solid var(--ink-3);
  border-radius: 3px;
  font-family: var(--font-serif-cn);
  font-size: 12px;
  letter-spacing: 0.2em;
  color: var(--ink-3);
  rotate: 6deg;
}
.soon .cover {
  filter: grayscale(0.7);
  opacity: 0.75;
}
.body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 20px 20px;
  flex: 1;
}
.meta {
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--ink-3);
}
.sub {
  color: var(--c);
  font-weight: 500;
}
h3 {
  font-family: var(--font-serif-cn);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.4;
}
p {
  font-size: 14px;
  color: var(--ink-2);
  line-height: 1.65;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  margin-top: auto;
  padding-top: 6px;
  font-size: 12px;
  color: var(--ink-3);
}
@media (max-width: 560px) {
  .anim-card,
  .anim-card.framed {
    display: grid;
    grid-template-columns: clamp(66px, 22vw, 108px) minmax(0, 1fr);
  }
  .anim-card.framed::before {
    display: none;
  }
  .cover {
    aspect-ratio: auto;
    grid-template-rows: 1fr auto;
    gap: 6px;
    padding: 12px 8px;
    border-bottom: 0;
    border-inline-end: 1px solid var(--rule);
  }
  .glyph {
    width: 100%;
  }
  .play,
  .stamp {
    position: static;
  }
  .play {
    width: 28px;
    height: 28px;
    transform: none;
  }
  .play svg {
    width: 16px;
  }
  .stamp {
    padding: 2px 3px;
    text-align: center;
    letter-spacing: 0;
    rotate: none;
  }
  .body,
  .anim-card.framed .body {
    gap: 5px;
    padding: 12px;
    overflow-wrap: anywhere;
  }
  .anim-card.framed h3 {
    font-size: 17px;
  }
  .anim-card.framed .body > p {
    font-size: 14px;
  }
  .tags {
    gap: 2px 8px;
    padding-top: 2px;
  }
}
</style>
