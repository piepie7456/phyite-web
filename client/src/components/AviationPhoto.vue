<script setup>
import { computed } from 'vue';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import { achievementsImages } from '@/data/achievements-images';
import { useI18n } from '@/stores/i18n';

const props = defineProps({ flyer: Boolean });
const i18n = useI18n();
const photo = computed(() => props.flyer ? achievementsImages.wrightFirstFlight : achievementsImages.bellX1);
</script>

<template>
  <figure>
    <ResponsiveImage
      :src="photo.src" :srcset="photo.srcset" :avif-srcset="photo.avifSrcset"
      :width="photo.width" :height="photo.height" :alt="photo.alt[i18n.locale]"
      loading="lazy" decoding="async"
      sizes="(max-width: 760px) 100vw, min(60vw, 950px)"
    />
    <figcaption>
      <a class="space-image-credit" :href="photo.sourceUrl" target="_blank" rel="noopener noreferrer" :title="photo.credit">
        {{ flyer ? (i18n.isEn ? 'Wright Flyer' : '莱特飞行者号') : 'Bell X-1' }} · {{ flyer ? '1903' : '1947' }} ↗
      </a>
    </figcaption>
  </figure>
</template>

<style scoped>
figure { position: relative; margin: 0; }
figure :deep(img) { width: 100%; height: 100%; object-fit: cover; }
figcaption { position: absolute; bottom: 14px; left: 5%; }
</style>
