<script setup>
import '@/styles/ecology.css';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { useI18n } from '@/stores/i18n';
import { habitats } from '@/data/ecology';
import { ecologyChapters } from '@/data/ecology-chapters';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const [island, atlas, notes] = ecologyChapters;
</script>

<template>
  <article class="ecology">
    <header class="cover">
      <picture>
        <source media="(max-width: 700px)" srcset="/images/ecology/woods-mobile.webp" />
        <img src="/images/ecology/woods.webp" width="1921" height="819" fetchpriority="high"
          :alt="t('晨光穿过森林，梅花鹿站在溪边的青苔上。','A sika deer stands on moss beside a stream in the morning light.')" />
      </picture>
      <div class="container opening">
        <p class="eyebrow fade-up" lang="en">
          <svg viewBox="0 0 46 30" width="42" height="28" aria-hidden="true">
            <path d="M2 27Q26 22 39 5M13 24Q6 18 10 10Q18 15 13 24M22 19Q15 12 21 4Q27 11 22 19M30 14Q30 4 43 2Q40 12 30 14M24 18Q34 14 40 19Q31 24 24 18M13 24Q22 21 27 28Q18 30 13 24"/>
          </svg>
          {{ t('Ecology', 'Field guide') }}
        </p>
        <h1 class="fade-up">{{ t('生态','Ecology') }}</h1>
        <p class="lead fade-up" v-if="i18n.isEn">Follow a drop of rain from the canopy to the soil and meet the lives it sustains.</p>
        <p class="lead fade-up" v-else>从一片叶子到一座森林，<br/>探索生物与环境之间的联系。</p>
        <RouterLink class="action fade-up" to="#eco-soil-island">
          {{ t('开始探索','Start exploring') }}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
        </RouterLink>
      </div>
    </header>

    <nav class="container contents" :aria-label="t('生态专题目录','Ecology chapters')">
      <RouterLink v-for="(item,i) in ecologyChapters" :key="item.id" :to="{name:'ecology-'+item.id}">
        <svg class="symbol" viewBox="0 0 32 32" aria-hidden="true">
          <path v-if="i===0" d="m2 10 14-7 14 7-14 7ZM3 16l13 7 13-7M3 22l13 7 13-7"/>
          <path v-else-if="i===1" d="M16 28C13 25 7 24 2 25V5Q11 4 16 9Q21 4 30 5V25Q21 24 16 28V9M6 11l6 2m-6 3 6 2m8-5 6-2m-6 7 6-2"/>
          <path v-else d="M14 5H5v23h21V17M3 11h5m-5 5h5m-5 5h5M13 20l1-5L26 3l4 4-12 12-5 1ZM23 6l4 4"/>
        </svg>
        <span>{{ t(...item.title) }}</span>
        <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
      </RouterLink>
    </nav>

    <section id="eco-soil-island" class="island">
      <div class="container split">
        <div class="copy">
          <p class="eyebrow">{{ t('土壤与水源','Soil and water') }}</p>
          <h2>{{ t(...island.title) }}</h2>
          <p class="body">{{ t(...island.intro) }}</p>
          <RouterLink class="action" :to="{name:'ecology-soil-island'}">
            {{ t(...island.action) }} <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
        <RouterLink class="model" :to="{name:'ecology-soil-island'}" tabindex="-1" aria-hidden="true">
          <ResponsiveImage decoding="async" src="/images/ecology/forest-pool.webp"
            srcset="/images/ecology/forest-pool-720.webp 720w, /images/ecology/forest-pool.webp 1106w"
            sizes="(max-width: 700px) 92vw, (max-width: 1240px) 48vw, 590px" width="1106" height="857" loading="lazy" alt="" />
        </RouterLink>
      </div>
    </section>

    <section id="eco-habitats" class="atlas">
      <div class="container">
        <div class="heading">
          <div>
            <p class="eyebrow">{{ t('生物与环境','Organisms and their environment') }}</p>
            <h2>{{ t(...atlas.title) }}</h2>
          </div>
          <RouterLink class="more" :to="{name:'ecology-habitats'}">{{ t(...atlas.action) }} <span aria-hidden="true">→</span></RouterLink>
        </div>
        <p class="body">{{ t(...atlas.intro) }}</p>
        <div class="gallery">
          <RouterLink v-for="item in habitats" :key="item.id" class="animal"
            :to="{name:'ecology-habitats',query:{habitat:item.id}}">
            <ResponsiveImage decoding="async" :src="'/images/ecology/cover-'+item.id+'.webp'" loading="lazy" width="620" height="620" alt=""/>
            <div>
              <h3>{{ t(...item.name) }}</h3>
              <p>{{ t(...item.question) }}</p>
            </div>
            <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
          </RouterLink>
        </div>
      </div>
    </section>

    <section id="eco-field-notes" class="journal">
      <ResponsiveImage mobile-src="/images/ecology/journal-mobile.webp" decoding="async"
          src="/images/ecology/journal.webp" width="1774" height="887" loading="lazy"
          :alt="t('苔藓上的手记本里画着蕨叶、野花和蝴蝶。','An open journal on moss with sketches of ferns, wildflowers and a butterfly.')" />
      <div class="container">
        <div class="copy">
          <p class="eyebrow">{{ t('自然观察','In the field') }}</p>
          <h2>{{ t(...notes.title) }}</h2>
          <p class="body">{{ t(...notes.intro) }}</p>
          <RouterLink class="action" :to="{name:'ecology-field-notes'}">
            {{ t(...notes.action) }} <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; flex-shrink: 0; }
section { scroll-margin-top: var(--header-height); }
.cover, .journal {
  position: relative;
  isolation: isolate;
  display: grid;
  align-items: center;
  background: #0c180f;
  min-height: clamp(510px,44vw,810px);
}
:is(.cover, .journal) > picture, :is(.cover, .journal) > picture::after { position: absolute; inset: 0; }
:is(.cover, .journal) > picture { z-index: -1; }
:is(.cover, .journal) > picture :deep(img) { width: 100%; height: 100%; object-fit: cover; object-position: 69% 46%; }
:is(.cover, .journal) > picture::after {
  content: '';
  background: linear-gradient(90deg,#08180d9e,transparent 64%),linear-gradient(transparent 70%,#101f17c9);
}
.opening { padding-block: 58px; }
.eyebrow {
  display: flex;
  gap: 13px;
  align-items: center;
  text-transform: uppercase;
  color: var(--leaf);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .22em;
}
h1 { font-size: clamp(86px,8vw,150px); letter-spacing: .065em; margin: 14px 0 22px; font-weight: 700; --delay:.08s; }
h1:lang(en) { letter-spacing: -.025em; }
.lead { color: #f3f6e9; font-size: clamp(19px,1.55vw,26px); line-height: 1.8; letter-spacing: .065em; --delay:.16s; }
.lead:lang(en) { max-width: 34ch; line-height: 1.55; letter-spacing: 0; }
.action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-top: 32px;
  background: var(--leaf);
  color: #122614;
  border-radius: 99px;
  padding: 0 24px;
  min-height: 50px;
  font-weight: 600;
  transition: background .24s;
  --delay: .23s;
}
.action:hover { background: #e1ffab; }
.action svg { width: 20px; height: 20px; }
.action span, .more span { font-size: 22px; }
.contents { display: grid; grid-template-columns: repeat(3,1fr); }
.contents a {
  display: flex;
  align-items: center;
  gap: 18px;
  font: 600 clamp(18px,1.5vw,24px)/1.3 var(--font-display);
  padding: 34px clamp(25px,3.5vw,64px);
  position: relative;
}
.contents a:first-child { padding-left: 0; }
.contents a:last-child { padding-right: 0; }
.contents a + a::before { content:''; position: absolute; left: 0; height: 34%; border-left: 1px solid #c9e5b344; }
.symbol { width: 32px; color: var(--leaf); }
.arrow { margin-left: auto; width: 21px; color: var(--lichen); transition: transform .3s; }
.contents a:hover, .more:hover { color: var(--leaf); }
a:hover .arrow { transform: translate(2px,-2px); color: var(--leaf); }
.island { overflow: hidden; background: radial-gradient(ellipse at 73% 50%,#405b30,transparent 48%),#1c3221; }
.split { display: grid; grid-template-columns: 1fr 1.15fr; align-items: center; gap: 4%; padding-block: 54px; }
.copy { max-width: 455px; }
h2 { font-weight: 700; font-size: clamp(38px,4.1vw,72px); margin: 18px 0; line-height: 1.2; }
.body { font-size: clamp(16px,1.23vw,20px); color: #d3dfcd; line-height: 1.95; }
section .eyebrow::before { content:''; width: 32px; height: 1px; background: currentColor; }
.model { position: relative; isolation: isolate; display: grid; place-items: center; }
.model :deep(img) { width: 100%; height: auto; filter: drop-shadow(0 20px 24px #05180880); }
.model::before, .model::after {
  content: '';
  position: absolute;
  z-index: -1;
  width: 94%;
  height: 38%;
  bottom: 4%;
  border: 1px solid #cdf7a43d;
  border-radius: 50%;
}
.model::after { transform: scale(.79); border-style: dashed; }
.atlas { padding-block: clamp(58px,7vw,110px); }
.heading { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.more { display: inline-flex; align-items: center; gap: 15px; color: var(--leaf); border-bottom: 1px solid; }
.gallery { display: grid; grid-template-columns: repeat(4,1fr); gap: 18px; margin-top: 38px; }
.animal { display: flex; align-items: end; isolation: isolate; position: relative; aspect-ratio: .76; overflow: hidden; border-radius: 10px; padding: 22px 18px; }
.animal :deep(img), .animal::after { position: absolute; width: 100%; height: 100%; inset: 0; z-index: -1; }
.animal :deep(img) { object-fit: cover; transition: transform .6s var(--ease); }
.animal:hover :deep(img) { transform: scale(1.055); }
.animal::after { content:''; background: linear-gradient(transparent 32%, #07130ad6 92%); }
.animal .arrow { position: absolute; right: 18px; top: 18px; color: white; filter: drop-shadow(0 1px 3px #000); }
h3 { font-size: 28px; margin-bottom: 7px; }
.animal p { font-size: 14px; }
.journal picture { display: block; }
.journal { min-height: clamp(460px,39vw,750px); }
.journal picture::after { background: linear-gradient(90deg,transparent 32%,#07160aea 79%); }
.journal picture :deep(img) { object-position: left center; }
.journal .copy { width: 40%; margin-left: auto; padding-block: 50px; }
@media(max-width: 980px) {
  .contents a { padding: 28px 20px; gap: 12px; }
  .gallery { grid-template-columns: repeat(2,1fr); }
  .animal { aspect-ratio: 1; }
  .journal .copy { width: 44%; }
  .journal picture::after { background: linear-gradient(90deg,transparent 25%,#07160ae8 62%); }
}
@media(max-width:700px) {
  .cover { align-items: end; min-height: 0; padding-top: 70vw; }
  .cover picture { height: 93vw; }
  .cover picture::after { background: linear-gradient(transparent 56%, #0c180f); }
  .opening { padding-block: 0 36px; }
  .eyebrow { font-size: 13px; }
  h1 { margin: 9px 0 14px; font-size: 66px; }
  .lead { font-size: 17px; }
  .action { margin-top: 22px; min-height: 46px; }
  .contents a { flex-direction: column; gap: 10px; font-size: 16px; padding: 24px 0; text-align: center; }
  .contents .arrow { display:none; }
  .contents a+a::before { top: 32%; }
  .symbol { width: 26px; }
  .split { grid-template-columns: 1fr; gap: 32px; }
  .model { grid-row: 1; }
  h2 { margin: 13px 0; }
  .heading { align-items: end; }
  .more { margin-bottom: 14px; font-size: 14px; gap: 5px; flex-shrink: 0; }
  .gallery { gap: 12px; margin-top: 24px; }
  .animal { aspect-ratio: .69; padding: 12px; }
  .animal p { font-size: 13px; }
  h3 { font-size: 21px; }
  .journal { min-height: 0; padding-top: 68vw; }
  .journal picture { height: 80vw; }
  .journal picture::after { background: linear-gradient(transparent 50%, #0c180f); }
  .journal .copy { margin: 0; width: auto; padding-top: 0; }
}
</style>
