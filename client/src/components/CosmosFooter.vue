<script setup>
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const year = new Date().getFullYear();
const eclipseSource = 'https://www.nasa.gov/image-article/solar-eclipse-of-the-heart/';
</script>

<template>
  <footer class="cosmos-footer" aria-labelledby="cosmos-closing-title">
    <div class="closing">
      <img class="eclipse" src="/images/cosmos/eclipse.webp" width="1440" height="1080" alt="" loading="lazy" decoding="async" />
      <div class="container closing-inner">
        <h2 id="cosmos-closing-title">{{ i18n.t('cosmos.closing.title') }}</h2>
        <a class="back-top" href="#cosmos-top">{{ i18n.t('cosmos.closing.top') }} <span aria-hidden="true">↑</span></a>
        <a class="eclipse-credit" :href="eclipseSource" target="_blank" rel="noopener noreferrer">
          {{ i18n.t('cosmos.closing.eclipse') }} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
    <div class="container footer-bar">
      <RouterLink class="brand" to="/" :aria-label="`PhyitE · ${i18n.t('nav.home')}`">
        <img src="/logo/phyite-logo.svg" width="300" height="56" alt="" loading="lazy" decoding="async" />
      </RouterLink>
      <nav :aria-label="i18n.t('cosmos.closing.nav')">
        <a href="#cosmos-solar-system">{{ i18n.t('cosmos.solarTitle') }}</a>
        <a href="#cosmos-observations">{{ i18n.t('cosmos.skyTitle') }}</a>
        <a href="#cosmos-spaceflight">{{ i18n.t('cosmos.flightTitle') }}</a>
        <a href="#cosmos-achievements">{{ i18n.t('cosmos.achievements.title') }}</a>
      </nav>
      <small>© {{ year }} PhyitE</small>
    </div>
  </footer>
</template>

<style scoped>
.cosmos-footer {
  --space-text: #f4f6f8;
  --space-muted: #a5afbb;
  --space-dim: #8a96a3;
  --space-line: rgba(255, 255, 255, .16);
  --space-line-strong: rgba(255, 255, 255, .38);
  --nasa-red: #fc3d21;
  --nasa-blue: #57a7ff;
  color: var(--space-text);
  background: #020406;
  border-block-start: 1px solid var(--space-line);
}
.closing {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}
.eclipse {
  position: absolute;
  z-index: -2;
  inset: 0 0 0 auto;
  width: 68%;
  height: 100%;
  object-fit: cover;
  object-position: 55% 50%;
}
.closing::before {
  position: absolute;
  z-index: -1;
  inset: 0;
  content: '';
  background:
    linear-gradient(rgba(255, 255, 255, .035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, .035) 1px, transparent 1px),
    radial-gradient(ellipse at 78% 46%, rgba(87, 167, 255, .16), transparent 46%);
  background-size: 92px 92px, 92px 92px, auto;
  mask-image: linear-gradient(90deg, rgba(0, 0, 0, .82), transparent 78%);
}
.closing::after {
  position: absolute;
  z-index: -1;
  inset: 0;
  background:
    linear-gradient(90deg, #020406 22%, rgba(2, 4, 6, .9) 42%, rgba(2, 4, 6, .2) 76%),
    linear-gradient(0deg, #020406, transparent 42%);
  content: '';
}
.closing-inner {
  position: relative;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 24px;
  min-height: clamp(270px, 30vw, 440px);
  padding-block: 52px 66px;
}
h2 {
  max-width: 70%;
  font-family: var(--font-display);
  font-size: clamp(36px, 5.3vw, 77px);
  font-weight: 600;
  line-height: 1.14;
}
h2::before {
  display: block;
  margin-block-end: .55em;
  color: var(--nasa-red);
  font-family: var(--font-display);
  font-size: 15px;
  font-style: italic;
  font-weight: 600;
  letter-spacing: .24em;
  content: '— 05';
}
.back-top {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 24px;
  min-height: 48px;
  padding: 10px 20px;
  border: 1px solid rgba(255, 255, 255, .74);
  border-radius: 0;
  background: rgba(2, 4, 6, .24);
  color: var(--space-text);
  font-size: 14px;
  font-weight: 700;
  transition: background .28s var(--ease), border-color .28s var(--ease), color .28s var(--ease), box-shadow .28s var(--ease);
}
.back-top::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 3px;
  content: '';
  background: var(--nasa-red);
  transform: scaleX(0);
  transform-origin: center;
  transition: transform .32s var(--ease);
  pointer-events: none;
}
.back-top:hover,
.back-top:focus-visible {
  border-color: var(--space-text);
  background: var(--space-text);
  color: #020406;
  box-shadow: 0 0 0 1px var(--space-text), 0 14px 36px -18px rgba(255, 255, 255, .6);
}
.back-top:hover::after,
.back-top:focus-visible::after {
  transform: scaleX(1);
}
.eclipse-credit {
  position: absolute;
  inset: auto var(--gutter) 16px auto;
  color: var(--space-muted);
  font-size: 12px;
}
.footer-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px 30px;
  min-height: 90px;
  padding-block: 16px;
  border-block-start: 1px solid var(--space-line);
}
.brand {
  flex: 0 0 auto;
}
.brand img {
  width: 136px;
  height: auto;
  filter: brightness(0) invert(.94);
}
nav {
  display: flex;
  flex-wrap: wrap;
  column-gap: clamp(16px, 2.8vw, 34px);
}
nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--space-muted);
  font-size: 14px;
}
nav a:hover,
.eclipse-credit:hover {
  color: var(--space-text);
  text-decoration: underline;
  text-underline-offset: 4px;
}
small {
  flex-shrink: 0;
  color: var(--space-dim);
  font-size: 12px;
}
@media (max-width: 720px) {
  .closing-inner {
    gap: 17px;
    align-content: end;
    min-height: 340px;
    padding-block: 178px 20px;
  }
  .eclipse {
    inset: 0 0 auto;
    width: 100%;
    height: 250px;
  }
  .closing::after {
    background: linear-gradient(0deg, #020406 31%, rgba(2, 4, 6, .2) 75%);
  }
  h2 {
    max-width: 100%;
  }
  .eclipse-credit {
    position: static;
  }
  .footer-bar {
    flex-wrap: wrap;
    gap: 10px 20px;
  }
  nav {
    order: 1;
    width: 100%;
  }
}
</style>
