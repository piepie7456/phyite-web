<script setup>
import { computed } from 'vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import SaturnArtwork from '@/components/SaturnArtwork.vue';
import { skyGuides } from '@/data/cosmos';
import { earthset } from '@/data/cosmos-hero';
import { useI18n } from '@/stores/i18n';
import { vPauseOffscreen } from '@/utils/viewport';

const i18n = useI18n();
const earthsetSource = 'https://www.nasa.gov/image-article/earthset/';
const firstStepSource = 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.step.html#1092413';
const moonwalkSource = 'https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=5903&mission=AS11&roll=40';
const quoteParts = computed(() => i18n.t('cosmos.quote').split(/([宇宙])/));

// 滚动进入视口时渐显（首屏之外的区块使用；无 IntersectionObserver 时直接显示）
const reveals = new WeakMap();
const vReveal = {
  mounted(el) {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('rv');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('rv-in');
      observer.disconnect();
    }, { rootMargin: '0px 0px 80px 0px' });
    observer.observe(el);
    reveals.set(el, observer);
  },
  unmounted(el) {
    reveals.get(el)?.disconnect();
  },
};
</script>

<template>
  <article class="cosmos">
    <section id="space-top" v-pause-offscreen class="hero" aria-labelledby="space-title" tabindex="-1">
      <div class="hero-media">
        <ResponsiveImage
          fetchpriority="high"
          :sizes="earthset.sizes"
          :srcset="earthset.srcset"
          :avif-srcset="earthset.avifSrcset"
          :src="earthset.src"
          width="2160"
          height="1440"
          :alt="i18n.t('cosmos.earthsetAlt')"
        />
      </div>
      <div class="starfield" aria-hidden="true"></div>
      <div class="container hero-layout">
        <div class="hero-copy">
          <p class="category fade-up">{{ i18n.t('cosmos.kicker') }}</p>
          <figure class="cosmos-quote hero-quote fade-up" style="--delay: .15s">
            <blockquote>
              <h1 id="space-title" class="quote-text" lang="zh-CN">
                <template v-for="(part, index) in quoteParts" :key="index">
                  <strong v-if="index % 2 === 1" class="quote-emphasis">{{ part }}</strong>
                  <template v-else>{{ part }}</template>
                </template>
              </h1>
              <p class="quote-translation" lang="en">{{ i18n.t('cosmos.quoteTranslation') }}</p>
            </blockquote>
            <figcaption class="quote-attribution" lang="zh-CN">{{ i18n.t('cosmos.quoteAttribution') }}</figcaption>
          </figure>
          <div class="hero-actions">
            <a href="#space-solar-system" class="space-button observe-link fade-up" style="--delay: .35s">
              {{ i18n.t('cosmos.observe') }}
              <span aria-hidden="true">↓</span>
            </a>
            <a class="hero-credit space-image-credit" :href="earthsetSource" target="_blank" rel="noopener noreferrer" :title="i18n.t('cosmos.earthsetCredit')">
              {{ i18n.t('cosmos.earthset') }} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="space-solar-system" v-pause-offscreen class="solar-section" aria-labelledby="space-solar-title" tabindex="-1">
      <div class="starfield" aria-hidden="true"></div>
      <div class="container solar-layout">
        <div v-reveal class="solar-copy">
          <h2 id="space-solar-title">{{ i18n.t('cosmos.solarTitle') }}</h2>
          <p>{{ i18n.t('cosmos.solarIntro') }}</p>
          <div class="solar-actions">
            <RouterLink class="space-button" :to="{ name: 'space-solar-viewer' }">
              {{ i18n.t('cosmos.solar.entry') }} <span aria-hidden="true">→</span>
            </RouterLink>
            <RouterLink class="space-button" :to="{ name: 'space-planets' }">
              {{ i18n.t('cosmos.solar.bodies') }} <span aria-hidden="true">→</span>
            </RouterLink>
          </div>
        </div>
        <div class="solar-stage">
          <span class="orbit-ring" aria-hidden="true"></span>
          <SaturnArtwork class="solar-art" />
        </div>
      </div>
    </section>

    <section id="space-observations" class="sky" aria-labelledby="space-observations-title" tabindex="-1">
      <div class="container chapter">
        <header v-reveal class="chapter-heading">
          <h2 id="space-observations-title">{{ i18n.t('cosmos.skyTitle') }}</h2>
        </header>
        <div class="sky-grid">
          <article v-for="guide in skyGuides" :key="guide.id" class="sky-card">
            <figure class="sky-media" :class="{ 'has-credit': guide.photo }">
              <ResponsiveImage
                v-bind="guide.image"
                loading="lazy"
                decoding="async"
                sizes="auto, (max-width: 600px) 92vw, (max-width: 940px) 40vw, min(30vw, 370px)"
                :alt="i18n.t(`cosmos.sky.${guide.id}.alt`)"
              />
              <figcaption v-if="guide.photo">
                <a class="source-link" :href="guide.photo" target="_blank" rel="noopener noreferrer" :title="guide.credit">
                  {{ i18n.t(`cosmos.sky.${guide.id}.photoCaption`) }} <span aria-hidden="true">↗</span>
                </a>
              </figcaption>
            </figure>
            <div class="sky-copy">
              <h3>{{ i18n.t(`cosmos.sky.${guide.id}.title`) }}</h3>
              <p>{{ i18n.t(`cosmos.sky.${guide.id}.description`) }}</p>
              <RouterLink class="space-button guide-link" :to="{ name: guide.route }">
                {{ i18n.t(`cosmos.sky.${guide.id}.link`) }} <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="space-aviation" class="aviation" aria-labelledby="space-aviation-title" tabindex="-1">
      <div class="container aviation-layout">
        <div v-reveal class="aviation-copy">
          <h2 id="space-aviation-title">{{ i18n.t('cosmos.aviationTitle') }}</h2>
          <figure class="cosmos-quote aviation-quote">
            <blockquote>
              <p class="quote-text" lang="zh-CN">大鹏一日同风起，扶摇直上九万里。</p>
              <p class="quote-translation" lang="en">The mighty Roc shall rise upon the wind, and soar ninety thousand miles into the heavens.</p>
            </blockquote>
            <figcaption class="quote-attribution" lang="zh-CN">—— 李白《上李邕》</figcaption>
          </figure>
          <p>{{ i18n.t('cosmos.aviationIntro') }}</p>
          <RouterLink class="space-button" :to="{ name: 'space-aviation' }">
            {{ i18n.t('cosmos.aviationLink') }} <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
      <div class="aviation-photo">
        <ResponsiveImage
          src="/images/cosmos/j20-960.webp"
          srcset="/images/cosmos/j20-480.webp 480w, /images/cosmos/j20-960.webp 960w, /images/cosmos/j20-1586.webp 1586w"
          sizes="(max-width: 720px) 100vw, (orientation: portrait) 100vw, 66vw"
          width="1586" height="992" loading="lazy" decoding="async"
          :alt="i18n.isEn ? 'J-20' : '歼-20'"
        />
      </div>
      <div class="container mission-caption">
        <a class="space-image-credit" href="https://ecywang.com/image3512352809350952.html" target="_blank" rel="noopener noreferrer">
          {{ i18n.isEn ? 'J-20 · Image source' : '歼-20 · 图源' }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <section id="space-spaceflight" class="mission" aria-labelledby="space-spaceflight-title" tabindex="-1">
      <div class="container mission-layout">
        <div v-reveal class="mission-copy">
          <h2 id="space-spaceflight-title">{{ i18n.t('cosmos.flightTitle') }}</h2>
          <p class="category"><span><time datetime="1969">1969</time> · {{ i18n.t('cosmos.mission.apollo') }}</span></p>
          <figure class="cosmos-quote mission-quote">
            <blockquote :cite="firstStepSource">
              <p class="quote-text" lang="zh-CN">{{ i18n.t('cosmos.mission.quote') }}</p>
              <p class="quote-translation" lang="en">{{ i18n.t('cosmos.mission.quoteOriginal') }}</p>
            </blockquote>
            <figcaption class="quote-attribution">
                {{ i18n.t('cosmos.mission.quoteCredit') }}
            </figcaption>
          </figure>
          <RouterLink class="space-button mission-link" :to="{ name: 'space-spaceflight' }">
            {{ i18n.t('cosmos.flightLink') }} <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
      <div class="mission-photo">
        <ResponsiveImage
          loading="lazy"
          decoding="async"
          sizes="(max-width: 720px) 100vw, min(72vw, 1440px)"
          avif-srcset="/images/cosmos/apollo-moonwalk-480.avif 480w, /images/cosmos/apollo-moonwalk-small.avif 900w, /images/cosmos/apollo-moonwalk-1440.avif 1440w, /images/cosmos/apollo-moonwalk.avif 1920w"
          srcset="/images/cosmos/apollo-moonwalk-480.webp 480w, /images/cosmos/apollo-moonwalk-small.webp 900w, /images/cosmos/apollo-moonwalk-1440.webp 1440w, /images/cosmos/apollo-moonwalk.webp 1920w"
          src="/images/cosmos/apollo-moonwalk.webp"
          width="1920"
          height="1288"
          :alt="i18n.t('cosmos.mission.alt')"
        />
      </div>
      <div class="container mission-caption">
        <a class="space-image-credit" :href="moonwalkSource" target="_blank" rel="noopener noreferrer" :title="i18n.t('cosmos.mission.photoCredit')">
          {{ i18n.t('cosmos.mission.photoCaption') }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <section id="space-achievements" class="achievements" aria-labelledby="space-achievements-title" tabindex="-1">
      <div class="achievements-photo">
        <ResponsiveImage
          loading="lazy"
          decoding="async"
          sizes="(max-width: 720px) max(100vw, clamp(462px, 146vw, 782px)), 100vw"
          srcset="/images/cosmos/china-rocket-launch-small.webp 960w, /images/cosmos/china-rocket-launch-1440.webp 1440w, /images/cosmos/china-rocket-launch.webp 2240w"
          src="/images/cosmos/china-rocket-launch.webp"
          width="2240"
          height="1260"
          :alt="i18n.t('cosmos.achievements.alt')"
        />
      </div>
      <div v-reveal class="container achievements-heading">
        <h2 id="space-achievements-title">{{ i18n.t('cosmos.achievements.title') }}</h2>
        <p class="achievements-intro">{{ i18n.t('cosmos.achievementsIntro') }}</p>
        <RouterLink class="space-button achievements-link" :to="{ name: 'space-achievements' }">
          {{ i18n.t('cosmos.achievementsLink') }} <span aria-hidden="true">→</span>
        </RouterLink>
      </div>
    </section>
  </article>
</template>

<style scoped>
@font-face {
  font-family: 'Cosmos Quote Serif';
  src: url('../assets/fonts/cosmos-quotes-serif.woff2') format('woff2');
  font-style: normal;
  font-weight: 200 900;
  font-display: swap;
}

.cosmos {
  --space-bg: #020406;
  --space-panel: #070b11;
  --space-panel-2: #0d131b;
  --space-text: #f4f6f8;
  --space-muted: #bcc7d4;
  --space-dim: #9daebe;
  --space-line: rgba(255, 255, 255, .16);
  --space-line-strong: rgba(255, 255, 255, .38);
  --nasa-red: #fc3d21;
  --nasa-blue: #57a7ff;
  --math: #fc3d21;
  --physics: #83bcff;
  --gold: #fc3d21;
  color: var(--space-text);
  background: var(--space-bg);
}
.cosmos section {
  scroll-margin-block-start: var(--header-height);
  border-color: var(--space-line);
}
/* 章节编号：「— 01」小标 */
.cosmos h2::before {
  display: block;
  margin-block-end: .55em;
  color: var(--nasa-red);
  font-family: var(--font-display);
  font-size: 15px;
  font-style: italic;
  font-weight: 600;
  letter-spacing: .24em;
  line-height: 1.5;
  text-shadow: none;
}
.solar-copy h2::before {
  content: '— 01';
}
.chapter-heading h2::before {
  content: '— 02';
}
.aviation-copy h2::before {
  content: '— 03';
}
.mission-copy h2::before {
  content: '— 04';
}
.achievements-heading h2::before {
  content: '— 05';
}
/* 滚动渐显 */
.rv {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity .55s var(--ease), transform .55s var(--ease);
}
.rv-in {
  opacity: 1;
  transform: none;
}
/* 静态星点层 + 缓慢明灭 */
.starfield {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background:
    radial-gradient(1.2px 1.2px at 8% 22%, #fff, transparent),
    radial-gradient(1px 1px at 17% 68%, #dfe8ff, transparent),
    radial-gradient(1.5px 1.5px at 26% 12%, #fff, transparent),
    radial-gradient(1px 1px at 34% 82%, #fff, transparent),
    radial-gradient(1.3px 1.3px at 43% 38%, #cfe0ff, transparent),
    radial-gradient(1px 1px at 52% 9%, #fff, transparent),
    radial-gradient(1.6px 1.6px at 61% 74%, #ffe9d1, transparent),
    radial-gradient(1px 1px at 69% 28%, #fff, transparent),
    radial-gradient(1.2px 1.2px at 77% 58%, #dfe8ff, transparent),
    radial-gradient(1px 1px at 86% 16%, #fff, transparent),
    radial-gradient(1.4px 1.4px at 93% 84%, #fff, transparent),
    radial-gradient(1px 1px at 4% 90%, #fff, transparent),
    radial-gradient(1px 1px at 58% 92%, #cfe0ff, transparent),
    radial-gradient(1.2px 1.2px at 98% 44%, #fff, transparent);
  opacity: .42;
  animation: twinkle 7s ease-in-out infinite alternate;
}
.starfield::before {
  position: absolute;
  inset: 0;
  content: '';
  background:
    linear-gradient(rgba(255, 255, 255, .045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, .045) 1px, transparent 1px);
  background-size: 88px 88px;
  mask-image: linear-gradient(180deg, rgba(0, 0, 0, .9), transparent 76%);
  opacity: .3;
}
@keyframes twinkle {
  to { opacity: .22; }
}
.hero {
  position: relative;
  overflow: hidden;
  border-block-end: 1px solid var(--space-line);
  background: #000;
}
.hero-media {
  position: absolute;
  z-index: 0;
  inset: 0 0 0 36%;
  overflow: hidden;
}
.hero-media :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 20% 54%;
}
.hero-media::after {
  position: absolute;
  inset: 0;
  content: '';
  background:
    linear-gradient(90deg, #000, rgba(0, 0, 0, .74) 12%, rgba(0, 0, 0, .2) 30%, transparent 49%),
    linear-gradient(0deg, #000, rgba(0, 0, 0, .49) 10%, transparent 31%);
}
.hero-layout {
  position: relative;
  z-index: 2;
  display: grid;
  align-items: end;
  min-height: max(560px, calc(100svh - var(--header-height)));
  padding-block: 80px clamp(130px, 19svh, 220px);
}
.hero-copy {
  width: min(640px, 59%);
}
.hero-copy,
.aviation-copy,
.mission-copy {
  container-type: inline-size;
}
.category {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--space-muted);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: .16em;
  text-transform: uppercase;
}
.category::before {
  width: 34px;
  height: 3px;
  content: '';
  background: var(--nasa-red);
}
.cosmos-quote,
.cosmos-quote blockquote {
  margin: 0;
}
h2,
h3 {
  color: var(--space-text);
  font-family: var(--font-sans);
  font-weight: 800;
}
.hero-quote .quote-text,
.hero-quote .quote-translation {
  white-space: nowrap;
}
.quote-text {
  margin-block-start: 13px;
  color: var(--space-text);
  font-family: 'Cosmos Quote Serif', var(--font-serif-cn);
  font-size: min(52px, 7.6cqi);
  font-weight: 600;
  line-height: 1.5;
  letter-spacing: .03em;
  text-shadow: 0 2px 30px rgba(0, 0, 0, .78);
}
.quote-emphasis {
  color: var(--nasa-red);
  font-size: 1.12em;
  font-weight: 700;
  line-height: 1;
  text-shadow: 0 0 24px rgba(252, 61, 33, .48);
}
.quote-translation {
  margin-block-start: 14px;
  color: var(--space-muted);
  font-family: var(--font-display);
  font-size: min(27px, 5cqi);
  font-style: italic;
  line-height: 1.4;
  letter-spacing: .01em;
}
.quote-attribution {
  font-family: SimSun, '宋体', 'Songti SC', 'Noto Serif CJK SC', serif;
  margin-block-start: 16px;
  color: var(--space-dim);
  font-size: clamp(17px, 1.35vw, 20px);
  letter-spacing: .08em;
}
.hero-actions {
  margin-block-start: 32px;
}
.observe-link {
  --space-arrow-shift: translateY(3px);
  min-width: 170px;
}
.hero-credit {
  position: absolute;
  right: var(--gutter);
  bottom: 24px;
  justify-self: start;
}
@media (min-width: 721px) {
  .hero-credit {
    padding: 0 12px 0 0;
    background: transparent;
    border-inline-start: 0;
    border-inline-end: 3px solid var(--nasa-red);
    color: var(--space-text);
    text-align: end;
  }
}
.hero-credit:hover,
.source-link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.chapter {
  padding-block: clamp(54px, 7vw, 104px);
}
.chapter-heading {
  margin-block-end: clamp(25px, 3.3vw, 46px);
}
.chapter-heading h2 {
  font-size: clamp(36px, 4.7vw, 66px);
  line-height: 1.15;
}
.solar-section {
  isolation: isolate;
  position: relative;
  overflow: hidden;
  border-block-start: 1px solid var(--space-line);
  background: #030507;
}
.solar-section::before {
  position: absolute;
  inset: 0;
  z-index: 0;
  content: '';
  background:
    radial-gradient(ellipse at 76% 45%, rgba(87, 167, 255, .16), transparent 44%),
    radial-gradient(ellipse at 24% 70%, rgba(252, 61, 33, .06), transparent 34%);
  pointer-events: none;
}
.solar-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, .82fr) minmax(0, 1.18fr);
  align-items: center;
  gap: clamp(20px, 4vw, 60px);
  min-height: clamp(430px, 52vw, 620px);
  padding-block: clamp(24px, 4vw, 48px);
}
.solar-stage {
  position: relative;
  width: 100%;
  max-width: 555px;
  justify-self: end;
}
.solar-stage :deep(.solar-art) {
  position: relative;
  animation: float 9s ease-in-out infinite alternate;
}
.offscreen .starfield,
.offscreen .solar-stage :deep(.solar-art) {
  animation-play-state: paused;
}
@keyframes float {
  to { transform: translate3d(0, -10px, 0); }
}
/* 土星外围的同心轨道环（仅装饰） */
.orbit-ring {
  position: absolute;
  inset: 0;
  border: 1px solid rgba(131, 188, 255, .2);
  border-radius: 50%;
  box-shadow: 0 0 0 clamp(11px, 1.4vw, 20px) rgba(131, 188, 255, .045),
    0 0 0 clamp(22px, 2.8vw, 40px) rgba(131, 188, 255, .025);
}
.solar-copy h2 {
  font-size: clamp(36px, 4.7vw, 66px);
  line-height: 1.02;
  text-wrap: balance;
}
.solar-copy p {
  max-width: 42ch;
  margin-block-start: clamp(14px, 2vw, 22px);
  color: var(--space-muted);
  font-size: clamp(15px, 1.5vw, 19px);
}
.solar-actions {
  display: grid;
  justify-items: start;
  gap: 8px;
  margin-block-start: 20px;
}
.solar-actions .space-button {
  gap: 16px;
  min-height: 46px;
  max-width: 100%;
  padding: 8px 18px;
  font-size: 14px;
}
.sky {
  position: relative;
  overflow: hidden;
  border-block: 1px solid var(--space-line);
  background: #040608;
}
.sky::before {
  position: absolute;
  inset: 0;
  content: '';
  background:
    linear-gradient(rgba(255, 255, 255, .03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, .03) 1px, transparent 1px),
    radial-gradient(ellipse at 50% 0%, rgba(87, 167, 255, .1), transparent 44%);
  background-size: 96px 96px, 96px 96px, auto;
  pointer-events: none;
}
.sky .chapter {
  position: relative;
}
.sky-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(16px, 2vw, 26px);

}
.sky-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--space-line);
  border-radius: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, .045), rgba(255, 255, 255, .012) 44%), #080c12;
  box-shadow: none;
}
.sky-media {
  position: relative;
  margin: 0;
  overflow: hidden;
  border-block-end: 1px solid var(--space-line);
}
.sky-media.has-credit::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(180deg, transparent 55%, rgba(2, 4, 6, .78));
  pointer-events: none;
}
.sky-media :deep(img) {
  width: 100%;
  height: auto;
  aspect-ratio: 1160 / 680;
  object-fit: cover;
  background: #05070b;

}
.sky-media figcaption {
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 24px 14px 10px;
}
.sky-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 22px clamp(18px, 2vw, 26px) 24px;
}
.sky-copy h3 {
  font-size: clamp(21px, 2vw, 27px);
  line-height: 1.22;
  letter-spacing: 0;
}
.sky-copy p {
  margin-block: 12px 24px;
  color: var(--space-muted);
  font-size: 15px;
}
.source-link {
  color: var(--space-muted);
  font-size: 12px;
}
.guide-link {
  gap: 10px;
  align-self: flex-start;
  min-height: 44px;
  margin-block-start: auto;
  padding: 8px 14px;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: .04em;
}
.aviation-photo {
  grid-area: 1 / 1 / 3 / 2;
  position: relative;
  justify-self: end;
  width: min(66%, 1440px);
  aspect-ratio: 1586 / 992;
  align-self: center;
  z-index: -1;
  mask-image:
    linear-gradient(90deg, transparent 6%, black 28%),
    linear-gradient(transparent, black 12% 63%,
      rgb(0 0 0 / 97%) 68%, rgb(0 0 0 / 81%) 73%, rgb(0 0 0 / 52%) 78%,
      rgb(0 0 0 / 25%) 83%, rgb(0 0 0 / 9%) 88%, rgb(0 0 0 / 2%) 94%, transparent 99%);
  mask-composite: intersect;
}
.aviation-photo :deep(img) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.aviation-copy { width: min(490px, 41%); }
.aviation-copy h2 {
  position: relative;
  bottom: clamp(4px, .5vw, 8px);
  font-size: clamp(34px, 4.6vw, 66px);
  line-height: 1.15;
}
/* 由单行中文确定引文宽度，英文只在该宽度内折行。 */
.aviation-quote blockquote { width: max-content; }
.aviation-quote .quote-text {
  font-family: 'Songti SC', SimSun, 'Noto Serif CJK SC', serif;
  margin-block-start: clamp(18px, 5cqi, 26px);
  font-size: min(32px, 5.6cqi);
  letter-spacing: .015em;
  white-space: nowrap;
}
@media (min-width: 1100px) and (orientation: landscape) {
  .aviation-quote .quote-text {
    font-size: min(32px, 6.7cqi);
    line-height: 1.3;
  }
}
.aviation-quote .quote-translation {
  margin-block-start: 8px;
  contain: inline-size;
  font-size: clamp(17px, 5.3cqi, 25px);
  text-wrap: balance;
}
.aviation-quote .quote-attribution { margin-block-start: 10px; }
.aviation-copy > p {
  max-width: 28em;
  margin-block: 20px 28px;
  color: var(--space-muted);
  font-size: clamp(16px, 1.35vw, 20px);
  line-height: 1.85;
}
.aviation,
.mission {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  min-height: clamp(440px, 45vw, 820px);
  background: var(--space-bg);
}
.aviation { border-block-start: 1px solid var(--space-line); }
.mission-photo {
  position: relative;
  z-index: -1;
  grid-area: 1 / 1 / 3 / 2;
  align-self: center;
  justify-self: end;
  width: min(72%, 1440px);
}
.mission-photo :deep(img) {
  width: 100%;
  height: auto;
}
.mission-photo::after {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, var(--space-bg), rgba(2, 4, 6, .72) 11%, rgba(2, 4, 6, .16) 28%, transparent 44%),
    linear-gradient(0deg, var(--space-bg), rgba(2, 4, 6, .68) 8%, transparent 32%),
    linear-gradient(180deg, rgba(0, 0, 0, .52), transparent 13%);
  content: '';
  pointer-events: none;
}
.aviation-layout,
.mission-layout {
  display: grid;
  grid-area: 1 / 1;
  align-items: center;
  padding-block: clamp(58px, 7vw, 108px) clamp(58px, 6vw, 92px);
}
.mission-copy {
  width: min(550px, 47%);
  color: var(--space-text);
}
.mission-copy h2 {
  margin-block-end: clamp(14px, 1.8vw, 26px);
  font-size: clamp(34px, 4.6vw, 66px);
  line-height: 1.05;
  text-shadow: 0 2px 12px #010203;
}
.mission-quote .quote-text {
  font-size: min(42px, 8.3cqi);
  line-height: 1.37;
  letter-spacing: .01em;
  white-space: nowrap;
}
.mission-quote .quote-translation {
  font-size: clamp(19px, 5.9cqi, 29px);
  text-wrap: balance;
}
.mission-link {
  margin-block-start: 26px;
}
.mission-caption {
  position: relative;
  display: flex;
  grid-area: 2 / 1;
  align-items: end;
  justify-content: end;
  padding-block-end: 20px;
}
.achievements {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  overflow: hidden;
  background: var(--space-bg);
}
.achievements-photo,
.achievements-heading {
  grid-area: 1 / 1;
  position: relative;
}
.achievements-photo {
  z-index: 0;
  background: #030508;
}
.achievements-photo :deep(img) {
  width: 100%;
  height: 100%;
  min-height: clamp(360px, 56.25vw, 920px);
  object-fit: cover;
  object-position: center bottom;
}
.achievements-photo::after {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 62% 43% at 15% 14%, rgba(2, 4, 6, .54), transparent 80%),
    linear-gradient(180deg, var(--space-bg), rgba(2, 4, 6, .72) 10%, rgba(2, 4, 6, .18) 32%, transparent 48%),
    linear-gradient(0deg, var(--space-bg), rgba(2, 4, 6, .7) 10%, transparent 30%);
  content: '';
  pointer-events: none;
}
.achievements-heading {
  z-index: 2;
  align-self: start;
  padding-block-start: clamp(30px, 6vw, 86px);
}
.achievements-heading h2 {
  max-width: 10em;
  color: var(--space-text);
  font-size: clamp(36px, 4.7vw, 66px);
  line-height: 1.04;
  text-shadow: 0 2px 24px rgba(2, 4, 6, .88);
}
.achievements-intro {
  max-width: min(26em, 43%);
  margin-block: 20px 28px;
  color: #d9e1ec;
  font-size: clamp(16px, 1.4vw, 19px);
  line-height: 1.85;
}
.achievements-heading { padding-block-end: 40px; }
@media (max-width: 940px) {
  .sky-grid { grid-template-columns: 1fr; }
  .sky-card { display: grid; grid-template-columns: 42% 1fr; }
  .sky-media :deep(img) { height: 100%; }
}
@media (max-width: 720px) {
  .hero-media {
    inset: 0 0 auto;
    height: clamp(274px, 88vw, 480px);
  }
  .hero-media :deep(img) {
    object-position: 42% 55%;
  }
  .hero-media::after {
    background:
      linear-gradient(90deg, rgba(0, 0, 0, .7), rgba(0, 0, 0, .25) 16%, transparent 46%),
      linear-gradient(0deg, #000, transparent 39%);
  }
  .hero-layout {
    display: block;
    min-height: 0;
    padding-block: clamp(218px, 64vw, 390px) 32px;
  }
  .hero-copy,
  .mission-copy {
    width: 100%;
  }
  .hero-quote .quote-translation {
    white-space: normal;
  }
  .hero-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-block-start: 24px;
  }
  .hero-credit {
    position: static;
  }
  .solar-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    min-height: 0;
    padding-block: 40px 52px;
  }
  .solar-stage {
    grid-row: 1;
    max-width: min(90%, 410px);
    justify-self: center;
  }
  .mission {
    grid-template-rows: auto auto;
    min-height: 0;
  }
  .mission-photo {
    grid-area: 2 / 1;
    width: 100%;
  }
  .mission-photo::after {
    background:
      linear-gradient(180deg, var(--space-bg), transparent 18%),
      linear-gradient(0deg, var(--space-bg), rgba(2, 4, 6, .6) 9%, transparent 32%);
  }
  .mission-layout {
    padding-block: 48px 20px;
  }
  .mission-caption {
    align-self: end;
    padding-block-end: 12px;
  }
  .achievements-heading { padding-block: 48px 0; }
  .achievements-intro { max-width: 36em; margin-block: 16px 22px; }
  .achievements-photo { grid-area: 2 / 1; }
  .achievements-photo :deep(img) { min-height: 0; height: 72vw; }
  .solar-actions { justify-items: stretch; gap: 12px; }
  .hero-quote .quote-translation { font-size: clamp(17px, 4.8vw, 23px); }
  .mission-copy h2 { line-height: 1.16; }
  .sky-copy { padding: 20px; }
  .guide-link { align-self: stretch; }

}
@media (prefers-reduced-motion: reduce) {
  .solar-stage :deep(.solar-art), .starfield { animation: none; }
  .rv { opacity: 1; transform: none; }
}
@media (max-width: 600px) {
  .sky-card { display: flex; }
  .sky-media :deep(img) { height: auto; aspect-ratio: 16 / 10; }
  .sky-grid { gap: 24px; }
}
@media (max-width: 720px), (orientation: portrait) {
  .aviation-layout { padding-block: 48px 20px; }
  .aviation .mission-caption { align-self: end; padding-bottom: 12px; }
  .aviation-copy { width: 100%; }
  .aviation-photo {
    grid-area: 2 / 1;
    width: 100%;
    aspect-ratio: 1586 / 992;
    align-self: end;
    mask-image: linear-gradient(transparent, black 18% 68%, rgba(0, 0, 0, .4) 91%, transparent);
  }
  .aviation {
    grid-template-rows: auto auto;
    min-height: 0;
  }
}
</style>
