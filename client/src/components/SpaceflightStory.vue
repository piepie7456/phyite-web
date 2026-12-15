<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { spaceflight } from '@/data/spaceflight';
import ResponsiveImage from './ResponsiveImage.vue';
import FlightDiagram from './FlightDiagram.vue';
import OrbitSpeed from './OrbitSpeed.vue';
import RocketEquation from './RocketEquation.vue';
import StageComparison from './StageComparison.vue';

const i18n = useI18n();
const local = value => typeof value === 'string' ? value : value[i18n.locale];
const article = ref(null);
const active = ref('');
const expanded = ref(false);
let observer;
onMounted(() => {
  if (!('IntersectionObserver' in window)) return;
  const sections = article.value.querySelectorAll('section');
  observer = new IntersectionObserver(() => {
    const line = window.innerHeight * 0.3;
    active.value = Array.from(sections).filter(el => el.getBoundingClientRect().top <= line).at(-1)?.id;
  }, { rootMargin: '-30% 0px -69% 0px' });
  sections.forEach(section => observer.observe(section));
});
onUnmounted(() => observer?.disconnect());
</script>

<template>
  <div class="reading">
    <nav id="contents" aria-labelledby="contents-heading">
      <strong id="contents-heading">{{ i18n.isEn ? 'Contents' : '目录' }}</strong>
      <button class="contents-toggle" type="button" aria-controls="flight-contents" :aria-expanded="expanded" @click="expanded = !expanded">
        {{ i18n.isEn ? 'Contents' : '篇内目录' }} <span aria-hidden="true">{{ expanded ? '−' : '+' }}</span>
      </button>
      <ol id="flight-contents" :class="{ expanded }">
        <li v-for="(item, n) in spaceflight" :key="item.id">
          <strong v-if="item.id === 'v2'">{{ i18n.isEn ? 'Further reading' : '延伸阅读' }}</strong>
          <RouterLink :to="{ hash: '#' + item.id }" :aria-current="active === item.id ? 'location' : undefined">
            <span>{{ n + 1 }}</span>{{ local(item.label) }}
          </RouterLink>
        </li>
        <li><RouterLink to="#references" :aria-current="active === 'references' ? 'location' : undefined">
          <span>§</span>{{ i18n.isEn ? 'References' : '参考资料' }}
        </RouterLink></li>
      </ol>
    </nav>
    <div ref="article" class="text">
      <p class="intro">{{ i18n.isEn
        ? 'Earth’s gravity bends the Moon’s path. Could the same force that brings a ball back to the ground also keep a satellite in orbit?'
        : '月球在地球引力的作用下绕地球运动。让小球落地的引力，怎么也能让人造卫星留在太空？' }}</p>
      <section v-for="(story, n) in spaceflight" :id="story.id" :key="story.id" :aria-labelledby="story.id + '-title'">
        <strong v-if="story.id === 'v2'" class="supplement">{{ i18n.isEn ? 'Further reading' : '延伸阅读' }}</strong>
        <h2 :id="story.id + '-title'">{{ local(story.label) }}<small>{{ local(story.date) }}</small></h2>
        <div class="body">
          <div>
            <h3>{{ local(story.title) }}</h3>
            <p>{{ local(story.intro) }}</p>
            <p>{{ local(story.text) }}<sup><RouterLink :to="{ hash: '#ref-' + story.id }">[{{ n + 1 }}]</RouterLink></sup></p>
            <div v-if="story.id === 'equation'" class="math">
              <p>Δv = v<sub>e</sub> ln(m<sub>0</sub> / m<sub>1</sub>)</p>
              <small>{{ i18n.isEn
                ? 'Δv is the change in velocity over one burn. Assume constant effective exhaust velocity vₑ, thrust in a fixed direction and no gravity or drag. The mass ratio is the total mass before the burn (m₀) divided by the mass after it (m₁), including the payload and empty tanks. ln denotes the natural logarithm.'
                : 'Δv 表示一次燃烧带来的速度增量。假设有效排气速度 vₑ 和推力方向不变，忽略重力与阻力。质量比是燃烧前的总质量 m₀ 除以燃烧后的总质量 m₁。两者都要计入贮箱和载荷。ln 表示自然对数。' }}</small>
            </div>
            <div v-if="story.id === 'orbit'" class="math">
              <p>GMm / r² = mv² / r</p>
              <p>v = √(GM / r)</p>
              <small>{{ i18n.isEn ? 'G is the gravitational constant, M is Earth’s mass, m is the satellite mass and r is the distance from Earth’s centre.' : 'G 为引力常量，M 为地球质量，m 为卫星质量，r 为卫星到地心的距离。' }}</small>
            </div>
            <details v-if="story.aside" open>
              <summary>{{ i18n.isEn ? 'How does a gravity assist work?' : '旅行者 1 号怎样借助引力弹弓加速？' }}</summary>
              <p>{{ local(story.aside) }}</p>
            </details>
            <RouterLink v-if="story.id === 'apollo'" :to="{ name: 'space-apollo-11' }">
              {{ i18n.t('cosmos.mission.link') }} →
            </RouterLink>
          </div>
          <OrbitSpeed v-if="story.id === 'orbit'" />
          <RocketEquation v-else-if="story.id === 'equation'" />
          <figure v-else-if="story.image">
            <ResponsiveImage loading="lazy" decoding="async" :src="story.image.src" :srcset="story.image.srcset"
              :avif-srcset="story.image.avifSrcset" sizes="(max-width: 760px) 92vw, min(34vw, 440px)"
              :alt="local(story.image.alt)" :width="story.image.width" :height="story.image.height" />
            <figcaption>
              <template v-if="story.image.slide">
                {{ local(story.image.caption) }} · {{ i18n.isEn ? 'Course slide ' + story.image.slide : '课件第 ' + story.image.slide + ' 页' }}
              </template>
              <a v-else :href="story.image.sourceUrl || story.source" target="_blank" rel="noopener noreferrer">
                {{ local(story.image.caption) }} · {{ story.image.credit }} ↗
              </a>
            </figcaption>
          </figure>
          <FlightDiagram v-else :scene="story.id" />
        </div>
        <details v-if="story.id === 'equation'" class="discussion">
          <summary>{{ i18n.isEn ? 'Where does the logarithm come from?' : '推导一下，为什么会出现对数？' }}</summary>
          <p>{{ i18n.isEn
            ? 'Let m be the mass still moving with the rocket. Over a very short time it changes by dm, which is negative. The expelled gas has positive mass −dm. In the rocket’s initial rest frame, conservation of momentum gives the following relation in the limit of a very small change.'
            : '设火箭此刻的总质量为 m。在极短时间内，火箭质量的变化量 dm 为负，喷出气体的质量是 −dm。以这一小段开始时与火箭同速的惯性系为参考系，由动量守恒，取微分极限可得' }}</p>
          <div class="math"><p>m dv = −v<sub>e</sub> dm</p></div>
          <p>{{ i18n.isEn
            ? 'Divide by m. Each small velocity gain depends on the fraction of the remaining mass expelled. Summing over the burn means integrating 1/m, whose antiderivative is ln m.'
            : '两边除以 m，得到每一小段的速度增量。把这些增量累加起来，就要对 1/m 积分。它的原函数是 ln m，这就是对数的来源。' }}</p>
          <div class="math">
            <p>Δv = −v<sub>e</sub> <math><msubsup><mo>∫</mo><msub><mi>m</mi><mn>0</mn></msub><msub><mi>m</mi><mn>1</mn></msub></msubsup><mfrac><mrow><mi>d</mi><mi>m</mi></mrow><mi>m</mi></mfrac></math></p>
            <p>= v<sub>e</sub> ln(m<sub>0</sub> / m<sub>1</sub>)</p>
          </div>
        </details>
        <StageComparison v-if="story.id === 'stages'" />
        <details v-if="story.id === 'recovery'" class="discussion">
          <summary>{{ i18n.isEn ? 'Think it through. Does recovering a rocket always save money?' : '想一想，火箭回收后，一定能省钱吗？' }}</summary>
          <p>{{ i18n.isEn ? 'Flying a first stage again can save the cost of building another one. But the return trip takes extra fuel and equipment. Compare the cost of inspection and repair with the cost of a new stage. How many times could the same stage fly safely?' : '重复使用一级火箭，可以少造一枚新的一级。但要让它回来，需要额外的燃料和设备。再算上回收、检查和维修的费用，与制造新一级相比，哪种方案更划算？同一枚一级能安全复飞多少次，会怎样改变你的答案？' }}</p>
        </details>
        <RouterLink class="return" to="#contents" @click="expanded = true">↑ {{ i18n.isEn ? 'Contents' : '返回目录' }}</RouterLink>
      </section>
      <section id="references">
        <h2>{{ i18n.isEn ? 'References' : '参考资料' }}</h2>
        <ol>
          <li v-for="story in spaceflight" :id="'ref-' + story.id" :key="story.id">
            <RouterLink :to="{ hash: '#' + story.id }" :aria-label="local(story.label)">↑</RouterLink>
            <a :href="story.source" target="_blank" rel="noopener noreferrer">
              {{ story.publisher || 'NASA' }} · {{ local(story.label) }} ↗
            </a>
            <a v-if="story.more" :href="story.more" target="_blank" rel="noopener noreferrer">
              · {{ story.id === 'recovery' ? (i18n.isEn ? 'Xinhua · Zhuque 3' : '新华社 · 朱雀三号') : (i18n.isEn ? 'NASA · Gravity assists' : 'NASA · 引力弹弓') }} ↗
            </a>
          </li>
        </ol>
        <p>{{ i18n.isEn ? 'Course illustrations from Retracing the Journey to Space, slides 33 and 36–41.' : '标注课件页码的配图选自《重走太空探索之路》第 33、36–38、40、41 页。' }}</p>
        <RouterLink to="#contents" @click="expanded = true">↑ {{ i18n.isEn ? 'Contents' : '返回目录' }}</RouterLink>
      </section>
    </div>
  </div>
</template>

<style scoped>
.reading { display: grid; grid-template-columns: 196px minmax(0, 1fr); gap: clamp(32px, 4vw, 72px); align-items: start; }
nav, section, #references li { scroll-margin-top: calc(var(--header-height) + 20px); }
nav { position: sticky; top: calc(var(--header-height) + 20px); max-height: calc(100dvh - var(--header-height) - 40px); overflow: auto; }
strong { display: block; padding-bottom: 12px; border-bottom: 1px solid var(--rule-strong); }
nav li strong, .supplement { margin: 20px 0; color: var(--space-dim); }
summary { cursor: pointer; color: var(--physics); font-weight: 600; padding-block: 10px; }
.discussion { margin-top: 24px; padding: 12px 20px; border-left: 3px solid var(--gold); background: var(--paper-2); }
.math { margin-block: 20px; }
.math p { font: italic 24px/1.5 Georgia, serif; margin: 0; color: var(--physics); }
.math small { display: block; margin-top: 10px; line-height: 1.65; }
nav ol { padding: 0; list-style: none; margin: 12px 0 0; }
nav a { display: flex; align-items: baseline; color: var(--space-muted); padding: 9px 0; line-height: 1.45; font-size: 15px; }
nav span { width: 26px; flex: none; color: var(--space-dim); font-size: 13px; }
nav a[aria-current], nav a[aria-current] span, .text a { color: var(--physics); }
a:hover { text-decoration: underline; text-underline-offset: 4px; }
p { font-size: clamp(16px, 1.15vw, 18px); line-height: 1.9; color: #d3dbe5; margin-bottom: .85em; }
.intro { font-size: clamp(17px, 1.32vw, 21px); color: var(--ink); margin: 0; }
section { margin-top: clamp(32px, 3vw, 54px); }
h2 { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; font-size: clamp(25px, 2.2vw, 34px); padding-bottom: 12px; margin-bottom: 22px; border-bottom: 1px solid var(--rule-strong); }
small { color: var(--space-dim); font: 400 14px var(--font-sans); letter-spacing: .04em; }
.body { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(280px, 1fr); gap: clamp(24px, 3vw, 48px); align-items: start; }
h3 { margin-bottom: 12px; font-size: clamp(19px, 1.45vw, 23px); line-height: 1.45; }
sup { margin-left: .25em; line-height: 0; }
figure { margin: 0; }
figure :deep(img) { width: 100%; display: block; height: auto; max-height: 340px; object-fit: contain; }
.text figcaption a { color: var(--space-dim); }
figcaption { margin-top: 10px; font-size: 13px; line-height: 1.6; overflow-wrap: anywhere; }
.return, .contents-toggle { display: none; }
#references ol { padding-left: 1.6em; color: var(--space-muted); line-height: 2; }
#references li a:first-child { padding: 0 10px 0 4px; }
#references li:target { background: var(--paper-2); outline: 1px solid var(--rule-strong); }
@media (max-width: 1050px) {
  .reading { display: block; }
  nav { position: static; max-height: none; margin-bottom: 26px; }
  #contents-heading, nav ol { display: none; }
  .contents-toggle { display: flex; justify-content: space-between; width: 100%; background: transparent; border: 1px solid var(--rule-strong); padding: 10px 14px; cursor: pointer; }
  nav ol.expanded { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 12px; }
  nav li:has(strong) { grid-column: 1 / -1; }
  nav li strong { margin: 8px 0; }
  nav a { font-size: 14px; padding-block: 7px; }
  nav span { width: 20px; }
  .return { display: inline-block; margin-top: 16px; font-size: 14px; }
}
@media (max-width: 760px) {
  .body { grid-template-columns: minmax(0, 1fr); gap: 10px; }
  figure { max-width: 440px; margin-inline: auto; }
  h2 { margin-bottom: 16px; }
}
</style>
