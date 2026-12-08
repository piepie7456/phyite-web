<script setup>
import { useI18n } from '@/stores/i18n';
import ResponsiveImage from './ResponsiveImage.vue';

defineProps({ priority: Boolean });

const i18n = useI18n();
</script>

<template>
  <ResponsiveImage
    class="saturn-artwork"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
    :sizes="priority ? 'min(85vw, 555px)' : 'auto, (max-width: 720px) min(83vw, 410px), min(53vw, 555px)'"
    avif-srcset="/images/cosmos/solar-system/saturn-400.avif 400w, /images/cosmos/solar-system/saturn-small.avif 760w, /images/cosmos/solar-system/saturn-1120.avif 1120w, /images/cosmos/solar-system/saturn.avif 1600w"
    srcset="/images/cosmos/solar-system/saturn-400.webp 400w, /images/cosmos/solar-system/saturn-small.webp 760w, /images/cosmos/solar-system/saturn-1120.webp 1120w, /images/cosmos/solar-system/saturn.webp 1600w"
    src="/images/cosmos/solar-system/saturn.webp"
    width="1600"
    height="1600"
    :alt="i18n.t('cosmos.solar.saturnAlt')"
  />
</template>

<style scoped>
:deep(.saturn-artwork) {
  display: block;
  width: 100%;
  height: auto;
}
</style>
