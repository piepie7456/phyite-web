<script setup>
import { computed } from 'vue';
import SpaceImageDetails from '@/components/SpaceImageDetails.vue';
import { sun, planets, dwarfPlanets, planetFactsSource, sunFactsSource } from '@/data/solar-bodies';
import { localName } from '@/data/taxonomy';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.bodies.${key}`);
const name = (body) => localName(body, i18n.isEn);
const description = (body) => (i18n.isEn ? body.descriptionEn : body.description);
const number = computed(() => new Intl.NumberFormat(i18n.isEn ? 'en' : 'zh-CN'));
const km = (value) => `${number.value.format(value)} ${t('km')}`;
const images = '/images/cosmos/bodies';
const sections = [
  { id: 'planets', bodies: planets },
  { id: 'dwarfs', bodies: dwarfPlanets },
];
const contents = ['sun', 'planets', 'dwarfs', 'order'];
const byDistance = [...planets, ...dwarfPlanets].sort((a, b) => a.distance - b.distance);
</script>

<template>
  <article class="bodies">
    <header class="intro container">
      <a class="back" href="/discover/space#space-solar-system">
        <span aria-hidden="true">←</span> {{ i18n.t('cosmos.solar.backToSpace') }}
      </a>
      <h1>{{ i18n.t('cosmos.solar.bodies') }}</h1>
      <p>{{ t('intro') }}</p>
      <nav class="contents" :aria-label="t('contents')">
        <a v-for="part in contents" :key="part" :href="`#${part}`">{{ t(part) }}</a>
      </nav>
    </header>

    <section id="sun" class="sun" aria-labelledby="sun-heading">
      <div class="container sun-inner">
        <div class="sun-copy">
          <p class="star">{{ t('star') }}</p>
          <h2 id="sun-heading">{{ t('sun') }}</h2>
          <p class="description">{{ description(sun) }}</p>
          <dl class="facts">
            <div>
              <dt>{{ t('solarDiameter') }}</dt>
              <dd>{{ km(sun.diameter) }}</dd>
            </div>
            <div>
              <dt>{{ t('temperature') }}</dt>
              <dd>{{ number.format(sun.coreTemperature) }} °C</dd>
            </div>
          </dl>
        </div>
        <figure class="sun-image">
          <img
            :srcset="`${images}/sun-480.webp 480w, ${images}/sun-960.webp 960w`"
            sizes="(max-width: 680px) 84vw, min(40vw, 430px)"
            :src="`${images}/sun-480.webp`"
            width="480" height="480" :alt="name(sun)" decoding="async"
          />
          <figcaption><SpaceImageDetails :credit="sun.credit" /></figcaption>
        </figure>
      </div>
    </section>

    <section v-for="section in sections" :id="section.id" :key="section.id" class="container body-section" :aria-labelledby="`${section.id}-heading`">
      <h2 :id="`${section.id}-heading`">{{ t(section.id) }}</h2>
      <div class="body-list">
        <article v-for="body in section.bodies" :id="body.id" :key="body.id" class="body-feature" :aria-labelledby="`${body.id}-heading`">
          <div class="body-copy">
            <h3 :id="`${body.id}-heading`">{{ name(body) }}</h3>
            <p class="description">{{ description(body) }}</p>
            <dl class="facts">
              <div>
                <dt>{{ t('diameter') }}</dt>
                <dd>{{ km(body.diameter) }}</dd>
              </div>
              <div>
                <dt>{{ t('distance') }}</dt>
                <dd>{{ km(body.distance) }}</dd>
              </div>
              <div v-if="body.orbit">
                <dt>{{ t('position') }}</dt>
                <dd>{{ body.orbit }}</dd>
              </div>
            </dl>
          </div>
          <figure class="body-image">
            <img
              :srcset="`${images}/${body.id}-480.webp 480w, ${images}/${body.id}-960.webp 960w`"
              sizes="auto, (max-width: 760px) 92vw, min(51vw, 640px)"
              :src="`${images}/${body.id}-480.webp`"
              width="480" height="270" :alt="name(body)" loading="lazy" decoding="async"
            />
            <figcaption><SpaceImageDetails :credit="body.credit" /></figcaption>
          </figure>
        </article>
      </div>
    </section>

    <section id="order" class="container body-section" aria-labelledby="order-heading">
      <h2 id="order-heading">{{ t('order') }}</h2>
      <table>
        <thead>
          <tr><th scope="col">{{ t('body') }}</th><th scope="col">{{ t('distance') }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="body in byDistance" :key="body.id">
            <th scope="row"><a :href="`#${body.id}`">{{ name(body) }}</a></th>
            <td>{{ km(body.distance) }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <footer class="sources container">
      <h2>{{ t('sources') }}</h2>
      <a :href="sunFactsSource" target="_blank" rel="noopener noreferrer">{{ t('nasaSun') }} ↗</a>
      <a :href="planetFactsSource" target="_blank" rel="noopener noreferrer">{{ t('nasaPlanets') }} ↗</a>
    </footer>
  </article>
</template>

<style scoped>
.bodies {
  --body-warm: #ffaf6c;
  padding-block-end: 48px;
}
.bodies :is(section, .body-feature)[id] {
  scroll-margin-block-start: calc(var(--header-height) + 14px);
}
.intro {
  padding-block: clamp(20px, 4vw, 54px) clamp(28px, 5vw, 68px);
}
.back {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: var(--tap-size);
  color: var(--ink-2);
}
.back:hover, .contents a:hover, .sources a:hover, th a:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 5px;
}
h1, h2, h3 {
  font-family: var(--font-sans);
  font-weight: 800;
}
h1 {
  margin-block-start: 14px;
  font-size: clamp(34px, 6.4vw, 84px);
  line-height: 1.13;
}
.intro p, .description {
  max-width: 57ch;
  margin-block-start: 14px;
  color: var(--ink-2);
}
.contents {
  display: flex;
  flex-wrap: wrap;
  gap: 5px 18px;
  margin-block-start: 22px;
}
.contents a {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  color: var(--ink-2);
  border-block-start: 1px solid var(--rule-strong);
  font-size: 14px;
}
.sun {
  border-block: 1px solid var(--rule);
  background: radial-gradient(ellipse at 75% 42%, #261307 0%, transparent 63%);
}
.sun-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, .9fr);
  gap: clamp(24px, 5vw, 72px);
  align-items: center;
  padding-block: clamp(28px, 5vw, 64px);
}
.star {
  margin-block-end: 10px;
  color: var(--body-warm);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}
h2 {
  font-size: clamp(26px, 4.3vw, 52px);
}
.sun h2 {
  font-size: clamp(38px, 6vw, 72px);
}
figure, dl, dd {
  margin: 0;
}
.sun-image {
  justify-self: center;
  width: min(100%, 430px);
}
.sun-image img {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
}
figcaption {
  padding-block-start: 2px;
}
.body-section {
  padding-block-start: clamp(38px, 6vw, 84px);
}
.body-list {
  margin-block-start: clamp(20px, 3vw, 34px);
}
.body-feature {
  display: grid;
  grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
  grid-template-areas: 'copy image';
  align-items: center;
  gap: clamp(24px, 5vw, 72px);
  padding-block: clamp(24px, 5vw, 64px);
  border-block-start: 1px solid var(--rule);
}
.body-copy {
  grid-area: copy;
}
.body-image {
  grid-area: image;
}
.body-image img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: contain;
  background: #000;
}
.body-image figcaption {
  display: flex;
  justify-content: flex-end;
}
h3 {
  font-size: clamp(27px, 4.1vw, 56px);
}
.facts {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
  margin-block-start: 20px;
  padding-block-start: 14px;
  border-block-start: 1px solid var(--rule);
}
.facts div {
  flex: 1 1 120px;
}
dt {
  color: var(--ink-2);
  font-size: 12px;
}
dd, td {
  font-variant-numeric: tabular-nums;
}
dd {
  margin-block-start: 3px;
  font-weight: 700;
}
table {
  width: 100%;
  max-width: 760px;
  margin-block-start: 20px;
  border-collapse: collapse;
  text-align: start;
}
th, td {
  padding: 12px 8px;
  border-block-end: 1px solid var(--rule);
  text-align: start;
}
th:nth-child(2), td {
  text-align: end;
}
thead th {
  color: var(--ink-2);
  font-size: 13px;
}
.sources {
  display: grid;
  justify-items: start;
  gap: 8px;
  padding-block-start: 38px;
  color: var(--ink-2);
  font-size: 14px;
}
.sources h2 {
  color: var(--ink);
  font-size: 19px;
}
@media (width > 760px) {
  .body-feature:nth-child(even) {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr);
    grid-template-areas: 'image copy';
  }
}
@media (max-width: 760px) {
  .sun-inner, .body-feature {
    grid-template-columns: minmax(0, 1fr);
  }
  .body-feature {
    grid-template-areas: 'copy' 'image';
    gap: 16px;
  }
  .sun-image {
    width: min(84vw, 350px);
  }
}
</style>
