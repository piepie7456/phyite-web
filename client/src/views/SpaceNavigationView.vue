<script setup>
import { computed, ref } from 'vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { navigationGuide } from '@/data/cosmos';
import { interstellarCopy, interstellarSources, navigationCopy } from '@/data/space-navigation';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const copy = computed(() => navigationCopy[i18n.locale]);
const interstellar = computed(() => interstellarCopy[i18n.locale]);
const minutes = ref(20);
const range = computed(() => Math.round(299792.458 * minutes.value * 60 / 2).toLocaleString(i18n.isEn ? 'en' : 'zh-CN'));
const chapters = ['orientation', 'correction'];
const sources = [
  { label: 'nasaNavigation', url: 'https://science.nasa.gov/learn/basics-of-space-flight/chapter13-1/' },
  { label: 'nasaOrientation', url: 'https://www.nasa.gov/reference/jsc-guidance-navigation-control-subsystems/' },
];
</script>

<template>
  <article class="navigation-page">
    <header class="container introduction">
      <div>
        <RouterLink class="back" to="/discover/space#space-observations">
          <span aria-hidden="true">←</span> {{ i18n.t('cosmos.skyTitle') }}
        </RouterLink>
        <h1>{{ i18n.t('cosmos.sky.navigation.title') }}</h1>
        <p class="lead">{{ copy.intro }}</p>
        <nav class="contents" :aria-label="i18n.t('cosmos.history.contents')">
          <a href="#tracking">{{ copy.tracking }}</a>
          <a v-for="chapter in chapters" :key="chapter" :href="`#${chapter}`">{{ copy[chapter] }}</a>
          <a href="#interstellar">{{ interstellar.title }}</a>
        </nav>
      </div>
      <figure class="cover">
        <ResponsiveImage
          v-bind="navigationGuide.image"
          sizes="(max-width: 760px) 92vw, min(49vw, 620px)"
          fetchpriority="high"
          :alt="i18n.t('cosmos.sky.navigation.alt')"
        />
        <figcaption>
          <a :href="navigationGuide.photo" :title="navigationGuide.credit" target="_blank" rel="noopener noreferrer">
            {{ i18n.t('cosmos.sky.navigation.photoCaption') }} <span aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </figure>
    </header>

    <section id="tracking" class="chapter" aria-labelledby="tracking-title">
      <div class="container">
        <h2 id="tracking-title">{{ copy.tracking }}</h2>
        <div class="tracking-layout">
          <dl class="measurements">
            <div v-for="method in copy.measurements" :key="method.title">
              <dt>{{ method.title }}</dt>
              <dd>{{ method.text }}</dd>
            </div>
          </dl>
          <section class="range-demo" aria-labelledby="ranging-title">
            <h3 id="ranging-title">{{ copy.ranging }}</h3>
            <div class="signal" :style="{ '--separation': `${26 + minutes * 1.7}%` }" aria-hidden="true">
              <span class="station" />
              <span class="signal-line" />
              <span class="probe" />
            </div>
            <label class="range-control">
              <span>{{ copy.roundTrip }}</span>
              <b aria-hidden="true">{{ minutes }} {{ copy.minutes }}</b>
              <input v-model.number="minutes" type="range" min="1" max="40" step="1" :aria-valuetext="`${minutes} ${copy.minutes}`" />
            </label>
            <p class="range-result">{{ copy.range }} <output>{{ range }} {{ copy.km }}</output></p>
            <p class="range-note">{{ copy.rangingNote }}</p>
          </section>
        </div>
      </div>
    </section>

    <section v-for="chapter in chapters" :id="chapter" :key="chapter" class="chapter" :aria-labelledby="`${chapter}-title`">
      <div class="container">
        <h2 :id="`${chapter}-title`">{{ copy[chapter] }}</h2>
        <p class="lead">{{ copy[`${chapter}Text`] }}</p>
      </div>
    </section>

    <section id="interstellar" class="chapter interstellar" aria-labelledby="interstellar-title">
      <div class="container">
        <h2 id="interstellar-title">{{ interstellar.title }}</h2>
        <p class="lead">{{ interstellar.intro }}</p>

        <section class="light-delay" aria-labelledby="delay-title">
          <h3 id="delay-title">{{ interstellar.delayTitle }}</h3>
          <dl class="delay-stats">
            <div v-for="stat in interstellar.delay" :key="stat.label">
              <dt>{{ stat.label }}</dt>
              <dd>{{ stat.value }}</dd>
            </div>
          </dl>
          <p>{{ interstellar.delayNote }}</p>
        </section>

        <section class="interstellar-section" aria-labelledby="methods-title">
          <h3 id="methods-title">{{ interstellar.methodsTitle }}</h3>
          <div v-for="method in interstellar.methods" :key="method.title" class="interstellar-method">
            <div>
              <h4>{{ method.title }}</h4>
              <p class="method-status">{{ method.status }}</p>
            </div>
            <p class="method-text">{{ method.text }}</p>
          </div>
        </section>

        <section class="interstellar-section" aria-labelledby="strategy-title">
          <h3 id="strategy-title">{{ interstellar.strategyTitle }}</h3>
          <ol class="flight-phases">
            <li v-for="phase in interstellar.phases" :key="phase.title">
              <h4>{{ phase.title }}</h4>
              <p class="method-text">{{ phase.text }}</p>
            </li>
          </ol>
        </section>
      </div>
    </section>

    <footer class="chapter sources">
      <div class="container">
        <h2>{{ i18n.t('cosmos.history.sources') }}</h2>
        <ul>
          <li v-for="source in sources" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ copy[source.label] }} <span aria-hidden="true">↗</span></a>
          </li>
          <li v-for="source in interstellarSources" :key="source.url">
            <a :href="source.url" target="_blank" rel="noopener noreferrer">{{ source[i18n.locale] }} <span aria-hidden="true">↗</span></a>
          </li>
        </ul>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.navigation-page {
  --navigation-accent: #83bcff;
}
.introduction,
.tracking-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(22px, 5vw, 64px);
  align-items: center;
}
.introduction {
  padding-block: clamp(22px, 5vw, 68px);
}
h1, h2, h3, dt {
  font-family: var(--font-sans);
  font-weight: 800;
}
h1 {
  margin-block: 8px 0;
  font-size: clamp(34px, 5.4vw, 72px);
}
h2 {
  font-size: clamp(26px, 4vw, 48px);
}
h3 {
  font-size: clamp(18px, 2.4vw, 25px);
}
.lead {
  max-width: 68ch;
  margin-block-start: 14px;
  color: var(--ink-2);
}
.back, .contents a {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  gap: 8px;
  font-size: 14px;
}
.contents {
  display: flex;
  flex-wrap: wrap;
  gap: 0 18px;
  margin-block-start: 15px;
}
.contents a {
  border-block-end: 1px solid var(--rule-strong);
}
.back, .contents a, figcaption, .sources {
  color: var(--ink-2);
}
a:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.cover, .measurements, dd {
  margin: 0;
}
.cover :deep(img) {
  width: 100%;
  height: auto;
}
figcaption {
  display: flex;
  justify-content: flex-end;
  padding-block-start: 5px;
  font-size: 13px;
}
.chapter {
  padding-block: clamp(28px, 5vw, 68px);
  border-block-start: 1px solid var(--rule);
  scroll-margin-block-start: var(--header-height);
}
.tracking-layout {
  align-items: start;
  margin-block-start: 20px;
}
.measurements div {
  padding-block: 12px;
  border-block-end: 1px solid var(--rule);
}
dt {
  font-size: 17px;
}
dd {
  max-width: 64ch;
  margin-block-start: 3px;
  color: var(--ink-2);
}
.range-demo {
  padding: clamp(16px, 3vw, 28px);
  border: 1px solid var(--rule);
  background: var(--card);
}
.signal {
  display: flex;
  align-items: center;
  width: var(--separation);
  height: 54px;
  color: var(--navigation-accent);
}
.station, .probe {
  flex: none;
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-radius: 50%;
}
.probe {
  width: 10px;
  height: 10px;
  border-radius: 0;
  transform: rotate(45deg);
}
.signal-line {
  flex: 1;
  border-top: 1px dashed currentColor;
}
.range-control {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 5px 10px;
}
.range-control input {
  grid-column: 1 / -1;
  width: 100%;
  min-height: 32px;
  margin: 0;
  accent-color: var(--navigation-accent);
}
.range-result output {
  margin-inline-start: 8px;
  color: var(--navigation-accent);
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}
.range-note {
  margin-block-start: 8px;
  color: var(--ink-2);
  font-size: 13px;
}
.light-delay, .interstellar-section {
  max-width: 960px;
  margin-block-start: clamp(22px, 4vw, 44px);
}
.light-delay {
  padding: clamp(16px, 3vw, 28px);
  border-inline-start: 2px solid var(--navigation-accent);
  background: var(--card);
}
.delay-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 22px;
  margin-block: 12px;
}
.delay-stats dt {
  color: var(--ink-2);
  font-size: 13px;
}
.delay-stats dd {
  margin-block-start: 2px;
  color: var(--navigation-accent);
  font-size: clamp(18px, 2.4vw, 26px);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.light-delay p, .method-text {
  color: var(--ink-2);
}
.light-delay p, .method-status {
  font-size: 13px;
}
.interstellar-section h3 {
  margin-block-end: 10px;
}
.interstellar-method {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 8px clamp(16px, 4vw, 42px);
  padding-block: 16px;
  border-block-start: 1px solid var(--rule);
}
.interstellar h4 {
  margin: 0;
  font-size: 17px;
  line-height: 1.4;
}
.method-status {
  margin-block-start: 4px;
  color: var(--navigation-accent);
}
.flight-phases {
  margin-block: 0;
  padding-inline-start: 24px;
}
.flight-phases li {
  padding: 10px 0 14px 4px;
}
.flight-phases li::marker {
  color: var(--navigation-accent);
  font-weight: 700;
}
.flight-phases p {
  margin-block-start: 4px;
}
.sources h2 {
  color: var(--ink);
  font-size: 21px;
}
.sources ul {
  padding-inline-start: 19px;
}
@media (max-width: 760px) {
  .introduction, .tracking-layout, .interstellar-method {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 490px) {
  .delay-stats {
    grid-template-columns: minmax(0, 1fr);
  }
  .delay-stats div {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 2px 12px;
  }
}
@media (max-width: 600px) {
  .contents {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px 18px;
  }
  .contents a {
    justify-content: space-between;
    color: var(--physics);
    padding-block: 8px;
    line-height: 1.45;
  }
  .contents a::after { content: '↓'; }
  h1 { line-height: 1.22; }
}
</style>
