<script setup>
import { computed, ref } from 'vue';
import AviationPhoto from '@/components/AviationPhoto.vue';
import C919Exhibit from '@/components/C919Exhibit.vue';
import AviationPlate from '@/components/AviationPlate.vue';
import { aviationCopy } from '@/data/aviation';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const copy = computed(() => aviationCopy[i18n.locale]);
const years = [1783, 1852, 1901, 1903, 1947, 1952, 2023];
const speed = ref(20);
const lift = computed(() => (speed.value / 20) ** 2);
</script>

<template>
  <article class="aviation">
    <header id="c919" class="container cover">
      <div>
        <RouterLink class="back" to="/discover/space#space-aviation">
          ← {{ i18n.t('cosmos.kicker') }}
        </RouterLink>
        <h1>{{ i18n.t('cosmos.aviationTitle') }}</h1>
        <p>{{ copy.intro }}</p>
      </div>
      <C919Exhibit />
    </header>
    <nav class="container" :aria-label="i18n.t('cosmos.history.contents')">
      <a v-for="(year, i) in years" :key="year" :href="'#flight-' + year">
        <time>{{ year }}</time> {{ copy.links[i] }}
      </a>
    </nav>

    <section id="flight-1783" class="container layout">
      <div>
        <time>1783</time>
        <h2>{{ copy.balloon }}</h2>
        <p>{{ copy.balloonText }}</p>
        <p>{{ copy.buoyancy }}</p>
        <a class="source" href="https://en.chateauversailles.fr/discover/history/great-characters/louis-xvi" target="_blank" rel="noopener noreferrer">Château de Versailles ↗</a>
      </div>
      <AviationPlate type="balloon" />
    </section>

    <section id="flight-1852" class="container layout">
      <div>
        <time>1852</time>
        <h2>{{ copy.ship }}</h2>
        <p>{{ copy.shipText }}</p>
        <p>{{ copy.steer }}</p>
        <a class="source" href="https://www.nasa.gov/wp-content/uploads/2023/09/the-wind-and-beyond-tagged.pdf#page=34" target="_blank" rel="noopener noreferrer">NASA · The Wind and Beyond ↗</a>
      </div>
      <AviationPlate type="airship" />
    </section>

    <section id="flight-1901" class="container layout">
      <div>
        <time>1901</time>
        <h2>{{ copy.tunnel }}</h2>
        <p>{{ copy.test }}</p>
        <p>{{ copy.instruction }}</p>
        <a class="source" href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/" target="_blank" rel="noopener noreferrer">NASA · {{ copy.equation }} ↗</a>
      </div>
      <div class="experiment">
        <div class="reading">
          <span>{{ copy.lift }}<br><small>{{ copy.baseline }}</small></span>
          <output for="wind">{{ lift.toFixed(2) }}×</output>
        </div>
        <svg viewBox="0 0 520 200" aria-hidden="true">
          <g fill="none" stroke="#83bcff" stroke-width="1.6" stroke-dasharray="12 8" :style="{ animationDuration: (12 / speed) + 's' }">
            <path v-for="n in 5" :key="n" :transform="'translate(0 ' + (-19 * (n - 1)) + ')'"
              d="M0 114 C110 114 127 87 214 87 S390 126 520 129" />
            <path v-for="n in 3" :key="n" :transform="'translate(0 ' + (19 * (n - 1)) + ')'"
              d="M0 132 C105 132 126 145 200 142 S390 139 520 150" />
          </g>
          <path d="M131 120 C138 92 228 82 389 133 Q285 124 176 132 Q128 136 131 120" fill="#d9e6f4" />
          <path d="M132 121 L389 133" stroke="#495c71" stroke-dasharray="5 4" />
          <path :d="'M224 116 v-' + 25 * lift" stroke="#ff674f" stroke-width="5"/>
          <path :transform="'translate(224 ' + (116 - 25 * lift) + ')'" d="M0 -8 L-10 8 H10Z" fill="#ff674f"/>
        </svg>
        <label for="wind">{{ copy.speed }} <b>{{ speed }} m/s</b></label>
        <input id="wind" v-model.number="speed" type="range" min="10" max="40" step="1" :aria-valuetext="speed + ' m/s'">
      </div>
    </section>

    <section id="flight-1903" class="container layout">
      <div>
        <time>1903</time>
        <h2>{{ copy.control }}</h2>
        <p>{{ copy.propeller }}</p>
        <p>{{ copy.first }}</p>
        <dl>
          <div v-for="[axis, detail] in copy.axes" :key="axis">
            <dt>{{ axis }}</dt>
            <dd>{{ detail }}</dd>
          </div>
        </dl>
        <a class="source" href="https://www.nasa.gov/aeronautics/aeronautics-stem/bga/1903-aircraft-interactive/" target="_blank" rel="noopener noreferrer">NASA · {{ copy.aircraft }} ↗</a>
      </div>
      <AviationPhoto flyer />
    </section>

    <section id="flight-1947" class="container layout">
      <div>
        <time>1947</time>
        <h2>{{ copy.sound }}</h2>
        <p>{{ copy.problem }}</p>
        <p>{{ copy.solution }}</p>
        <a class="source" href="https://www.nasa.gov/wp-content/uploads/2023/04/sp-4309.pdf#page=58" target="_blank" rel="noopener noreferrer">NASA · {{ copy.records }} ↗</a>
      </div>
      <AviationPhoto />
    </section>
    <section id="flight-1952" class="container layout">
      <div>
        <time>1952</time>
        <h2>{{ copy.jet }}</h2>
        <p>{{ copy.comet }}</p>
        <p>{{ copy.bypass }}</p>
        <a class="source" href="https://www.rafmuseum.org.uk/our-collection/supporting-research/archive-exhibitions/comet-enters-service/" target="_blank" rel="noopener noreferrer">RAF Museum · Comet ↗</a>
        <a class="source" href="https://www.grc.nasa.gov/www/k-12/BGP/turbfan.html" target="_blank" rel="noopener noreferrer">NASA · Turbofan ↗</a>
      </div>
      <AviationPlate type="engine" :labels="copy.jetLabels" />
    </section>
    <section id="flight-2023" class="container layout">
      <div>
        <time>2017 – 2023</time>
        <h2>{{ copy.c919 }}</h2>
        <p>{{ copy.milestones }}</p>
        <p>{{ copy.inspect }}</p>
        <a class="source" href="https://www.comac.cc/cpyzr/c919/" target="_blank" rel="noopener noreferrer">COMAC · C919 ↗</a>
        <a class="source" href="https://www.comac.cc/fujian/c919rsoi.pdf#page=15" target="_blank" rel="noopener noreferrer">{{ i18n.isEn ? 'Dimensions' : '总体尺寸' }} ↗</a>
      </div>
      <div>
        <dl class="specs">
          <div v-for="(value, index) in ['38.90 m', '35.80 m', '2 × LEAP-1C']" :key="value">
            <dt>{{ copy.specs[index] }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <a class="space-button" href="#c919">{{ copy.returnModel }} ↑</a>
      </div>
    </section>
    <section class="container transition">
      <h2>{{ copy.space }}</h2>
      <p>{{ copy.vacuum }}</p>
      <a class="source" href="https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-a-rocket/" target="_blank" rel="noopener noreferrer">NASA · What Is a Rocket? ↗</a>
    </section>
    <footer class="container">
      <RouterLink class="back" to="/discover/space#space-aviation">← {{ i18n.t('cosmos.kicker') }}</RouterLink>
      <RouterLink class="space-button" to="/discover/space#space-spaceflight">
        {{ copy.next }} · {{ i18n.t('cosmos.flightTitle') }} <span aria-hidden="true">→</span>
      </RouterLink>
    </footer>
  </article>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  align-items: center;
  gap: clamp(32px, 6vw, 90px);
  padding-block: clamp(48px, 6vw, 92px);
}
.cover { padding-block: 24px 36px; position: relative; }
.cover > div { display: grid; grid-template-columns: 1fr auto; align-items: end; }
.cover .back { grid-column: 1 / -1; justify-self: start; }
.cover figure { margin-top: -24px; }
h1, h2 { font-family: var(--font-sans); line-height: 1.2; }
h1 { font-size: clamp(32px, 3.9vw, 56px); margin-block-start: 16px; }
h2 { font-size: clamp(28px, 3vw, 44px); margin-block-start: 12px; }
p, dd { color: #c3cedb; font-size: clamp(16px, 1.25vw, 19px); line-height: 1.85; }
p { margin-block: 1em; }
header p { font-size: clamp(15px, 1.3vw, 20px); margin: 0; }
.source { display: inline-block; margin-right: 18px; }
.back, .source { font-size: 14px; color: var(--physics); }
a:not(.space-button):hover { text-decoration: underline; text-underline-offset: 5px; }
nav { display: grid; grid-template-columns: repeat(7, 1fr); border-block: 1px solid var(--rule); }
nav a { padding: 16px 0; font-weight: 600; }
time { color: #ff654f; font: italic 700 18px var(--font-display); letter-spacing: .1em; }
nav time { display: block; margin-bottom: 6px; }
section, header { scroll-margin-top: var(--header-height); }
.specs div { align-items: center; justify-content: space-between; }
.specs dt { flex: auto; }
.specs dd { color: white; font: 600 clamp(22px, 2.5vw, 36px) var(--font-sans); }
.specs { margin-bottom: 22px; }
.transition { padding-block: 52px; }
.transition p { max-width: 45em; }
section + section, footer { border-block-start: 1px solid var(--rule); }
.experiment {
  padding: clamp(16px, 2.5vw, 36px);
  border: 1px solid var(--rule);
  background:
    linear-gradient(#83bcff0a 1px, transparent 1px) 0 0 / 32px 32px,
    linear-gradient(90deg, #83bcff0a 1px, transparent 1px) 0 0 / 32px 32px, #091220;
  font-variant-numeric: tabular-nums;
}
.reading, label, footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
small { color: var(--ink-2); }
output { font-size: clamp(26px, 3.4vw, 48px); font-weight: 700; color: #ff775f; }
svg { margin-block: 18px; }
@media (prefers-reduced-motion: no-preference) {
  g { animation: flow linear infinite; }
}
@keyframes flow { to { stroke-dashoffset: -20; } }
input { width: 100%; margin: 0; height: 36px; accent-color: var(--physics); cursor: pointer; }
dl, dd { margin: 0; }
dl div { display: flex; gap: 24px; padding-block: 18px; }
dl div + div { border-top: 1px solid var(--rule); }
dt { flex: 0 0 3em; font-weight: 700; color: var(--physics); font-size: 18px; }
footer { flex-wrap: wrap; padding-block: 36px 64px; }
@media (max-width: 950px) {
  .cover > div { display: block; }
  header p { margin-top: 12px; }
  .cover figure { margin-top: 0; }
  nav { grid-template-columns: repeat(4, 1fr); }
}
@media (max-width: 760px) {
  .layout { grid-template-columns: 1fr; gap: 24px; }
  nav a { padding-inline-end: 6px; font-size: 14px; }
  nav { grid-template-columns: repeat(3, 1fr); }
  dl div { gap: 10px; }
  footer .space-button { font-size: 13px; padding-inline: 12px; gap: 10px; }
}
</style>
