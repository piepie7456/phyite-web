<script setup>
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (key) => i18n.t(`cosmos.ach.${key}`);
const back = { name: 'discovery-space', hash: '#space-achievements' };
</script>

<template>
  <article class="feature ach">
    <header class="hero">
      <div class="hero-media">
        <img src="/images/cosmos/china-rocket-launch-1440.webp" alt="" width="1440" height="810" fetchpriority="high" />
      </div>
      <RouterLink class="back" :to="back"><span aria-hidden="true">←</span> {{ t('back') }}</RouterLink>
      <div class="hero-copy">
        <p class="kicker">{{ t('hero') }}</p>
        <h1>{{ i18n.t('cosmos.achievements.title') }}</h1>
        <p class="dek">
          {{ i18n.isEn ? 'Nothing here yet' : '这里什么也没有' }}<br>
          {{ i18n.isEn ? 'Come back later to explore what lies ahead.' : '后面的区域以后再来探索吧' }}
        </p>
      </div>
    </header>
  </article>
</template>

<style scoped>
.ach {
  --history-accent: #f2c265;
  overflow-x: clip;
  font-family: var(--font-serif-cn);
  color: var(--ink);
}
.hero {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: min(100vh, 900px);
  overflow: hidden;
  color: #eef3fb;
}
.hero-media {
  position: absolute;
  inset: 0;
  z-index: -2;
}
.hero-media img {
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
    radial-gradient(ellipse 60% 55% at 18% 84%, rgba(3, 6, 11, .72), transparent 72%),
    linear-gradient(to top, #03060b 0%, rgba(3, 6, 11, .7) 22%, rgba(3, 6, 11, .18) 52%, rgba(3, 6, 11, 0) 78%);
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
  margin: 0 0 14px;
  color: var(--history-accent);
  font-family: var(--font-sans);
  font-size: 13px;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.hero h1 {
  max-width: 520px;
  margin: 0;
  font-family: var(--font-serif-cn);
  font-size: clamp(50px, 6.2vw, 96px);
  font-weight: 700;
  line-height: 1.12;
}
.dek {
  max-width: 24em;
  margin: 22px 0 0;
  color: #d8e0ec;
  font-size: clamp(18px, 1.8vw, 22px);
  line-height: 1.7;
}
@media (max-width: 720px) {
  .back { inset-block-start: 16px; }
}
</style>
<style scoped src="../styles/space-article.css"></style>
