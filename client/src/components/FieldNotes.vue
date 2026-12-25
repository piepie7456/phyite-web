<script setup>
import { computed, ref, watch } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const t = (zh, en) => i18n.isEn ? en : zh;
const storageKey = 'phyite.ecology.notes.v1';
const labels = [['向阳处', 'In the sun'], ['背阴处', 'In the shade']];
const notes = ref(['', '']);
const local = ref(true);
const empty = computed(() => notes.value.every(text => !text.trim()));

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved) && saved.length === 2 && saved.every(s => typeof s === 'string')) {
    notes.value = saved;
  }
} catch {
  local.value = false;
}

watch(notes, () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(notes.value));
    local.value = true;
  } catch {
    local.value = false;
  }
}, { deep: true });

function download() {
  const content = labels.map((label, i) => t(...label) + '\r\n' + notes.value[i]).join('\r\n\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', content], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = t('生态观察手记', 'Field-notes') + '.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
</script>

<template>
  <div class="notebook">
    <h3>{{ t('阳光下和树荫里，有什么不同？', 'What changes in the shade?') }}</h3>
    <p>{{ t('找两块面积相近的地面，各观察五分钟。记下植物和昆虫的种类、数量，再比较两处的差异。', 'Choose two similar-sized patches of ground. Spend five minutes at each, recording the plants and insects you see. Compare the kinds and numbers you find.') }}</p>
    <div class="pages">
      <label v-for="(label, i) in labels" :key="i">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <g v-if="i === 0"><circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></g>
          <path v-else d="M12 2 5 11h3l-5 6h18l-5-6h3ZM12 17v5"/>
        </svg>
        {{ t(...label) }}
        <textarea v-model="notes[i]" rows="4" :placeholder="t('我观察到……', 'I noticed…')"></textarea>
      </label>
    </div>
    <div class="actions">
      <small>{{ local ? t('手记自动保存在本浏览器中。', 'Notes are saved in this browser.') : t('浏览器无法保存，请下载手记。', 'Storage unavailable. Download your notes to keep them.') }}</small>
      <button :disabled="empty" @click="download">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2v14m-5-5 5 5 5-5M3 16v5h18v-5"/></svg>
        {{ t('下载手记', 'Download notes') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.notebook { background: var(--cream); border: 1px solid #d6d8c0; padding: clamp(20px, 3vw, 42px); border-radius: 12px; }
h3 { font-size: clamp(22px, 2vw, 30px); line-height: 1.4; }
p { color: #475547; margin-top: 10px; }
.pages { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; margin-block: 26px; }
label, button, .actions { display: flex; align-items: center; gap: 9px; flex-wrap: wrap; }
label { font-size: 18px; font-weight: 600; }
svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
label:first-child svg { color: #aa6c19; }
textarea {
  padding: 0 4px;
  border: 0;
  background: repeating-linear-gradient(transparent 0 31px, #d8ddce 31px 32px);
  font: 400 16px/32px var(--font-sans);
  color: var(--pine);
  width: 100%;
  resize: vertical;
}
.actions { justify-content: space-between; color: var(--moss); }
button { font-size: 15px; cursor: pointer; background: transparent; border: 1px solid; color: var(--pine); padding: 8px 18px; border-radius: 24px; }
button:disabled { cursor: default; opacity: .6; }
button:enabled:hover { background: #e8eddf; }
@media (max-width: 640px) {
  .pages { grid-template-columns: minmax(0, 1fr); }
}
</style>
