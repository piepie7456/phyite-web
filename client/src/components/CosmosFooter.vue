<script setup>
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const year = new Date().getFullYear();
const cliffsSource = 'https://science.nasa.gov/image-detail/web-first-images-release/';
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
    <div class="container footer-branding">
      <div class="container footer-actions">
        <a class="space-button back-top" href="#space-top">
          {{ i18n.t('cosmos.closing.top') }} <span aria-hidden="true">↑</span>
        </a>
        <a class="footer-credit" :href="cliffsSource" target="_blank" rel="noopener noreferrer" :title="i18n.t('cosmos.closing.credit')">
          <span class="space-image-credit credit-label">{{ i18n.t('cosmos.closing.photoCaption') }} <span aria-hidden="true">↗</span></span>
        </a>
      </div>
      <div class="footer-bar">
        <RouterLink class="brand" to="/" :aria-label="`PhyitE · ${i18n.t('nav.home')}`">
          <img src="/logo/phyite-logo-cosmos.svg" width="455" height="164" alt="" loading="lazy" decoding="async" />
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
  z-index: 1;
  isolation: isolate;
  overflow: hidden;
  margin-block-start: calc(-1 * clamp(44px, 6vw, 100px));
  background: transparent;
}
.footer-hero {
  position: relative;
  background: var(--paper);
  mask-image: linear-gradient(to bottom, transparent, #000 28%);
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
  background: linear-gradient(180deg, var(--paper), transparent 17%, transparent 73%, rgba(2, 4, 6, .18) 86%, rgba(2, 4, 6, .38));
  pointer-events: none;
}
.footer-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-block-end: 12px;
  pointer-events: none;
}
.footer-actions a {
  pointer-events: auto;
}
.back-top {
  --space-arrow-shift: translateY(-3px);
}
.footer-credit {
  display: inline-flex;
  align-items: center;
  min-height: var(--tap-size);
  text-align: end;
}
.footer-credit:hover .credit-label {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.footer-branding {
  position: absolute;
  inset: auto 0 0;
  max-width: none;
  padding-inline: 0;
}
.footer-bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  justify-self: stretch;
  gap: 14px;
  padding: 10px max(var(--gutter), calc((100% - var(--maxw)) / 2 + var(--gutter)));
  background: transparent;
  color: #f4f6f8;
  text-shadow: 0 1px 4px rgba(0, 0, 0, .85);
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
  font-family: var(--font-hand);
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
    background: linear-gradient(180deg, var(--paper), transparent 16% 52%, rgba(2, 4, 6, .18) 82%, rgba(2, 4, 6, .38));
  }
  .footer-actions {
    flex-wrap: wrap;
    gap: 10px 14px;
    padding-block-end: 12px;
  }
  .footer-credit {
    margin-inline-start: auto;
  }
  .footer-branding {
    position: relative;
    inset: auto;
    margin-block-start: auto;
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
