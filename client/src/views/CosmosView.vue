<script setup>
import { computed } from 'vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import SaturnArtwork from '@/components/SaturnArtwork.vue';
import { skyGuides } from '@/data/cosmos';
import { earthset } from '@/data/cosmos-hero';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const earthsetSource = 'https://www.nasa.gov/image-article/earthset/';
const firstStepSource = 'https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11.step.html#1092413';
const moonwalkSource = 'https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=5903&mission=AS11&roll=40';
const quoteParts = computed(() => i18n.t('cosmos.quote').split(/([宇宙])/));

// 滚动进入视口时渐显（首屏之外的区块使用；无 IntersectionObserver 时直接显示）
const vReveal = {
  mounted(el) {
    if (!('IntersectionObserver' in window)) return;
    el.classList.add('rv');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('rv-in');
      io.disconnect();
    }, { threshold: 0.12 });
    io.observe(el);
  },
};
</script>

<template>
  <article class="cosmos">
    <section id="space-top" class="hero" aria-labelledby="space-title" tabindex="-1">
      <div class="hero-media">
        <ResponsiveImage
          fetchpriority="high"
          :sizes="earthset.sizes"
          :srcset="earthset.srcset"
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
          <a href="#space-solar-system" class="space-button observe-link fade-up" style="--delay: .35s">
            {{ i18n.t('cosmos.observe') }}
            <span aria-hidden="true">↓</span>
          </a>
        </div>
        <a class="hero-credit" :href="earthsetSource" target="_blank" rel="noopener noreferrer" :title="i18n.t('cosmos.earthsetCredit')">
          {{ i18n.t('cosmos.earthset') }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>

    <section id="space-solar-system" class="solar-section" aria-labelledby="space-solar-title" tabindex="-1">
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
                sizes="auto, (max-width: 510px) 92vw, (max-width: 850px) 44vw, min(30vw, 370px)"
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
              <a class="quote-credit" :href="firstStepSource" target="_blank" rel="noopener noreferrer">
                {{ i18n.t('cosmos.mission.quoteCredit') }}
              </a>
            </figcaption>
          </figure>
          <RouterLink class="space-button mission-link" :to="{ name: 'space-apollo-11' }">
            {{ i18n.t('cosmos.mission.link') }} <span aria-hidden="true">→</span>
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
.cosmos {
  --space-bg: #020406;
  --space-panel: #070b11;
  --space-panel-2: #0d131b;
  --space-text: #f4f6f8;
  --space-muted: #a5afbb;
  --space-dim: #8a96a3;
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
.mission-copy h2::before {
  content: '— 03';
}
.achievements-heading h2::before {
  content: '— 04';
}
/* 滚动渐显 */
.rv {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity .9s var(--ease), transform .9s var(--ease);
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
  inset: 0 0 0 26%;
  overflow: hidden;
}
.hero-media :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 40% 54%;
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
  min-height: clamp(610px, calc(100svh - var(--header-height)), 880px);
  padding-block: 80px clamp(98px, 14vh, 154px);
}
.hero-copy {
  width: min(640px, 68%);
}
.hero-copy,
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
  font-family: var(--font-serif-cn);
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
  margin-block-start: 16px;
  color: var(--space-dim);
  font-size: 15px;
  letter-spacing: .08em;
}
.observe-link {
  --space-arrow-shift: translateY(3px);
  margin-block-start: 32px;
}
.hero-credit {
  position: absolute;
  right: var(--gutter);
  bottom: 24px;
  justify-self: start;
  padding-inline-end: 12px;
  border-inline-end: 3px solid var(--nasa-red);
  color: var(--space-text);
  font-size: 12px;
  text-align: end;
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
  font-size: clamp(48px, 6.4vw, 92px);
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
  counter-reset: guide;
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
.sky-card::before {
  position: absolute;
  z-index: 3;
  top: 12px;
  left: 12px;
  padding: 3px 7px 3px 8px;
  border-left: 3px solid var(--nasa-red);
  background: rgba(2, 4, 6, .82);
  color: var(--space-text);
  font-size: 11px;
  font-weight: 900;
  letter-spacing: .18em;
  line-height: 1.5;
  content: '0' counter(guide);
  counter-increment: guide;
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
  filter: saturate(.88) contrast(1.08);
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
  padding: 12px clamp(17px, 2.2vw, 26px) 22px;
}
.sky-copy h3 {
  font-size: clamp(21px, 2vw, 27px);
  line-height: 1.22;
  letter-spacing: 0;
}
.sky-copy p {
  margin-block: 10px 14px;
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
  min-height: 40px;
  margin-block-start: auto;
  padding: 8px 14px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .04em;
  text-transform: uppercase;
}
.mission {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  min-height: clamp(440px, 45vw, 820px);
  border-block: 1px solid var(--space-line);
  background: #000;
}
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
    linear-gradient(90deg, #000, rgba(0, 0, 0, .72) 11%, rgba(0, 0, 0, .16) 28%, transparent 44%),
    linear-gradient(0deg, #000, rgba(0, 0, 0, .28) 7%, transparent 18%),
    linear-gradient(180deg, rgba(0, 0, 0, .52), transparent 13%);
  content: '';
  pointer-events: none;
}
.mission-layout {
  display: grid;
  grid-area: 1 / 1;
  align-items: center;
  padding-block: clamp(58px, 7vw, 108px) clamp(58px, 6vw, 92px);
}
.mission-copy {
  width: min(550px, 43%);
  color: var(--space-text);
}
.mission-copy h2 {
  margin-block-end: clamp(14px, 1.8vw, 26px);
  font-size: clamp(34px, 4.6vw, 66px);
  line-height: 1.05;
  text-shadow: 0 2px 12px #010203;
}
.mission-quote .quote-text {
  font-size: min(50px, 8.6cqi);
  line-height: 1.37;
  letter-spacing: .01em;
  white-space: nowrap;
}
.mission-quote .quote-translation {
  font-size: clamp(19px, 5.9cqi, 29px);
  text-wrap: balance;
}
.quote-credit:hover {
  color: var(--space-text);
  text-decoration: underline;
  text-underline-offset: 4px;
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
  border-block-start: 1px solid var(--space-line);
  background: var(--space-bg);
}
.achievements-photo,
.achievements-heading {
  grid-area: 1 / 1;
  position: relative;
}
.achievements-photo {
  z-index: 0;
}
.achievements-photo :deep(img) {
  width: 100%;
  height: clamp(360px, 56.25vw, 920px);
  object-fit: cover;
  object-position: center bottom;
}
.achievements-photo::after {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 62% 43% at 15% 14%, rgba(2, 4, 6, .54), transparent 80%),
    linear-gradient(180deg, var(--space-bg), rgba(2, 4, 6, .62) 8%, transparent 40%),
    linear-gradient(0deg, var(--space-bg), rgba(2, 4, 6, .62) 6%, transparent 19%);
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
  font-size: clamp(42px, 7vw, 96px);
  line-height: 1.04;
  text-shadow: 0 2px 24px rgba(2, 4, 6, .88);
}
@media (max-width: 850px) {
  .sky-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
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
    min-height: 0;
    gap: 28px;
    padding-block: clamp(218px, 64vw, 390px) 26px;
  }
  .hero-copy,
  .mission-copy {
    width: 100%;
  }
  .hero-quote .quote-translation {
    white-space: normal;
  }
  .observe-link {
    margin-block-start: 24px;
  }
  .hero-credit {
    position: static;
    padding-inline: 12px 0;
    border-inline-end: 0;
    border-inline-start: 3px solid var(--nasa-red);
    text-align: start;
  }
  .solar-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    min-height: 0;
    padding-block: 24px 48px;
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
      linear-gradient(180deg, #000, transparent 14%),
      linear-gradient(0deg, #000, transparent 20%);
  }
  .mission-layout {
    padding-block: 26px 28px;
  }
  .mission-caption {
    align-self: end;
    padding-block-end: 12px;
  }
  .achievements-photo :deep(img) {
    height: clamp(260px, 82vw, 440px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .solar-stage :deep(.solar-art), .starfield { animation: none; }
  .rv { opacity: 1; transform: none; }
}
@media (max-width: 510px) {
  .sky-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
