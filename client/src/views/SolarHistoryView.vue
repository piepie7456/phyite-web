<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import DebateTimeline from '@/components/DebateTimeline.vue';
import MathText from '@/components/MathText.vue';
import PeriodExplorer from '@/components/PeriodExplorer.vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import SolarHistoryDiagram from '@/components/SolarHistoryDiagram.vue';
import SolarHistorySteps from '@/components/SolarHistorySteps.vue';
import { plateImage, solarSystemGuideImage } from '@/data/cosmos';
import { aristarchus, conclusion, evidence, gravitation, hero, historyImages, kepler, mars, models, modelsIntro, puzzle, sources } from '@/data/solar-history';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.history.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);
const chapters = ['puzzle', 'models', 'debate', 'mars', 'kepler', 'gravity', 'evidence'];
const modelSteps = models.map((model) => ({ ...model, scene: model.id }));
const figure = (key) => historyImages[key];
const plate = (key) => {
  const { src, width, height } = figure(key);
  return plateImage(src, width, height);
};
const numerals = { zh: ['一', '二', '三', '四', '五', '六', '七'], en: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'] };
const numeral = (index) => numerals[i18n.isEn ? 'en' : 'zh'][index];
const progress = ref(0);
const current = ref('puzzle');
const currentIndex = computed(() => chapters.indexOf(current.value));
let chapterObserver;

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  chapterObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) current.value = entry.target.id;
    }
  }, { rootMargin: '-50% 0px -50% 0px' });
  document.querySelectorAll('.chapter[id]').forEach((el) => chapterObserver.observe(el));
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  chapterObserver?.disconnect();
});
</script>

<template>
  <article class="feature">
    <div class="progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></div>
    <p class="chapter-indicator" aria-live="off" :class="{ shown: currentIndex > 0 }">
      <span>{{ numeral(currentIndex) }}</span>
      {{ t(`chapter.${current}.title`) }}
    </p>

    <header class="hero">
      <div class="hero-media">
        <ResponsiveImage
          v-bind="solarSystemGuideImage"
          sizes="100vw"
          fetchpriority="high"
          :alt="i18n.t('cosmos.sky.solarSystem.alt')"
        />
      </div>
      <div class="hero-copy">
        <p class="kicker">{{ t('heroKicker') }}</p>
        <h1>{{ i18n.t('cosmos.sky.solarSystem.title') }}</h1>
        <p class="dek">{{ local(hero.dek) }}</p>
        <p class="meta">{{ t('readTime') }}</p>
      </div>
      <a class="scroll-cue" href="#puzzle">
        <span>{{ t('scrollCue') }}</span>
      </a>
    </header>

    <section id="puzzle" class="chapter" aria-labelledby="puzzle-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ numeral(0) }}</p>
          <p class="kicker">{{ t('chapter.puzzle.kicker') }}</p>
          <h2 id="puzzle-title">{{ t('chapter.puzzle.title') }}</h2>
        </header>
        <p class="drop">{{ local(puzzle.hook) }}</p>
        <p v-for="(paragraph, index) in puzzle.paragraphs" :key="index">{{ local(paragraph) }}</p>
        <p class="question">{{ local(puzzle.question) }}</p>
      </div>
      <div class="breakout reveal">
        <SolarHistoryDiagram scene="retrograde" wide />
        <p class="caption">{{ local(puzzle.caption) }}</p>
      </div>
      <div class="column reveal">
        <p>{{ local(puzzle.afterCaption) }}</p>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="models" class="chapter" aria-labelledby="models-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ numeral(1) }}</p>
          <p class="kicker">{{ t('chapter.models.kicker') }}</p>
          <h2 id="models-title">{{ t('chapter.models.title') }}</h2>
        </header>
        <p>{{ local(modelsIntro) }}</p>
        <p class="aside-note">
          <span class="aside-era">{{ local(aristarchus.era) }}</span>
          <strong>{{ local(aristarchus.title) }}</strong>
          {{ local(aristarchus.text) }}
        </p>
      </div>
      <SolarHistorySteps :steps="modelSteps" />
      <div class="plates reveal">
        <figure v-for="key in ['ptolemaic', 'copernican']" :key="key" class="plate">
          <ResponsiveImage
            v-bind="plate(key)"
            sizes="auto, (max-width: 720px) 92vw, min(46vw, 580px)"
            loading="lazy"
            decoding="async"
            :alt="local(figure(key).alt)"
          />
          <figcaption>
            <span class="caption">{{ local(figure(key).caption) }}</span>
            <span class="credit">{{ local(figure(key).credit) }} · {{ t('imageCredit') }}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="debate" class="chapter" aria-labelledby="debate-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ numeral(2) }}</p>
          <p class="kicker">{{ t('chapter.debate.kicker') }}</p>
          <h2 id="debate-title">{{ t('chapter.debate.title') }}</h2>
        </header>
        <DebateTimeline />
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="mars" class="chapter" aria-labelledby="mars-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ numeral(3) }}</p>
          <p class="kicker">{{ t('chapter.mars.kicker') }}</p>
          <h2 id="mars-title">{{ t('chapter.mars.title') }}</h2>
        </header>
        <p class="drop">{{ local(mars.hook) }}</p>
        <p v-for="(paragraph, index) in mars.paragraphs" :key="index">{{ local(paragraph) }}</p>
        <div class="big-number">
          <span class="big">{{ mars.bigNumber.value }}</span>
          <span class="big-caption">{{ local(mars.bigNumber) }}</span>
        </div>
        <div class="arc-bars" role="img" :aria-label="`${t('marsNote.moonBar')}; ${t('marsNote.errorBar')}`">
          <span class="arc-bar moon" style="width: 100%">{{ t('marsNote.moonBar') }}</span>
          <span class="arc-bar error" style="width: 26.7%">{{ t('marsNote.errorBar') }}</span>
        </div>
        <p class="units">{{ t('marsNote.unitNote') }}</p>
        <p v-for="(paragraph, index) in mars.decision" :key="index">{{ local(paragraph) }}</p>
        <blockquote class="pull">{{ local(mars.pull) }}</blockquote>
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage
          v-bind="plate('uraniborg')"
          sizes="auto, min(92vw, 900px)"
          loading="lazy"
          decoding="async"
          :alt="local(figure('uraniborg').alt)"
        />
        <figcaption>
          <span class="caption">{{ local(figure('uraniborg').caption) }}</span>
          <span class="credit">{{ local(figure('uraniborg').credit) }} · {{ t('imageCredit') }}</span>
        </figcaption>
      </figure>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="kepler" class="chapter" aria-labelledby="kepler-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ numeral(4) }}</p>
          <p class="kicker">{{ t('chapter.kepler.kicker') }}</p>
          <h2 id="kepler-title">{{ t('chapter.kepler.title') }}</h2>
        </header>
        <p class="drop">{{ local(kepler.hook) }}</p>
        <p>{{ local(kepler.mysterium) }}</p>
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage
          v-bind="plate('kepler')"
          sizes="auto, min(92vw, 900px)"
          loading="lazy"
          decoding="async"
          :alt="local(figure('kepler').alt)"
        />
        <figcaption>
          <span class="caption">{{ local(figure('kepler').caption) }}</span>
          <span class="credit">{{ local(figure('kepler').credit) }} · {{ t('imageCredit') }}</span>
        </figcaption>
      </figure>
      <SolarHistorySteps :steps="kepler.steps" />
      <div class="column reveal">
        <div class="big-number">
          <span class="big">{{ kepler.bigNumber.value }}</span>
          <span class="big-caption">{{ local(kepler.bigNumber) }}</span>
        </div>
        <MathText class="equation" tag="p" text="$T^2 \propto a^3$" />
      </div>
      <div class="try reveal">
        <PeriodExplorer />
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="gravity" class="chapter" aria-labelledby="gravity-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ numeral(5) }}</p>
          <p class="kicker">{{ t('chapter.gravity.kicker') }}</p>
          <h2 id="gravity-title">{{ t('chapter.gravity.title') }}</h2>
        </header>
        <p class="drop">{{ local(gravitation.hook) }}</p>
        <p>{{ local(gravitation.history) }}</p>
        <MathText class="equation" tag="p" :text="gravitation.formula" />
        <p class="small">{{ local(gravitation.meaning) }}</p>
      </div>
      <div class="try reveal">
        <SolarHistoryDiagram scene="gravity" />
        <p class="invite">{{ t('tryGravity') }}</p>
      </div>
      <div class="column reveal">
        <p>{{ local(gravitation.cannon) }}</p>
      </div>
      <div class="try reveal">
        <SolarHistoryDiagram scene="cannon" />
        <p class="invite">{{ t('tryCannon') }}</p>
      </div>
      <div class="column reveal">
        <h3 class="moon-title">{{ t('moonTitle') }}</h3>
        <p v-for="(paragraph, index) in gravitation.moon" :key="index">{{ local(paragraph) }}</p>
        <div class="pull-numbers">
          <div v-for="number in gravitation.pullNumbers" :key="number.value" class="big-number">
            <span class="big">{{ number.value }}</span>
            <span class="big-caption">{{ local(number) }}</span>
          </div>
        </div>
        <blockquote class="pull">{{ local(gravitation.pull) }}</blockquote>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="evidence" class="chapter" aria-labelledby="evidence-title">
      <div class="column">
        <header class="opener">
          <p class="numeral">{{ numeral(6) }}</p>
          <p class="kicker">{{ t('chapter.evidence.kicker') }}</p>
          <h2 id="evidence-title">{{ t('chapter.evidence.title') }}</h2>
        </header>
        <p class="drop">{{ local(evidence.hook) }}</p>
        <article v-for="(item, index) in evidence.items" :key="index" class="evidence-item reveal">
          <p class="ev-era">{{ local(item.era) }}</p>
          <h3>{{ local(item.title) }}</h3>
          <p>{{ local(item.text) }}</p>
          <div v-if="item.big" class="big-number">
            <span class="big">{{ item.big.value }}</span>
            <span class="big-caption">{{ local(item.big) }}</span>
          </div>
        </article>
        <p class="closing reveal">{{ local(conclusion) }}</p>
      </div>
    </section>

    <footer class="sources">
      <div class="column">
        <h2>{{ t('sources') }}</h2>
        <ul>
          <li v-for="source in sources" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ local(source.label) }} <span aria-hidden="true">↗</span></a>
          </li>
        </ul>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.feature {
  --history-accent: #f6bd81;
  --column: 37em;
  overflow-x: clip;
  font-family: var(--font-serif-cn);
  color: var(--ink);
}
.progress {
  position: fixed;
  inset-inline: 0;
  top: var(--header-height);
  z-index: 20;
  height: 2px;
  pointer-events: none;
  background: rgba(255, 255, 255, .06);
}
.progress span {
  display: block;
  height: 100%;
  transform-origin: left;
  background: var(--history-accent);
}
.chapter-indicator {
  position: fixed;
  inset-block-end: 22px;
  inset-inline-end: 22px;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 7px 14px;
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: rgba(3, 6, 11, .72);
  backdrop-filter: blur(8px);
  color: var(--ink-2);
  font-family: var(--font-sans);
  font-size: 12px;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity .4s ease, transform .4s ease;
  pointer-events: none;
}
.chapter-indicator.shown {
  opacity: 1;
  transform: none;
}
.chapter-indicator span {
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 600;
}
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: min(100vh, 940px);
  overflow: hidden;
  color: #eef3fb;
}
.hero-media {
  position: absolute;
  inset: 0;
  z-index: -2;
}
.hero-media :deep(img) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.hero::after {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(to top, #03060b 4%, rgba(3, 6, 11, .55) 45%, rgba(3, 6, 11, .15) 80%),
    linear-gradient(to right, rgba(3, 6, 11, .6), transparent 60%);
  content: '';
}
.hero-copy {
  box-sizing: border-box;
  width: 100%;
  max-width: 1180px;
  margin-inline: auto;
  padding: clamp(120px, 18vh, 200px) var(--gutter) clamp(96px, 14vh, 150px);
}
.kicker {
  margin: 0 0 16px;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.hero h1 {
  margin: 0;
  max-width: 12em;
  font-family: var(--font-serif-cn);
  font-size: clamp(52px, 8.6vw, 124px);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -.01em;
}
.hero h1:lang(en) {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(60px, 9vw, 132px);
  line-height: 1;
}
.dek {
  max-width: 30em;
  margin: 26px 0 0;
  color: #d8e0ec;
  font-size: clamp(18px, 1.9vw, 24px);
  line-height: 1.65;
}
.meta {
  margin: 22px 0 0;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .06em;
}
.scroll-cue {
  position: absolute;
  inset-inline-end: var(--gutter);
  inset-block-end: 28px;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .14em;
  text-decoration: none;
}
.scroll-cue span {
  display: inline-block;
  padding-block-end: 36px;
  background: linear-gradient(var(--ink-3), var(--ink-3)) no-repeat center bottom / 1px 30px;
  writing-mode: vertical-rl;
}
.chapter {
  position: relative;
  padding-block: clamp(72px, 11vw, 144px);
  scroll-margin-block-start: calc(var(--header-height) + 24px);
}
.column {
  max-width: var(--column);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
.column > p,
.column > blockquote,
.column > div,
.column > h3 {
  font-size: clamp(17px, 1.3vw, 19px);
  line-height: 1.95;
}
.column > p {
  margin: 0 0 1.2em;
  color: var(--ink-2);
}
.column p.drop {
  color: var(--ink);
  font-size: clamp(19px, 1.7vw, 23px);
  line-height: 1.75;
}
.column p.question {
  margin: 1.4em 0 1.6em;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(28px, 3.1vw, 40px);
  font-weight: 600;
  line-height: 1.3;
}
.column p.small {
  color: var(--ink-3);
  font-size: 15px;
  line-height: 1.85;
}
.opener {
  margin-block-end: clamp(36px, 5vw, 56px);
}
.numeral {
  margin: 0;
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
}
.opener .kicker {
  margin-block: 12px 14px;
}
.opener h2 {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-serif-cn);
  font-size: clamp(34px, 4.2vw, 56px);
  font-weight: 700;
  line-height: 1.16;
}
.star-rule {
  margin: 0;
  padding-block: 8px;
  color: var(--rule-strong);
  font-size: 14px;
  text-align: center;
}
.breakout {
  width: min(1180px, calc(100% - 2 * var(--gutter)));
  margin: clamp(24px, 4vw, 48px) auto;
}
.breakout .caption {
  max-width: 36em;
  margin: 16px auto 0;
  color: var(--ink-3);
  font-size: 15px;
  line-height: 1.8;
}
.try {
  width: min(680px, calc(100% - 2 * var(--gutter)));
  margin: clamp(28px, 4vw, 52px) auto;
}
.invite {
  margin: 14px 0 0;
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: 22px;
  font-style: italic;
  text-align: center;
}
.aside-note {
  padding: 18px 22px;
  border-inline-start: 2px solid var(--history-accent);
  background: rgba(246, 189, 129, .05);
  color: var(--ink-2);
  font-size: 16px;
  line-height: 1.85;
}
.aside-note strong {
  display: block;
  margin-block: 4px 6px;
  color: var(--ink);
  font-size: 18px;
}
.aside-era {
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 12px;
  letter-spacing: .08em;
}
.plates {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2.4vw, 32px);
  width: min(1180px, calc(100% - 2 * var(--gutter)));
  margin: clamp(40px, 6vw, 80px) auto 0;
}
.plate {
  margin: 0;
}
.plate :deep(img) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 3px;
  box-shadow: 0 30px 60px -34px rgba(0, 0, 0, .9);
}
.plate figcaption {
  display: grid;
  gap: 4px;
  margin-block-start: 14px;
}
.plate .caption {
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.6;
}
.plate .credit {
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 12px;
}
.breakout-plate {
  width: min(900px, calc(100% - 2 * var(--gutter)));
  margin: clamp(48px, 7vw, 90px) auto 0;
}
.big-number {
  margin: 2.2em 0;
  padding-inline-start: 22px;
  border-inline-start: 2px solid var(--history-accent);
}
.big {
  display: block;
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: clamp(72px, 11vw, 136px);
  font-weight: 500;
  line-height: .95;
  font-variant-numeric: lining-nums;
}
.big-caption {
  display: block;
  margin-block-start: 10px;
  color: var(--ink-2);
  font-family: var(--font-sans);
  font-size: 14px;
  letter-spacing: .04em;
}
.arc-bars {
  display: grid;
  gap: 10px;
  margin: 1.4em 0 .4em;
}
.arc-bar {
  display: block;
  padding: 7px 12px;
  color: #0b1422;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}
.arc-bar.moon {
  background: #e0e5ed;
}
.arc-bar.error {
  background: var(--history-accent);
}
.units {
  color: var(--ink-3) !important;
  font-size: 14px !important;
}
.pull {
  margin: 2em 0 1em;
  padding: 0;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(30px, 3.6vw, 46px);
  font-style: italic;
  font-weight: 500;
  line-height: 1.3;
}
.equation {
  color: var(--history-accent);
  font-size: clamp(22px, 2.6vw, 30px);
}
.evidence-item {
  margin-block-end: 3.2em;
}
.ev-era {
  margin: 0 0 4px;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .08em;
}
.evidence-item h3 {
  margin: 0 0 12px;
  color: var(--ink);
  font-family: var(--font-serif-cn);
  font-size: clamp(24px, 2.6vw, 32px);
  font-weight: 700;
  line-height: 1.3;
}
.evidence-item > p {
  margin: 0;
  color: var(--ink-2);
  font-size: clamp(17px, 1.3vw, 19px);
  line-height: 1.95;
}
.moon-title {
  margin: 0 0 18px;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(34px, 4vw, 50px);
  font-weight: 600;
  line-height: 1.2;
}
.pull-numbers {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}
.pull-numbers .big-number {
  margin: 1.6em 0 0;
}
.pull-numbers .big {
  font-size: clamp(48px, 7vw, 84px);
}
.closing {
  margin-block-start: 2.4em !important;
  padding-block-start: 1.8em;
  border-block-start: 1px solid var(--rule-strong);
  color: var(--ink) !important;
  font-family: var(--font-serif-cn);
  font-size: clamp(19px, 1.6vw, 22px) !important;
  line-height: 2 !important;
}
.sources {
  padding-block: clamp(56px, 8vw, 100px);
  border-block-start: 1px solid var(--rule);
  background: rgba(255, 255, 255, .015);
}
.sources h2 {
  margin: 0 0 18px;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 18px;
}
.sources ul {
  margin: 0;
  padding-inline-start: 18px;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.7;
}
.sources li + li {
  margin-block-start: 6px;
}
.sources a:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.reveal {
  animation: none;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal-rise linear;
      animation-timeline: view();
      animation-range: entry 0% entry 30%;
    }
  }
}
@keyframes reveal-rise {
  from {
    opacity: 0;
    transform: translateY(28px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (max-width: 720px) {
  .hero {
    min-height: 88vh;
  }
  .scroll-cue {
    display: none;
  }
  .plates {
    grid-template-columns: minmax(0, 1fr);
  }
  .pull-numbers {
    grid-template-columns: minmax(0, 1fr);
  }
  .chapter-indicator {
    inset-block-end: 14px;
    inset-inline-end: 14px;
    font-size: 11px;
  }
}
</style>
