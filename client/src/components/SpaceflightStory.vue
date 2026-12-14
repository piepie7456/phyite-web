<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useI18n } from '@/stores/i18n';
import { spaceflight } from '@/data/spaceflight';
import ResponsiveImage from './ResponsiveImage.vue';
import FlightDiagram from './FlightDiagram.vue';

const i18n = useI18n();
const local = value => typeof value === 'string' ? value : value[i18n.locale];
const article = ref(null);
const active = ref('');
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
      <ol>
        <li v-for="(item, n) in spaceflight" :key="item.id">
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
        ? 'Reaching space and staying in orbit are two different challenges. The first photographs from space came back to Earth within minutes. A decade later, a small satellite was circling the planet every 96 minutes. How did that become possible?'
        : '飞到太空和留在轨道上，是两个不同的问题。拍下第一张太空地球照片的相机，几分钟后就落回了地面。十多年后，一颗小小的卫星却能每隔约 96 分钟绕地球一圈。人类是怎样跨过这一步的？' }}</p>
      <section v-for="(story, n) in spaceflight" :id="story.id" :key="story.id" :aria-labelledby="story.id + '-title'">
        <h2 :id="story.id + '-title'">{{ local(story.label) }}<small>{{ local(story.date) }}</small></h2>
        <div class="body">
          <div>
            <h3>{{ local(story.title) }}</h3>
            <p>{{ local(story.intro) }}</p>
            <p>{{ local(story.text) }}<sup><RouterLink :to="{ hash: '#ref-' + story.id }">[{{ n + 1 }}]</RouterLink></sup></p>
            <RouterLink v-if="story.id === 'apollo'" :to="{ name: 'space-apollo-11' }">
              {{ i18n.t('cosmos.mission.link') }} →
            </RouterLink>
          </div>
          <figure v-if="story.image">
            <ResponsiveImage loading="lazy" decoding="async" :src="story.image.src" :srcset="story.image.srcset"
              :avif-srcset="story.image.avifSrcset" sizes="(max-width: 760px) 92vw, min(34vw, 440px)"
              :alt="local(story.image.alt)" :width="story.image.width" :height="story.image.height" />
            <figcaption>
              <a :href="story.image.sourceUrl || story.source" target="_blank" rel="noopener noreferrer">
                {{ local(story.image.caption) }} · {{ story.image.credit }} ↗
              </a>
            </figcaption>
          </figure>
          <FlightDiagram v-else :scene="story.id" />
        </div>
        <RouterLink class="return" to="#contents">↑ {{ i18n.isEn ? 'Contents' : '返回目录' }}</RouterLink>
      </section>
      <section id="references">
        <h2>{{ i18n.isEn ? 'References' : '参考资料' }}</h2>
        <ol>
          <li v-for="story in spaceflight" :id="'ref-' + story.id" :key="story.id">
            <RouterLink :to="{ hash: '#' + story.id }" :aria-label="local(story.label)">↑</RouterLink>
            <a :href="story.source" target="_blank" rel="noopener noreferrer">
              {{ story.id === 'starship' ? (i18n.isEn ? 'Guinness World Records' : '吉尼斯世界纪录') : 'NASA' }} · {{ local(story.label) }} ↗
            </a>
          </li>
        </ol>
        <RouterLink to="#contents">↑ {{ i18n.isEn ? 'Contents' : '返回目录' }}</RouterLink>
      </section>
    </div>
  </div>
</template>

<style scoped>
.reading { display: grid; grid-template-columns: 196px minmax(0, 1fr); gap: clamp(32px, 4vw, 72px); align-items: start; }
nav, section, #references li { scroll-margin-top: calc(var(--header-height) + 20px); }
nav { position: sticky; top: calc(var(--header-height) + 20px); max-height: calc(100dvh - var(--header-height) - 40px); overflow: auto; }
strong { display: block; padding-bottom: 12px; border-bottom: 1px solid var(--rule-strong); }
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
.return { display: none; }
#references ol { padding-left: 1.6em; color: var(--space-muted); line-height: 2; }
#references li a:first-child { padding: 0 10px 0 4px; }
#references li:target { background: var(--paper-2); outline: 1px solid var(--rule-strong); }
@media (max-width: 1050px) {
  .reading { display: block; }
  nav { position: static; max-height: none; margin-bottom: 26px; }
  nav ol { display: grid; grid-template-columns: repeat(2, 1fr); column-gap: 12px; }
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
