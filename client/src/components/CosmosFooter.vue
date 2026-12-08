<script setup>
import homepageLogo from '/logo/phyite-logo.svg?raw';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const year = new Date().getFullYear();
const cliffsSource = 'https://science.nasa.gov/image-detail/web-first-images-release/';
// 沿用首页的字形与朱红色，仅在深色背景上提亮原本的墨色路径。
const footerLogo = `data:image/svg+xml,${encodeURIComponent(homepageLogo.replaceAll('#1E2638', '#F4EFE4'))}`;
</script>

<template>
  <footer class="cosmos-footer">
    <div class="footer-hero">
      <picture>
        <source
          media="(width < 900px)"
          type="image/avif"
          sizes="(max-width: 540px) 540px, 100vw"
          srcset="/images/cosmos/cosmic-cliffs-720.avif 720w, /images/cosmos/cosmic-cliffs-1440.avif 1440w"
        />
        <source
          media="(width < 900px)"
          type="image/webp"
          sizes="(max-width: 540px) 540px, 100vw"
          srcset="/images/cosmos/cosmic-cliffs-720.webp 720w, /images/cosmos/cosmic-cliffs-1440.webp 1440w"
        />
        <source
          type="image/avif"
          sizes="100vw"
          srcset="/images/cosmos/cosmic-cliffs-panorama-720.avif 720w, /images/cosmos/cosmic-cliffs-panorama-1440.avif 1440w, /images/cosmos/cosmic-cliffs-panorama-2048.avif 2048w"
        />
        <img
          class="footer-photo"
          loading="lazy"
          decoding="async"
          sizes="100vw"
          srcset="/images/cosmos/cosmic-cliffs-panorama-720.webp 720w, /images/cosmos/cosmic-cliffs-panorama-1440.webp 1440w, /images/cosmos/cosmic-cliffs-panorama-2048.webp 2048w"
          src="/images/cosmos/cosmic-cliffs-panorama-1440.webp"
          width="2048"
          height="683"
          :alt="i18n.t('cosmos.closing.art')"
        />
      </picture>
    </div>
    <div class="container footer-actions">
      <a class="space-button back-top" href="#space-top">
        {{ i18n.t('cosmos.closing.top') }} <span aria-hidden="true">↑</span>
      </a>
      <a class="space-image-credit footer-credit" :href="cliffsSource" target="_blank" rel="noopener noreferrer" :title="i18n.t('cosmos.closing.credit')">
        {{ i18n.t('cosmos.closing.photoCaption') }} <span aria-hidden="true">↗</span>
      </a>
    </div>
    <div class="container footer-branding">
      <div class="footer-bar">
        <RouterLink class="brand" to="/" :aria-label="`PhyitE · ${i18n.t('nav.home')}`">
          <img :src="footerLogo" width="455" height="164" alt="" decoding="async" />
        </RouterLink>
        <small class="copyright">© {{ year }} PhyitE · phyite.cn</small>
        <span class="footer-formula">∮ curiosity · d(knowledge) &gt; 0</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.cosmos-footer {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--paper);
}
.footer-hero {
  position: relative;
}
.footer-hero picture {
  display: block;
}
.footer-photo {
  width: 100%;
  height: auto;
  aspect-ratio: 2048 / 683;
  object-fit: contain;
}
.footer-hero::before {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(180deg, var(--paper), transparent 17%, transparent 73%, rgba(2, 4, 6, .68) 86%, var(--paper));
  pointer-events: none;
}
.footer-actions {
  position: absolute;
  inset: 62% 0 auto;
  max-width: none;
  display: grid;
  grid-template-columns: 8% 42% 44% 6%;
  align-items: center;
  padding: 0;
  transform: translateY(-50%);
  pointer-events: none;
}
.footer-actions a {
  pointer-events: auto;
}
.back-top {
  --space-arrow-shift: translateY(-3px);
  grid-column: 2;
  justify-self: center;
}
.footer-credit {
  grid-column: 3;
  justify-self: center;
  text-align: end;
}
.footer-branding {
  position: absolute;
  inset: 86% 0 auto;
  transform: translateY(-50%);
}
.footer-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  justify-self: stretch;
  gap: 14px;
  padding-block: 12px 16px;
  border-block-start: 1px solid var(--rule);
  color: var(--ink-2);
}
.brand {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  min-height: var(--tap-size);
  width: min(100%, 172px);
}
.brand img {
  width: 100%;
  height: auto;
}
.copyright {
  font-size: 13px;
}
.footer-formula {
  justify-self: end;
  font-size: clamp(13px, 2vw, 19px);
}
@media (width < 900px) {
  .cosmos-footer {
    display: flex;
    flex-direction: column;
    min-height: clamp(310px, 61vw, 460px);
  }
  .footer-hero {
    position: absolute;
    inset: 0;
  }
  .footer-hero picture {
    height: 100%;
  }
  .footer-photo {
    height: 100%;
    aspect-ratio: auto;
    object-fit: cover;
  }
  .footer-hero::before {
    background: linear-gradient(180deg, var(--paper), transparent 16% 52%, rgba(2, 4, 6, .66) 82%, var(--paper));
  }
  .footer-actions {
    position: relative;
    inset: auto;
    display: flex;
    flex-wrap: wrap;
    gap: 10px 14px;
    margin-block-start: auto;
    padding: 16px var(--gutter) 14px;
    transform: none;
  }
  .footer-credit {
    margin-inline-start: auto;
  }
  .footer-branding {
    position: relative;
    inset: auto;
    transform: none;
  }
  .footer-bar {
    color: var(--ink);
  }
}
@media (max-width: 560px) {
  .footer-actions .space-button {
    gap: 8px;
    padding-inline: 12px;
    font-size: 13px;
  }
  .footer-bar {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 3px 12px;
  }
  .brand {
    grid-row: span 2;
    width: min(100%, 140px);
  }
  .copyright {
    justify-self: end;
    font-size: 12px;
  }
  .footer-formula {
    font-size: clamp(11px, 3.25vw, 15px);
  }
}
</style>
