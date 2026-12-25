<script setup>
import space from '/icons/discovery/cosmos.svg?raw';
import ecology from '/icons/discovery/ecology.svg?raw';
import geography from '/icons/discovery/geology.svg?raw';
import ocean from '/icons/discovery/ocean.svg?raw';

defineProps({ topic: { type: Object, required: true } });

const icons = { space, ecology, geography, ocean };
const iconMask = (id) => `url("data:image/svg+xml,${encodeURIComponent(icons[id])}")`;
</script>

<template>
  <span
    class="discovery-icon"
    :style="{
      '--topic-color': topic.color,
      '--topic-icon': iconMask(topic.id),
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
