<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import ApolloDiagram from '@/components/ApolloDiagram.vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { chapters, hero, sources } from '@/data/apollo-mission';
import { plateImage } from '@/data/cosmos';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.apollo.${key}`);
const local = (text) => (i18n.isEn ? text.en : text.zh);
const progress = ref(0);
const current = ref('bet');
const currentChapter = computed(() => chapters.find((c) => c.id === current.value) ?? chapters[0]);
const diagramLabel = (id) => chapters.find((c) => c.id === id)?.schematicNote ?? { zh: '', en: '' };
const cosmosBack = { name: 'discovery-space', hash: '#space-spaceflight' };
const moonwalkSource = 'https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=5903&mission=AS11&roll=40';
const bet = chapters[0];
const rocket = chapters[1];
const moon = chapters[2];
const descent = chapters[3];
const surface = chapters[4];
const hop = chapters[5];
const home = chapters[6];
const legacy = chapters[7];
const plate = (name, width = 1280, height = 1280) => plateImage(`/images/cosmos/apollo/${name}-1600.webp`, width, height);
const plateSizes = 'auto, min(92vw, 900px)';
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
  <article class="feature apollo">
    <div class="progress" aria-hidden="true"><span :style="{ transform: `scaleX(${progress})` }" /></div>
    <p class="chapter-indicator" :class="{ shown: progress > .02 }">
      <span>{{ currentChapter.numeral[i18n.isEn ? 'en' : 'zh'] }}</span>
      {{ local(currentChapter.title) }}
    </p>

    <header class="hero">
      <div class="hero-media">
        <ResponsiveImage
          src="/images/cosmos/apollo-moonwalk.webp"
          srcset="/images/cosmos/apollo-moonwalk-480.webp 480w, /images/cosmos/apollo-moonwalk-small.webp 900w, /images/cosmos/apollo-moonwalk-1440.webp 1440w, /images/cosmos/apollo-moonwalk.webp 1920w"
          avif-srcset="/images/cosmos/apollo-moonwalk-480.avif 480w, /images/cosmos/apollo-moonwalk-small.avif 900w, /images/cosmos/apollo-moonwalk-1440.avif 1440w, /images/cosmos/apollo-moonwalk.avif 1920w"
          sizes="100vw"
          width="1920"
          height="1080"
          fetchpriority="high"
          :alt="i18n.t('cosmos.mission.alt')"
        />
      </div>
      <RouterLink class="back" :to="cosmosBack"><span aria-hidden="true">←</span> {{ t('back') }}</RouterLink>
      <div class="hero-copy">
        <p class="kicker">{{ t('hero') }}</p>
        <h1>{{ local(hero.title) }}</h1>
        <p class="dek">{{ local(hero.dek) }}</p>
        <p class="meta">{{ t('meta') }} · {{ i18n.isEn ? '~12' : '约 12' }} {{ t('readTime') }}</p>
      </div>
      <a class="credit" :href="moonwalkSource" target="_blank" rel="noopener noreferrer">{{ local(hero.credit) }} ↗</a>
    </header>

    <section id="bet" class="chapter" aria-labelledby="bet-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(bet.numeral) }}</p>
          <p class="kicker">{{ local(bet.kicker) }}</p>
          <h2 id="bet-title">{{ local(bet.title) }}</h2>
        </header>
        <p class="drop">{{ local(bet.paragraphs[0]) }}</p>
        <p v-for="(p, i) in bet.paragraphs.slice(1)" :key="i">{{ local(p) }}</p>
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage v-bind="plate('earthrise')" :sizes="plateSizes" loading="lazy" decoding="async" :alt="local(bet.image.alt)" />
        <figcaption>
          <span class="caption">{{ i18n.isEn ? 'Earthrise over the lunar horizon, seen from Apollo 8.' : '阿波罗 8 号拍摄的地球升起。' }}</span>
          <span class="credit">{{ local(bet.image.credit) }} · {{ t('credit') }}: <a href="https://images.nasa.gov/details/AS08-14-2383" target="_blank" rel="noopener noreferrer">NASA Image Library ↗</a></span>
        </figcaption>
      </figure>
      <figure class="column pull-figure reveal">
        <blockquote class="pull">{{ local(bet.pull) }}</blockquote>
        <figcaption class="credit-line">{{ local(bet.pullCredit) }}</figcaption>
      </figure>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="rocket" class="chapter" aria-labelledby="rocket-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(rocket.numeral) }}</p>
          <p class="kicker">{{ local(rocket.kicker) }}</p>
          <h2 id="rocket-title">{{ local(rocket.title) }}</h2>
        </header>
        <p class="drop">{{ local(rocket.paragraphs[0]) }}</p>
        <p>{{ local(rocket.paragraphs[1]) }}</p>
      </div>
      <div class="column reveal crew">
        <article v-for="person in rocket.crew" :key="person.name.en" class="crew-card">
          <p class="crew-role">{{ local(person.role) }}</p>
          <h3>{{ local(person.name) }}</h3>
          <p>{{ local(person.line) }}</p>
        </article>
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage v-bind="plate('crew', 1280, 1027)" :sizes="plateSizes" loading="lazy" decoding="async" :alt="local(rocket.crewImage.alt)" />
        <figcaption>
          <span class="caption">{{ i18n.isEn ? 'The official Apollo 11 crew portrait.' : '阿波罗 11 号的官方航天员合影。' }}</span>
          <span class="credit">{{ local(rocket.crewImage.credit) }} · {{ t('credit') }}: <a href="https://images.nasa.gov/details/S69-31740" target="_blank" rel="noopener noreferrer">NASA Image Library ↗</a></span>
        </figcaption>
      </figure>
      <div class="column reveal">
        <p v-for="craft in rocket.craft" :key="craft.name.en" class="craft-line">
          <strong>{{ local(craft.name) }}</strong> · {{ local(craft.detail) }}
        </p>
      </div>
      <div class="breakout reveal">
        <ApolloDiagram scene="saturn" :label="{ zh: '示意图，未按比例。阶段高度为示意。', en: 'Schematic, not to scale. Stage heights are illustrative.' }" :description="{ zh: '土星五号分级动画：第一级在约 2 分 40 秒后分离，第二级之后，第三级将飞船送入地球停泊轨道，并在 2 时 44 分 16 秒进行奔月入射。可拖动时间滑块。', en: 'Saturn V staging animation: the first stage separates at about 2 minutes 40 seconds, the second stage follows, and the third stage places the spacecraft in Earth parking orbit before trans-lunar injection at 2:44:16. Drag the time slider.' }" />
        <p class="invite">{{ local(rocket.paragraphs2[0]) }}</p>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="moon" class="chapter" aria-labelledby="moon-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(moon.numeral) }}</p>
          <p class="kicker">{{ local(moon.kicker) }}</p>
          <h2 id="moon-title">{{ local(moon.title) }}</h2>
        </header>
        <p class="drop">{{ local(moon.paragraphs[0]) }}</p>
        <p>{{ local(moon.paragraphs[1]) }}</p>
        <p>{{ local(moon.paragraphs[2]) }}</p>
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage v-bind="plate('full-moon-from-apollo-11', 1273)" :sizes="plateSizes" loading="lazy" decoding="async" :alt="local(moon.moonImage.alt)" />
        <figcaption>
          <span class="caption">{{ i18n.isEn ? 'The full Moon, seen from the Apollo 11 spacecraft.' : '阿波罗 11 号飞船上看到的满月。' }}</span>
          <span class="credit">{{ local(moon.moonImage.credit) }} · {{ t('credit') }}: <a href="https://images.nasa.gov/details/AS11-44-6667" target="_blank" rel="noopener noreferrer">NASA Image Library ↗</a></span>
        </figcaption>
      </figure>
      <div class="breakout reveal">
        <ApolloDiagram scene="moonmap" :label="moon.schematicNote" :description="{ zh: '奔月路线示意图：地球、月球与飞船的轨迹，带有任务时间滑块。', en: 'Schematic Earth–Moon map: the translunar path, lunar orbit, landing, ascent, return and splashdown, with a mission-time slider.' }" />
      </div>
      <div class="column reveal">
        <p class="small">{{ local(moon.dateNote) }}</p>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="descent" class="chapter" aria-labelledby="descent-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(descent.numeral) }}</p>
          <p class="kicker">{{ local(descent.kicker) }}</p>
          <h2 id="descent-title">{{ local(descent.title) }}</h2>
        </header>
        <p class="drop">{{ local(descent.paragraphs[0]) }}</p>
        <p>{{ local(descent.paragraphs[1]) }}</p>
      </div>
      <div class="breakout reveal">
        <ApolloDiagram scene="descent" :label="descent.schematicNote" :description="{ zh: '登月舱下降动画：制动、接近、手动飞越巨石区并降落，附程序警报标记。', en: 'Lunar module descent animation: braking, approach, manual flight past a boulder field and touchdown, with program alarm markers.' }" />
      </div>
      <div class="column reveal">
        <p>{{ local(descent.paragraphs[2]) }}</p>
        <p>{{ local(descent.paragraphs[3]) }}</p>
        <p class="small">{{ local(descent.landing) }}</p>
        <blockquote class="pull">{{ local(descent.pull) }}</blockquote>
        <figcaption class="credit-line">{{ local(descent.pullCredit) }}</figcaption>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="surface" class="chapter" aria-labelledby="surface-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(surface.numeral) }}</p>
          <p class="kicker">{{ local(surface.kicker) }}</p>
          <h2 id="surface-title">{{ local(surface.title) }}</h2>
        </header>
        <p class="drop">{{ local(surface.paragraphs[0]) }}</p>
        <div class="big-numbers">
          <div v-for="item in surface.bigNumbers" :key="item.value" class="big-number">
            <span class="big">{{ item.value }}</span>
            <span class="big-caption">{{ local(item) }}</span>
          </div>
        </div>
        <blockquote class="plaque">{{ local(surface.plaque) }}</blockquote>
        <ul class="experiments">
          <li v-for="(item, i) in surface.experiments" :key="i">{{ local(item) }}</li>
        </ul>
        <p>{{ local(surface.aldrin) }}</p>
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage v-bind="plate('bootprint')" :sizes="plateSizes" loading="lazy" decoding="async" :alt="i18n.isEn ? 'Close-up of a bootprint in the lunar regolith, with fine dust texture.' : '月面松软尘土上的一枚靴印，细微的尘土纹理清晰可见。'" />
        <figcaption>
          <span class="caption">{{ i18n.isEn ? 'A bootprint in the lunar soil, Apollo 11.' : '阿波罗 11 号留在月面土壤中的靴印。' }}</span>
          <span class="credit">NASA · AS11-40-5877 · {{ t('credit') }}: <a href="https://images.nasa.gov/details/as11-40-5877" target="_blank" rel="noopener noreferrer">NASA Image Library ↗</a></span>
        </figcaption>
      </figure>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="hop" class="chapter" aria-labelledby="hop-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(hop.numeral) }}</p>
          <p class="kicker">{{ local(hop.kicker) }}</p>
          <h2 id="hop-title">{{ local(hop.title) }}</h2>
        </header>
        <p class="drop">{{ local(hop.paragraphs[0]) }}</p>
        <p>{{ local(hop.paragraphs[1]) }}</p>
      </div>
      <div class="breakout reveal">
        <ApolloDiagram scene="jump" :label="{ zh: '两个世界的跳跃，同样的起跳速度。高度与空中时间按重力计算。', en: 'Two worlds, one take-off speed. Heights and air times follow from gravity.' }" :description="{ zh: '地球与月球上的跳跃对比：同样的起跳速度，月球上的跳跃高约六倍，空中时间约长 2.45 倍。', en: 'Jump comparison on Earth and the Moon: at the same take-off speed the lunar jump is about six times higher and stays aloft about 2.45 times longer.' }" />
        <p class="small">{{ t('jumpNote') }}</p>
      </div>
      <div class="column reveal">
        <p class="link-line"><RouterLink :to="{ name: 'space-how-it-works', hash: '#gravity' }">{{ local(hop.link) }} →</RouterLink></p>
      </div>
    </section>

    <p class="star-rule" aria-hidden="true">✦</p>

    <section id="home" class="chapter" aria-labelledby="home-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(home.numeral) }}</p>
          <p class="kicker">{{ local(home.kicker) }}</p>
          <h2 id="home-title">{{ local(home.title) }}</h2>
        </header>
        <p class="drop">{{ local(home.paragraphs[0]) }}</p>
        <p>{{ local(home.paragraphs[1]) }}</p>
        <p>{{ local(home.paragraphs[2]) }}</p>
      </div>
      <div class="breakout reveal">
        <ApolloDiagram scene="reentry" :label="home.reentryDesc" :description="home.reentryDesc" />
      </div>
      <figure class="plate breakout-plate reveal">
        <ResponsiveImage v-bind="plate('recovery')" :sizes="plateSizes" loading="lazy" decoding="async" :alt="i18n.isEn ? 'The Apollo 11 command module suspended above the Pacific Ocean, being lifted toward the recovery ship.' : '阿波罗 11 号指令舱悬吊在太平洋上空，被吊向回收舰。'" />
        <figcaption>
          <span class="caption">{{ i18n.isEn ? 'Recovery of the Apollo 11 command module after splashdown.' : '阿波罗 11 号溅落后，指令舱被回收。' }}</span>
          <span class="credit">NASA · S69-21783 · {{ t('credit') }}: <a href="https://images.nasa.gov/details/S69-21783" target="_blank" rel="noopener noreferrer">NASA Image Library ↗</a></span>
        </figcaption>
      </figure>
    </section>

    <section id="legacy" class="chapter" aria-labelledby="legacy-title">
      <div class="column reveal">
        <header class="opener">
          <p class="numeral">{{ local(legacy.numeral) }}</p>
          <p class="kicker">{{ local(legacy.kicker) }}</p>
          <h2 id="legacy-title">{{ local(legacy.title) }}</h2>
        </header>
        <p class="drop">{{ local(legacy.paragraphs[0]) }}</p>
        <p>{{ local(legacy.paragraphs[1]) }}</p>
        <p>{{ local(legacy.paragraphs[2]) }}</p>
        <p class="closing">{{ local(legacy.closing) }}</p>
      </div>
    </section>

    <footer class="sources">
      <div class="column">
        <h2>{{ t('sourcesTitle') }}</h2>
        <p class="reading-credit">{{ t('readingCredit') }}</p>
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
.apollo {
  --history-accent: #fc3d21;
  --gold: #f2c265;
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
  transition: opacity .4s ease;
  pointer-events: none;
}
.chapter-indicator.shown {
  opacity: 1;
}
.chapter-indicator span {
  color: var(--gold);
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
  margin: 0 0 16px;
  color: var(--gold);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.hero h1 {
  margin: 0;
  max-width: 13em;
  font-family: var(--font-serif-cn);
  font-size: clamp(48px, 7.6vw, 108px);
  font-weight: 700;
  line-height: 1.12;
}
.dek {
  max-width: 32em;
  margin: 24px 0 0;
  color: #d8e0ec;
  font-size: clamp(18px, 1.8vw, 22px);
  line-height: 1.7;
}
.meta {
  margin: 22px 0 0;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .06em;
}
.credit {
  position: absolute;
  inset-block-end: 16px;
  inset-inline-end: var(--gutter);
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 12px;
  text-decoration: none;
}
.credit:hover {
  color: var(--ink);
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
.column > div > p {
  margin: 0 0 1.2em;
  color: var(--ink-2);
  font-size: clamp(17px, 1.3vw, 19px);
  line-height: 1.95;
}
.column p.drop {
  color: var(--ink);
  font-size: clamp(19px, 1.7vw, 23px);
  line-height: 1.75;
}
.column p.small,
.small {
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
.pull-figure {
  margin: 0 auto;
}
.pull {
  margin: 1.4em 0 .6em;
  padding-inline-start: 22px;
  border-inline-start: 2px solid var(--history-accent);
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(28px, 3.4vw, 42px);
  font-style: italic;
  font-weight: 500;
  line-height: 1.3;
}
.credit-line {
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 13px;
}
.crew {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}
.crew-card {
  padding: 22px;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, .02);
}
.crew-card h3 {
  margin: 4px 0 8px;
  color: var(--ink);
  font-family: var(--font-serif-cn);
  font-size: 22px;
}
.crew-card p {
  margin: 0;
  color: var(--ink-2);
  font-size: 15px;
  line-height: 1.7;
}
.crew-role {
  color: var(--gold) !important;
  font-family: var(--font-sans);
  font-size: 12px !important;
  letter-spacing: .08em;
}
.craft-line strong {
  color: var(--ink);
}
.invite {
  margin: 14px 0 0;
  color: var(--gold);
  font-family: var(--font-display);
  font-size: 22px;
  font-style: italic;
  text-align: center;
}
.big-numbers {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 2em 0;
}
.big-number {
  padding-inline-start: 18px;
  border-inline-start: 2px solid var(--history-accent);
}
.big {
  display: block;
  color: var(--gold);
  font-family: var(--font-display);
  font-size: clamp(48px, 6vw, 76px);
  font-weight: 500;
  line-height: 1;
}
.big-caption {
  display: block;
  margin-block-start: 8px;
  color: var(--ink-2);
  font-family: var(--font-sans);
  font-size: 14px;
}
.plaque {
  margin: 1.6em 0;
  padding: 18px 22px;
  border: 1px solid var(--rule-strong);
  color: var(--ink);
  font-family: var(--font-display);
  font-size: clamp(20px, 2.2vw, 26px);
  font-style: italic;
  line-height: 1.5;
}
.experiments {
  margin: 0 0 1.2em;
  padding-inline-start: 20px;
  color: var(--ink-2);
  font-size: clamp(16px, 1.25vw, 17px);
  line-height: 1.9;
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
}
.plate .credit {
  position: static;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 12px;
}
.plate .credit a {
  color: var(--ink-2);
}
.breakout-plate {
  width: min(900px, calc(100% - 2 * var(--gutter)));
  margin: clamp(48px, 7vw, 90px) auto 0;
}
.link-line a {
  color: var(--gold);
  font-family: var(--font-sans);
  font-size: 15px;
  text-decoration: none;
}
.link-line a:hover {
  text-decoration: underline;
}
.closing {
  margin-block-start: 2em !important;
  padding-block-start: 1.6em;
  border-block-start: 1px solid var(--rule-strong);
  color: var(--ink) !important;
}
.sources {
  padding-block: clamp(56px, 8vw, 100px);
  border-block-start: 1px solid var(--rule);
  background: rgba(255, 255, 255, .015);
}
.sources h2 {
  margin: 0 0 10px;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 18px;
}
.reading-credit {
  margin: 0 0 16px;
  color: var(--ink-3);
  font-family: var(--font-sans);
  font-size: 13px;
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
  .crew,
  .big-numbers {
    grid-template-columns: minmax(0, 1fr);
  }
  .hero {
    min-height: 88vh;
  }
  .back {
    inset-block-start: 16px;
  }
  .credit {
    display: none;
  }
  .chapter-indicator {
    inset-block-end: 14px;
    inset-inline-end: 14px;
    font-size: 11px;
  }
}
</style>
