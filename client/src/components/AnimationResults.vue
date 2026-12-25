<script setup>
import { computed, ref, watch } from 'vue';
import { localized } from '@/data/catalog';
import { useI18n } from '@/stores/i18n';
import AnimationCard from './AnimationCard.vue';

const props = defineProps({
  items: { type: Array, required: true },
  showPath: Boolean,
});

const i18n = useI18n();
const tagOf = (a) => localized(a, i18n.isEn).tags;

const q = ref('');
const tag = ref(null);
const onlyReady = ref(false);
const filtersOpen = ref(false);
const extraFilterCount = computed(() => Number(Boolean(tag.value)) + Number(onlyReady.value));

const tags = computed(() => [...new Set(props.items.flatMap(tagOf))]);

// 切换语言后标签集合会变，旧语言的选中项需要清空，否则会得到空列表
watch(tags, (list) => {
  if (tag.value && !list.includes(tag.value)) tag.value = null;
});

// 预构建当前集合的规范化搜索索引，避免每次输入都重新拼接和替换字符串
const searchIndex = computed(
  () =>
    new Map(
      props.items.map((a) => [
        a.id,
        `${a.id} ${a.title} ${a.summary} ${a.en.title} ${a.en.summary} ${a.tags.join(' ')} ${a.en.tags.join(' ')}`
          .toLowerCase()
          .replace(/\$/g, ''),
      ]),
    ),
);

const shown = computed(() => {
  const kw = q.value.trim().toLowerCase().replace(/\$/g, '');
  const index = searchIndex.value;
  return props.items.filter(
    (a) =>
      (!tag.value || tagOf(a).includes(tag.value)) &&
      (!onlyReady.value || a.file) &&
      (!kw || index.get(a.id).includes(kw)),
  );
});

function clearFilters() {
  q.value = '';
  tag.value = null;
  onlyReady.value = false;
}
</script>

<template>
  <section class="container layout">
    <aside class="filters">
      <label class="search">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.5" /><path d="m13.5 13.5 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" /></svg>
        <input v-model="q" type="search" autocomplete="off" spellcheck="false" :placeholder="i18n.t('collection.searchPlaceholder')" :aria-label="i18n.t('collection.searchPlaceholder')" />
      </label>

      <button class="filter-toggle" type="button" :aria-expanded="filtersOpen" aria-controls="result-filters" @click="filtersOpen = !filtersOpen">
        {{ i18n.t('collection.filters') }}<span v-if="extraFilterCount">({{ extraFilterCount }})</span>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </button>
      <div id="result-filters" class="filter-options" :class="{ open: filtersOpen }">
        <h2 class="filters-title">{{ i18n.t('collection.tags') }}</h2>
        <div class="tags">
          <button type="button" :class="{ on: !tag }" :aria-pressed="!tag" @click="tag = null">{{ i18n.t('collection.all') }}</button>
          <button v-for="t in tags" :key="t" type="button" :class="{ on: tag === t }" :aria-pressed="tag === t" @click="tag = tag === t ? null : t">#{{ t }}</button>
        </div>

        <label class="check">
          <input v-model="onlyReady" type="checkbox" />
          <span>{{ i18n.t('collection.onlyReady') }}</span>
        </label>
      </div>

      <button v-if="q || tag || onlyReady" class="clear" type="button" @click="clearFilters">{{ i18n.t('collection.clear') }} ×</button>
    </aside>

    <div>
      <p class="count" aria-live="polite">
        {{ i18n.t('collection.countPre') }} <b>{{ shown.length }}</b> {{ i18n.t('collection.countPost') }}
      </p>
      <div v-if="shown.length" class="grid">
        <AnimationCard v-for="a in shown" :key="a.id" :item="a" :show-path="showPath" />
      </div>
      <div v-else class="empty">
        <p class="hand">{{ i18n.t('collection.emptyHand') }}</p>
        <span>{{ i18n.t('collection.emptyHint') }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 48px;
  align-items: start;
}
.filters {
  position: sticky;
  top: 96px;
}
.search {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
  height: 44px;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius);
  background: var(--card);
}
.search:focus-within {
  border-color: var(--c, var(--physics));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--c, var(--physics)) 16%, transparent);
}
.search svg {
  width: 18px;
  color: var(--ink-3);
  flex: none;
}
.search input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: none;
  font-size: 14px;
}
.filter-toggle {
  display: none;
}
.filters-title {
  margin: 28px 0 12px;
  font-family: var(--font-display);
  font-style: italic;
  font-size: 17px;
  font-weight: 500;
  color: var(--ink-3);
}
.filters-title:lang(zh) { font-style: normal; color: var(--ink-2); }
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  max-block-size: 12rem;
  overflow-y: auto;
  margin: -5px;
  padding: 5px;
}
.tags button {
  padding: 4px 12px;
  border: 1px solid var(--rule-strong);
  border-radius: 999px;
  background: transparent;
  font-size: 13px;
  color: var(--ink-2);
  cursor: pointer;
}
.tags button:hover {
  border-color: var(--c, var(--physics));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--c, var(--physics)) 16%, transparent);
  color: var(--c);
}
.tags button.on {
  background: var(--c);
  border-color: var(--c, var(--physics));
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--c, var(--physics)) 16%, transparent);
  color: var(--paper);
}
.check {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  font-size: 14px;
  color: var(--ink-2);
  cursor: pointer;
}
.check input {
  accent-color: var(--c);
  width: 16px;
  height: 16px;
}
.clear {
  margin-top: 20px;
  padding: 0;
  border: 0;
  background: none;
  font-size: 14px;
  color: var(--math);
  cursor: pointer;
}
.clear:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.count {
  margin-bottom: 18px;
  font-size: 14px;
  color: var(--ink-3);
}
.count b {
  font-family: var(--font-display);
  font-size: 22px;
  color: var(--ink);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: 26px;
}
.empty {
  padding: 80px 0;
  text-align: center;
  color: var(--ink-3);
}
.empty .hand {
  font-size: 32px;
  color: var(--ink-2);
}
@media (max-width: 860px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
  }
  .filters {
    position: static;
  }
}
@media (max-width: 760px) {
  .filters {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;
  }
  .filter-options, .clear {
    grid-column: 1 / -1;
  }
  .clear {
    justify-self: start;
  }
  .layout {
    gap: 14px;
  }
  .search {
    height: 48px;
  }
  .search input {
    font-size: 16px;
  }
  .filter-toggle {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: var(--tap-size);
    padding: 0 12px;
    border: 1px solid var(--rule-strong);
    border-radius: var(--radius);
    background: var(--card);
    font-size: 14px;
    cursor: pointer;
  }
  .filter-toggle[aria-expanded='true'] svg {
    rotate: 180deg;
  }
  .filter-options:not(.open) {
    display: none;
  }
  .filter-options {
    margin-top: 8px;
    padding: 12px 12px 4px;
    border: 1px solid var(--rule);
    border-radius: var(--radius);
    background: var(--card);
  }
  .filters-title {
    margin: 0 0 8px;
  }
  .tags button,
  .check,
  .clear {
    min-height: var(--tap-size);
  }
  .check,
  .clear {
    margin-top: 8px;
  }
  .clear {
    padding-inline: 12px;
  }
  .count {
    margin-bottom: 10px;
  }
  .grid {
    gap: 14px;
  }
}
@media (max-width: 450px) {
  .filters:lang(en) .search {
    grid-column: 1 / -1;
  }
  .filter-toggle {
    justify-self: start;
  }
}
@media (max-width: 370px) {
  .search {
    grid-column: 1 / -1;
  }
}
</style>
