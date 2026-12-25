<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { whenNearby } from '@/utils/viewport';

defineOptions({ inheritAttrs: false });

const props = defineProps({
  src: { type: String, required: true },
  srcset: String,
  avifSrcset: String,
  mobileSrc: String,
  sizes: String,
  loading: String,
});

const useFallback = ref(false);
const image = ref(null);
const ready = ref(props.loading !== 'lazy');
let cancel;

// 原生 lazy 在慢速网络下可能预取数屏。先用原有宽高占位，接近视口才交给 picture 选图。
onMounted(() => {
  if (!ready.value) cancel = whenNearby(image.value, () => { ready.value = true; });
});
onBeforeUnmount(() => cancel?.());
watch(() => props.src, () => { useFallback.value = false; });
watch(() => props.loading, loading => {
  if (loading !== 'lazy') ready.value = true;
});

// `sizes="auto, …"` 只有 Chromium 的懒加载图片会解析；其它浏览器会把整个列表当作非法值、
// 退回 100vw 并请求最大的候选图。这里去掉开头的 auto，保留可精确计算宽度的媒体查询列表。
const resolvedSizes = computed(() => props.sizes?.replace(/^auto,\s*/, ''));
</script>

<template>
  <picture>
    <source v-if="ready && mobileSrc && !useFallback" media="(max-width: 700px)" :srcset="mobileSrc" />
    <source v-if="ready && avifSrcset && !useFallback" type="image/avif" :srcset="avifSrcset" :sizes="resolvedSizes" />
    <img
      ref="image" v-bind="$attrs" :loading="loading" :sizes="resolvedSizes"
      :srcset="ready && !useFallback ? srcset : undefined" :src="ready ? src : undefined"
      @error="useFallback = true"
    />
  </picture>
</template>

<style scoped>
picture {
  display: contents;
}
img:not([src]) {
  opacity: 0;
}
</style>
