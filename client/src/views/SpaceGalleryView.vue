<script setup>
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { galleryImage } from '@/data/cosmos';
import { galleryPhotos } from '@/data/space-gallery';
import { localName } from '@/data/taxonomy';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const name = (photo) => localName(photo, i18n.isEn);
</script>

<template>
  <article class="container gallery">
    <header>
      <RouterLink class="back" to="/discover/space#space-observations">
        <span aria-hidden="true">←</span> {{ i18n.t('cosmos.skyTitle') }}
      </RouterLink>
      <h1 id="gallery-title">{{ i18n.t('cosmos.sky.gallery.title') }}</h1>
    </header>
    <section class="photos" aria-labelledby="gallery-title">
      <figure v-for="(photo, index) in galleryPhotos" :key="photo.id">
        <ResponsiveImage
          v-bind="galleryImage(photo)"
          sizes="auto, (max-width: 600px) 92vw, min(46vw, 560px)"
          :loading="index === 0 ? 'eager' : 'lazy'"
          decoding="async"
          :alt="name(photo)"
        />
        <figcaption>
          <h2>{{ photo.label ?? name(photo) }}</h2>
          <p>{{ i18n.isEn ? photo.descriptionEn : photo.description }}</p>
          <a
            class="photo-source"
            :href="photo.source"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`${i18n.t('cosmos.gallery.original')} · ${photo.label ?? name(photo)}`"
            :title="photo.credit"
          >
            {{ i18n.t('cosmos.gallery.original') }} <span aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </figure>
    </section>
  </article>
</template>

<style scoped>
.gallery {
  padding-block: clamp(22px, 5vw, 68px) clamp(40px, 7vw, 92px);
}
.back {
  letter-spacing: .04em;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: var(--tap-size);
  color: var(--ink-2);
  font-size: 14px;
}
.back:hover,
.photo-source:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
h1,
h2 {
  font-family: var(--font-sans);
  font-weight: 800;
}
h1 {
  margin-block-start: 8px;
  font-size: clamp(36px, 6vw, 76px);
}
.photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(12px, 2vw, 24px);
  margin-block-start: clamp(24px, 5vw, 62px);
  padding-block-start: 19px;
  border-block-start: 1px solid var(--rule);
}
figure {
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin: 0;
  border: 1px solid var(--rule);
  background: var(--card);
}
figure :deep(img) {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: contain;
  background: #000;
}
figcaption {
  flex: 1;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 10px;
  padding: clamp(16px, 2vw, 26px) clamp(16px, 2vw, 26px) 10px;
  border-block-start: 1px solid var(--rule);
}
h2 {
  font-size: clamp(17px, 2.1vw, 23px);
}
figcaption p {
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.8;
}
.photo-source {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  color: var(--physics);
  gap: 6px;
  min-height: var(--tap-size);
  font-size: 14px;
}
@media (max-width: 600px) {
  .photos { grid-template-columns: minmax(0, 1fr); gap: 26px; }
}
</style>
