<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import AchievementsDiagram from '@/components/AchievementsDiagram.vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { achievementsImages } from '@/data/achievements-images';
import { chapters, china, closing, hero, sources } from '@/data/achievements';
import { timelineItems } from '@/data/achievements-timeline';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.ach.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);
const progress = ref(0);
const back = { name: 'discovery-space', hash: '#space-achievements' };
const figureSizes = '(max-width: 720px) 92vw, min(900px, 64vw)';
const figure = (key) => {
  const m = achievementsImages[key];
  return { src: m.src, srcset: m.srcset, width: m.width, height: m.height, sizes: figureSizes, alt: local(m.alt) };
};
const filters = [
  { id: 'all', key: 'filterAll' },
  { id: 'air', key: 'filterAir' },
  { id: 'space', key: 'filterSpace' },
  { id: 'china', key: 'filterChina' },
];
const filter = ref('all');
const openWhy = ref(null);
const visibleItems = computed(() => timelineItems.filter((item) => filter.value === 'all' || item.categories.includes(filter.value)));
const countFor = (id) => (id === 'all' ? timelineItems.length : timelineItems.filter((item) => item.categories.includes(id)).length);
const categoryLabel = (id) => t(`category${id[0].toUpperCase()}${id.slice(1)}`);
const toggleWhy = (item) => {
  openWhy.value = openWhy.value === item.en ? null : item.en;
};
const whyId = (item) => `why-${timelineItems.indexOf(item)}`;
const bigValue = (b) => (i18n.isEn ? b.en : b.value);
const bigCaption = (b) => (i18n.isEn ? b.enCaption : b.zh);

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onBeforeUnmount(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <article class="feature ach">
    <div class="progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></div>

    <header class="hero">
      <div class="hero-media">
        <img src="/images/cosmos/china-rocket-launch-1440.webp" alt="" width="1440" height="810" fetchpriority="high" />
      </div>
      <RouterLink class="back" :to="back"><span aria-hidden="true">←</span> {{ t('back') }}</RouterLink>
      <div class="hero-copy">
        <p class="kicker">{{ t('hero') }}</p>
        <h1>{{ local(hero.title) }}</h1>
        <p class="dek">{{ local(hero.dek) }}</p>
        <p class="meta">{{ t('meta') }} · {{ i18n.isEn ? '~10' : '约 10' }} {{ t('readTime') }}</p>
      </div>
    </header>

    <section class="stats" aria-label="milestones">
      <div v-for="s in hero.stats" :key="s.value" class="stat">
        <span class="big">{{ s.value }}</span>
        <span class="big-caption">{{ local(s) }}</span>
      </div>
    </section>

    <template v-for="(c, idx) in chapters" :key="c.id">
      <section :id="c.id" class="chapter" :aria-labelledby="`${c.id}-title`">
        <div class="column reveal">
          <header class="opener">
            <p class="numeral">{{ local(c.numeral) }}</p>
            <p class="kicker">{{ local(c.kicker) }}</p>
            <h2 :id="`${c.id}-title`">{{ local(c.title) }}</h2>
          </header>
          <p v-for="(p, i) in c.paragraphs" :key="i" :class="{ drop: i === 0 }">{{ local(p) }}</p>
          <aside v-if="c.bigNumber" class="big-callout">
            <span class="big-value">{{ bigValue(c.bigNumber) }}</span>
            <span class="big-caption">{{ bigCaption(c.bigNumber) }}</span>
          </aside>
          <ul class="milestones">
            <li v-for="m in c.milestones" :key="m.year + m.en"><span class="year">{{ m.year }}</span> {{ local(m) }}</li>
          </ul>
          <p v-if="c.apolloLink" class="link-line"><RouterLink :to="{ name: 'space-apollo-11' }">{{ i18n.isEn ? 'Read the Apollo 11 feature' : '阅读阿波罗 11 号专题' }} →</RouterLink></p>
          <p v-if="c.bridge" class="bridge">{{ local(c.bridge) }}</p>
        </div>

        <div v-if="c.figures?.length" class="figures reveal" :class="{ grid: c.figures.length > 1 }">
          <figure v-for="key in c.figures" :key="key" class="plate">
            <ResponsiveImage v-bind="figure(key)" loading="lazy" decoding="async" />
            <figcaption>
              <span class="caption">{{ local(achievementsImages[key].caption) }}</span>
              <span class="credit">{{ achievementsImages[key].credit }} · <a :href="achievementsImages[key].sourceUrl" target="_blank" rel="noopener noreferrer">{{ t('credit') }} ↗</a></span>
            </figcaption>
          </figure>
        </div>
      </section>
      <div v-if="c.id === 'air'" class="breakout reveal">
        <AchievementsDiagram scene="speed" :label="{ zh: '读图提示：X-1 的 313 米/秒（约 1,127 公里/时）比海平面声速 343 米/秒还小，因为它飞在约 13 公里高空，那里声速约 295 米/秒；313 ÷ 295 ≈ 1.06，所以仍是超音速。速度采用对数刻度，示意图，未按比例。', en: 'Reading tip: X-1’s 313 m/s (about 1,127 km/h) is below sea-level sound (343 m/s) because it flew at about 13 km, where sound travels at about 295 m/s; 313 ÷ 295 ≈ 1.06, so it was still supersonic. Logarithmic speed scale, schematic, not to scale.' }" :description="{ zh: '速度阶梯动画：从声速到帕克太阳探测器的约 192.22 公里每秒，条形按对数长度增长。', en: 'Speed ladder: bars grow on a logarithmic scale from the speed of sound to Parker Solar Probe’s 192.22 km/s.' }" />
      </div>
      <div v-if="c.id === 'orbit'" class="breakout reveal">
        <AchievementsDiagram scene="altitude" :label="{ zh: '高度刻度为对数刻度，示意图，未按比例。', en: 'Logarithmic altitude scale, schematic, not to scale.' }" :description="{ zh: '高度阶梯动画：从莱特飞行者的约 3 米起，沿对数刻度上升，依次经过客机高度、卡门线、国际空间站与月球距离。', en: 'Altitude ladder: a probe rises on a logarithmic scale from the Wright Flyer’s 3 metres past airliner height, the Kármán line, the ISS and the Moon.' }" />
      </div>
      <p v-if="idx < chapters.length - 1" class="star-rule" aria-hidden="true">✦</p>
    </template>

    <section id="china" class="chapter" aria-labelledby="china-title">
      <div class="column reveal">
        <header class="opener">
          <p class="kicker">{{ i18n.isEn ? 'A chapter for China' : '中国专章' }}</p>
          <h2 id="china-title">{{ local(china.title) }}</h2>
        </header>
        <p v-for="(p, i) in china.paragraphs" :key="i">{{ local(p) }}</p>
        <ul class="milestones">
          <li v-for="m in china.milestones" :key="m.year + m.en"><span class="year">{{ m.year }}</span> {{ local(m) }}</li>
        </ul>
      </div>
    </section>

    <section id="timeline" class="chapter timeline-section" aria-labelledby="timeline-title">
      <div class="column">
        <header class="opener">
          <p class="kicker">{{ t('timelineKicker') }}</p>
          <h2 id="timeline-title">{{ t('timelineTitle') }}</h2>
        </header>
        <div class="chips" role="group" :aria-label="t('timelineTitle')">
          <button v-for="f in filters" :key="f.id" type="button" class="chip" :aria-pressed="filter === f.id" @click="filter = f.id">
            {{ t(f.key) }} <span class="count">{{ countFor(f.id) }}</span>
          </button>
        </div>
        <transition-group name="tl" tag="ol" class="timeline">
          <li v-for="item in visibleItems" :key="item.en" class="tl-item" :class="{ right: visibleItems.indexOf(item) % 2 === 1 }">
            <span class="tl-year">{{ item.year }}</span>
            <div class="tl-card">
              <p class="tl-tags">
                <span v-for="c in item.categories" :key="c" class="tag">{{ categoryLabel(c) }}</span>
              </p>
              <p class="tl-label">{{ local(item) }}</p>
              <button type="button" class="tl-toggle" :aria-expanded="openWhy === item.en" :aria-controls="whyId(item)" @click="toggleWhy(item)">
                {{ t('whyLabel') }} <span aria-hidden="true">{{ openWhy === item.en ? '−' : '+' }}</span>
              </button>
              <p v-show="openWhy === item.en" :id="whyId(item)" class="tl-why">{{ local(item.why) }}</p>
            </div>
          </li>
        </transition-group>
      </div>
    </section>

    <section class="closing-section">
      <div class="column reveal">
        <p class="closing">{{ local(closing) }}</p>
      </div>
    </section>

    <footer class="sources">
      <div class="column">
        <h2>{{ t('sourcesTitle') }}</h2>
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
.ach {
  --history-accent: #f2c265;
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
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: min(100vh, 900px);
  overflow: hidden;
  color: #eef3fb;
}
.hero-media {
  position: absolute;
  inset: 0;
  z-index: -2;
}
.hero-media img {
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
    radial-gradient(ellipse 60% 55% at 18% 84%, rgba(3, 6, 11, .72), transparent 72%),
    linear-gradient(to top, #03060b 0%, rgba(3, 6, 11, .7) 22%, rgba(3, 6, 11, .18) 52%, rgba(3, 6, 11, 0) 78%);
  content: '';
}
.back {
  position: absolute;
  inset-block-start: 24px;
  inset-inline-start: var(--gutter);
  color: #d8e0ec;
  font-family: var(--font-sans);
  font-size: 14px;
  text-decoration: none;
}
.back:hover {
  color: #fff;
  text-decoration: underline;
}
.hero-copy {
  box-sizing: border-box;
  width: 100%;
  max-width: 1180px;
  margin-inline: auto;
  padding: clamp(120px, 18vh, 200px) var(--gutter) clamp(96px, 14vh, 150px);
}
.kicker {
  margin: 0 0 14px;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.hero h1 {
  max-width: 520px;
  margin: 0;
  font-family: var(--font-serif-cn);
  font-size: clamp(50px, 6.2vw, 96px);
  font-weight: 700;
  line-height: 1.12;
}
.dek {
  max-width: 24em;
  margin: 22px 0 0;
  color: #d8e0ec;
  font-size: clamp(18px, 1.8vw, 22px);
  line-height: 1.7;
}
.meta {
  margin: 20px 0 0;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 13px;
}
.stats {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px;
  width: min(1180px, calc(100% - 2 * var(--gutter)));
  margin: clamp(40px, 6vw, 72px) auto;
}
.stat {
  display: grid;
  gap: 8px;
  padding-inline-start: 16px;
  border-inline-start: 2px solid var(--history-accent);
}
.big {
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: clamp(36px, 4vw, 56px);
  font-weight: 500;
  line-height: 1;
}
.big-caption {
  color: var(--ink-2);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.5;
}
.chapter {
  padding-block: clamp(64px, 9vw, 120px);
  scroll-margin-block-start: calc(var(--header-height) + 24px);
}
.column {
  max-width: var(--column);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
.column > p,
.column > ul {
  margin: 0 0 1.2em;
  color: var(--ink-2);
  font-size: clamp(17px, 1.3vw, 19px);
  line-height: 1.95;
}
.column > p.drop {
  color: var(--ink);
  font-size: clamp(19px, 1.7vw, 22px);
  line-height: 1.75;
}
.opener {
  margin-block-end: clamp(32px, 4vw, 48px);
}
.numeral {
  margin: 0;
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: 22px;
}
.opener .kicker {
  margin-block: 10px 12px;
}
.opener h2 {
  margin: 0;
  font-family: var(--font-serif-cn);
  font-size: clamp(34px, 4.2vw, 54px);
  font-weight: 700;
  line-height: 1.16;
}
.big-callout {
  display: grid;
  gap: 6px;
  margin: 2em 0;
  padding-inline-start: 18px;
  border-inline-start: 3px solid var(--history-accent);
}
.big-value {
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: clamp(40px, 5vw, 64px);
  line-height: 1;
}
.big-callout .big-caption {
  font-size: 14px;
}
.milestones {
  margin: 0 0 1.4em;
  padding: 0;
  list-style: none;
  font-size: 15px;
}
.milestones li {
  padding-block: 8px;
  border-block-end: 1px solid var(--rule);
  color: var(--ink-2);
}
.year {
  display: inline-block;
  min-width: 4.2em;
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 600;
}
.link-line a {
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 15px;
  text-decoration: none;
}
.bridge {
  margin-block-start: 2.2em;
  padding-block-start: 1.2em;
  border-block-start: 1px solid var(--rule-strong);
  color: var(--ink) !important;
  font-style: italic;
}
.figures {
  width: min(1100px, calc(100% - 2 * var(--gutter)));
  margin: clamp(24px, 4vw, 48px) auto 0;
}
.figures.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2.4vw, 28px);
}
.plate {
  margin: 0;
}
.plate :deep(img) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
  background: rgba(255, 255, 255, .03);
  box-shadow: inset 0 0 0 1px var(--rule);
}
.plate figcaption {
  display: grid;
  gap: 6px;
  margin-block-start: 12px;
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.6;
  color: var(--ink-3);
}
.plate .caption {
  color: var(--ink-2);
}
.plate a {
  color: var(--history-accent);
  text-decoration: none;
}
.plate a:hover {
  text-decoration: underline;
}
.breakout {
  width: min(1100px, calc(100% - 2 * var(--gutter)));
  margin: clamp(24px, 4vw, 48px) auto 0;
}
.star-rule {
  margin: 0;
  padding-block: 8px;
  color: var(--rule-strong);
  text-align: center;
}
.closing-section {
  padding-block: clamp(40px, 6vw, 80px);
}
.closing {
  max-width: var(--column);
  margin: 0 auto !important;
  padding-block-start: 1.6em;
  padding-inline: var(--gutter);
  border-block-start: 1px solid var(--rule-strong);
  color: var(--ink) !important;
  font-size: clamp(19px, 1.6vw, 22px) !important;
  line-height: 2 !important;
}
.sources {
  padding-block: clamp(56px, 8vw, 100px);
  border-block-start: 1px solid var(--rule);
  background: rgba(255, 255, 255, .015);
}
.sources h2 {
  margin: 0 0 14px;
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
.sources a:hover {
  color: var(--ink);
  text-decoration: underline;
}
.timeline-section {
  padding-block-start: clamp(24px, 3vw, 40px);
}
.timeline-section .column {
  max-width: min(1180px, calc(100% - 2 * var(--gutter)));
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-block-end: 36px;
}
.chip {
  min-height: 36px;
  padding: 0 14px;
  border: 1px solid var(--rule-strong);
  border-radius: 999px;
  background: transparent;
  color: var(--ink-2);
  font-family: var(--font-sans);
  font-size: 14px;
  cursor: pointer;
}
.chip[aria-pressed='true'] {
  border-color: var(--history-accent);
  background: color-mix(in srgb, #f2c265 14%, transparent);
  color: var(--ink);
}
.count {
  margin-inline-start: 6px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}
.timeline {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 28px 48px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.timeline::before {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 50%;
  width: 1px;
  background: var(--rule-strong);
  content: '';
}
.tl-year {
  display: block;
  margin-block-end: 8px;
  color: var(--history-accent);
  font-family: var(--font-display);
  font-size: 30px;
  line-height: 1;
}
.tl-card {
  padding: 18px 20px;
  border: 1px solid var(--rule);
  border-radius: 8px;
  background: rgba(255, 255, 255, .02);
}
.tl-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0 0 10px;
}
.tag {
  padding: 2px 8px;
  border: 1px solid var(--rule-strong);
  border-radius: 999px;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 12px;
}
.tl-label {
  margin: 0 0 6px;
  color: var(--ink);
  font-size: 16px;
  line-height: 1.6;
}
.tl-toggle {
  min-height: 34px;
  padding: 0 10px;
  border: 0;
  border-radius: 6px;
  background: none;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 14px;
  cursor: pointer;
}
.tl-why {
  margin: 8px 0 0;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.8;
}
.tl-enter-active,
.tl-leave-active {
  transition: opacity .35s ease, transform .35s ease;
}
.tl-enter-from,
.tl-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
@media (prefers-reduced-motion: reduce) {
  .tl-enter-active,
  .tl-leave-active {
    transition: none;
  }
}
.reveal {
  animation: none;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal-rise linear;
      animation-timeline: view();
      animation-range: entry 0% entry 25%;
    }
  }
}
@keyframes reveal-rise {
  from {
    opacity: .55;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (max-width: 720px) {
  .stats {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .figures.grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .timeline {
    grid-template-columns: minmax(0, 1fr);
    padding-inline-start: 26px;
  }
  .timeline::before {
    inset-inline-start: 8px;
  }
  .back {
    inset-block-start: 16px;
  }
}
</style>
