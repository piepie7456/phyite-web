<script setup>
import { useI18n } from '@/stores/i18n';

defineProps({
  credit: { type: String, required: true },
});

const i18n = useI18n();
</script>

<template>
  <details class="image-details">
    <summary>{{ i18n.t('cosmos.photoAttribution') }}</summary>
    <p>{{ credit }}</p>
  </details>
</template>

<style scoped>
.image-details {
  color: var(--ink-2);
  font-size: 12px;
  line-height: 1.5;
}
summary {
  width: fit-content;
  padding-block: 6px;
  cursor: pointer;
}
p {
  overflow-wrap: anywhere;
}
</style>
