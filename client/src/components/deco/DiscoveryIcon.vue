<script setup>
defineProps({ topic: { type: Object, required: true } });
</script>

<template>
  <span
    class="discovery-icon"
    :style="{
      '--topic-color': topic.color,
      '--topic-icon': `url('/icons/discovery/${topic.id}.svg')`,
    }"
    aria-hidden="true"
  />
</template>

<style scoped>
.discovery-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: var(--discovery-icon-size, 36px);
  aspect-ratio: 1;
  border-radius: 28%;
  color: var(--topic-color);
  background: color-mix(in srgb, currentColor 8%, var(--card));
  border: 1px solid color-mix(in srgb, currentColor 20%, var(--rule));
}
.discovery-icon::before {
  content: '';
  width: 73%;
  aspect-ratio: 1;
  background: currentColor;
  mask: var(--topic-icon) center / contain no-repeat;
}
</style>
