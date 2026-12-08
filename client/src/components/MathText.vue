<script setup>
import { computed } from 'vue';
import { renderMathToHtml, stripMathForMeta } from '@/utils/math';

const props = defineProps({
  text: {
    type: String,
    default: '',
  },
  tag: {
    type: String,
    default: 'span',
  },
  typeset: { type: Boolean, default: true },
});

const hasMath = computed(() => props.text.includes('$'));
</script>

<template>
  <component :is="tag" v-if="hasMath && typeset" class="math-text" v-html="renderMathToHtml(text)" />
  <component :is="tag" v-else class="math-text">{{ hasMath ? stripMathForMeta(text) : text }}</component>
</template>
