<script setup>
import { computed } from 'vue';
import { renderMathToHtml } from '@/utils/math';

const props = defineProps({
  text: {
    type: String,
    default: '',
  },
  tag: {
    type: String,
    default: 'span',
  },
});

const hasMath = computed(() => props.text.includes('$'));
const html = computed(() => (hasMath.value ? renderMathToHtml(props.text) : ''));
</script>

<template>
  <component :is="tag" v-if="hasMath" class="math-text" v-html="html" />
  <component :is="tag" v-else class="math-text">{{ text }}</component>
</template>
