<script setup>
import { ref } from 'vue';

defineOptions({ inheritAttrs: false });

defineProps({
  src: { type: String, required: true },
  srcset: String,
  avifSrcset: String,
  sizes: String,
});

const useFallback = ref(false);
</script>

<template>
  <picture>
    <source v-if="avifSrcset && !useFallback" type="image/avif" :srcset="avifSrcset" :sizes="sizes" />
    <img v-bind="$attrs" :sizes="sizes" :srcset="useFallback ? undefined : srcset" :src="src" @error="useFallback = true" />
  </picture>
</template>

<style scoped>
picture {
  display: contents;
}
</style>
