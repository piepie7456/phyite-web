<script setup>
import '@/styles/ocean.css';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { useI18n } from '@/stores/i18n';
import { features, motionChapters } from '@/data/ocean-chapters';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const sections = [{ id: 'lab', name: ['海水的运动', 'Ocean in motion'] }, ...features];
</script>

<template>
  <article>
    <header class="hero">
      <img class="panorama" src="/images/ocean/sunlight.webp" fetchpriority="high"
        srcset="/images/ocean/sunlight-1024.webp 1024w, /images/ocean/sunlight.webp 1983w"
        sizes="(max-width: 720px) 760px, (max-width: 1200px) 1300px, 100vw"
        :alt="t('一头座头鲸游过阳光照亮的海面下方', 'A humpback whale glides beneath the sunlit surface')" />
      <div class="container cover">
        <div class="intro fade-up">
          <p class="eyebrow" lang="en">
            <svg viewBox="0 0 40 28" width="40" height="28" aria-hidden="true">
              <path v-for="y in [5, 13, 21]" :key="y" :transform="'translate(0 ' + y + ')'" d="M1 0q5-5 10 0t10 0 10 0q4 4 8 1"/>
            </svg>
            {{ t('Ocean', 'Marine science') }}
          </p>
          <h1>{{ t('海洋', 'Ocean') }}</h1>
          <p class="lead">{{ t('海浪从哪里来？阳光能照到多深？从海面出发，一路下潜到水下三千米。', 'What sets waves in motion? How deep does sunlight reach? Dive 3,000 metres below the surface to find out.') }}</p>
          <RouterLink class="space-button start" to="#lab">
            {{ t('开始探索', 'Start exploring') }} <span aria-hidden="true">↓</span>
          </RouterLink>
        </div>
        <nav :aria-label="t('海洋专题目录', 'Ocean sections')">
          <RouterLink v-for="(section, i) in sections" :key="section.id" :to="'#' + section.id">
            <b>0{{ i + 1 }}</b>{{ t(...section.name) }}
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19h14V5"/></svg>
          </RouterLink>
        </nav>
      </div>
    </header>

    <section id="lab" class="container motion">
      <p v-if="!i18n.isEn" class="ocean-caption" lang="en">Ocean in motion</p>
      <h2>{{ t(...sections[0].name) }}</h2>
      <div class="cards">
        <RouterLink v-for="item in motionChapters" :key="item.id" class="card" :to="{ name: 'ocean-' + item.id }"
          :aria-label="t(item.name[0] + '实验', item.name[1] + ' experiment')">
          <div class="art">
            <ResponsiveImage :srcset="'/images/ocean/' + item.id + '-480.webp 480w, /images/ocean/' + item.id + '.webp 800w'"
              sizes="(max-width: 720px) 92vw, (max-width: 1240px) 30vw, 368px" decoding="async"
              :src="'/images/ocean/' + item.id + '.webp'" width="800" height="394" loading="lazy" :alt="t(...item.alt)" />
          </div>
          <h3>{{ t(...item.name) }}</h3>
          <p>{{ t(...item.intro) }}</p>
          <span class="entry">{{ t('进入实验', 'Try the experiment') }} <span aria-hidden="true">→</span></span>
        </RouterLink>
      </div>
    </section>

    <section v-for="item in features" :id="item.id" :key="item.id" class="feature">
      <ResponsiveImage class="panorama" :src="'/images/ocean/' + item.image + '.webp'"
        :srcset="'/images/ocean/' + item.image + '-1024.webp 1024w, /images/ocean/' + item.image + '.webp 1983w'"
        sizes="(max-width: 720px) 760px, (max-width: 1200px) 1250px, 100vw"
        loading="lazy" decoding="async" :alt="t(...item.alt)" />
      <div class="container">
        <div class="story">
          <p v-if="!i18n.isEn" class="ocean-caption" lang="en">{{ item.name[1] }}</p>
          <h2>{{ t(...item.name) }}</h2>
          <p>{{ t(...item.intro) }}</p>
          <RouterLink class="space-button" :to="{ name: 'ocean-' + item.id }">
            {{ t(...item.action) }} <span aria-hidden="true">→</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
svg { stroke: currentColor; stroke-width: 1.6; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.hero, .feature { position: relative; isolation: isolate; }
:deep(.panorama) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 36% center; z-index: -2; }
.hero::after, .feature::after {
  content: ''; position: absolute; inset: 0; z-index: -1;
  background: linear-gradient(90deg, #00132799, transparent 55%), linear-gradient(0deg, var(--paper), transparent 33%);
}
.cover { min-height: clamp(540px, 43vw, 770px); display: flex; flex-direction: column; }
.intro { margin-block: auto; padding: 60px 0; }
.eyebrow { display: flex; align-items: center; gap: 15px; color: var(--sea); letter-spacing: .31em; text-transform: uppercase; font-size: 14px; font-weight: 600; }
h1 { margin: 14px 0 22px; font-size: clamp(84px, 7.8vw, 126px); letter-spacing: .08em; line-height: 1.15; }
h1:lang(en) { letter-spacing: -.02em; }
.lead { width: min(19em, 38vw); font-size: clamp(17px, 1.32vw, 21px); color: #e4f4fa; text-shadow: 0 1px 5px #00172e; }
.space-button { margin-top: 30px; }
.start { --button-fill: var(--sea); --button-ink: var(--paper); --space-arrow-shift: translateY(3px); }
.ocean-theme a.start:hover { --button-fill: white; }
nav, .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(18px, 2.2vw, 36px); }
nav a {
  display: flex; gap: 16px; align-items: center; min-height: 74px; border-top: 1px solid var(--rule-strong);
  font-size: 16px; font-weight: 500; transition: color .2s, border-color .2s;
}
nav b { font: italic 600 23px var(--font-display); color: var(--sea); }
nav svg { margin-left: auto; }
nav a:hover { color: var(--sea); border-color: currentColor; }
section { scroll-margin-top: var(--header-height); }
.motion { padding-block: clamp(60px, 5vw, 90px) clamp(76px, 8vw, 144px); }
h2 { margin: 14px 0 34px; font-size: clamp(38px, 3.6vw, 64px); }
.card { display: flex; flex-direction: column; }
.art { overflow: hidden; }
.art :deep(img) { width: 100%; height: auto; transition: transform .55s var(--ease); }
.card:hover :deep(img) { transform: scale(1.05); }
h3 { margin: 24px 0 12px; font-size: clamp(27px, 2.3vw, 40px); }
.card p, .story h2 + p { color: var(--ink-2); line-height: 1.9; }
.card p { margin: 0 0 24px; }
.entry { display: flex; gap: 10px; color: var(--sea); align-items: center; margin-top: auto; font-size: 15px; font-weight: 600; }
.entry span { font-size: 20px; transition: transform .25s; }
.card:hover .entry span { transform: translateX(6px); }
.feature .container { min-height: clamp(460px, 40vw, 780px); display: flex; align-items: center; padding-block: 70px; }
.feature::after { background: linear-gradient(var(--paper), transparent 22%, transparent 78%, var(--paper)); }
.story { width: min(40%, 445px); }
.story h2 { margin-bottom: 22px; }
.story h2 + p { font-size: 18px; }
#dive .story { margin-left: auto; }
#dive :deep(img) { object-position: 14% center; }
@media (min-width: 721px) and (max-width: 1020px) {
  :deep(.panorama) { object-position: 29% center; }
  .hero::after { background: linear-gradient(90deg, #001327ce, transparent 65%), linear-gradient(0deg, var(--paper), transparent 35%); }
  .feature::after { background: linear-gradient(90deg,#021320c9,transparent 62%), linear-gradient(var(--paper),transparent 15%,transparent 85%,var(--paper)); }
  #dive::after { transform: scaleX(-1); }
}
@media (max-width: 720px) {
  :deep(.panorama) { height: clamp(280px, 70vw, 410px); object-position: 69% center; mask-image: linear-gradient(black 55%, transparent); }
  .hero .panorama { object-position: 63% center; }
  .hero::after, .feature::after { display: none; }
  .intro { padding: clamp(214px, 50vw, 295px) 0 40px; }
  h1 { margin: 4px 0 12px; font-size: 64px; }
  .lead, .story { width: 100%; }
  .eyebrow, .ocean-caption { font-size: 11px; }
  nav { gap: 12px; }
  nav a { display: block; padding-top: 10px; font-size: 14px; line-height: 1.4; }
  nav b { display: block; font-size: 19px; margin-bottom: 6px; }
  nav svg { display: none; }
  .cards { grid-template-columns: 1fr; gap: 42px; }
  .card p, h3 { margin-bottom: 8px; }
  .motion { padding-block: 56px; }
  .feature .container { padding-block: clamp(240px, 64vw, 360px) 58px; }
  .feature :deep(img) { mask-image: linear-gradient(transparent, black 18%, black 65%, transparent); }
  #dive :deep(img) { object-position: 6% center; }
  .story h2 + p { font-size: 16px; }
}
</style>
