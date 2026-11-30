<script setup>
import { useI18n } from '@/stores/i18n';

defineProps({ priority: Boolean });

const i18n = useI18n();
</script>

<template>
  <img
    class="saturn-artwork"
    src="/images/cosmos/solar-system/saturn.webp"
    srcset="/images/cosmos/solar-system/saturn-small.webp 760w, /images/cosmos/solar-system/saturn.webp 1600w"
    sizes="(max-width: 720px) 85vw, (max-width: 1240px) 54vw, 620px"
    width="1600"
    height="1600"
    :alt="i18n.t('cosmos.solar.saturnAlt')"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
  />
</template>

<style scoped>
.saturn-artwork {
  display: block;
  width: 100%;
  height: auto;
}
</style>
