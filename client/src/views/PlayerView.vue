<script setup>
import { computed, onBeforeUnmount, ref, watch, watchEffect } from 'vue';
import { useRoute } from 'vue-router';
import { subjectById, stageById, localName } from '@/data/taxonomy';
import { findAnimation, catalog, localized } from '@/data/catalog';
import { useI18n } from '@/stores/i18n';
import { applyMeta } from '@/utils/seo';
import { stripMathForMeta } from '@/utils/meta-text';
import AnimationCard from '@/components/AnimationCard.vue';
import MathText from '@/components/MathText.vue';

const i18n = useI18n();
const route = useRoute();
const item = computed(() => findAnimation(route.params.id));
const subject = computed(() => subjectById[item.value.subject]);
const stage = computed(() => stageById[item.value.stage]);
// 当前语言的展示文案（标题/简介/标签）
const view = computed(() => localized(item.value, i18n.isEn));
const frameWrap = ref(null);
const loaded = ref(false);
const failed = ref(false);
const attempt = ref(0);
const sName = (s) => localName(s, i18n.isEn);
const fullscreenAvailable = document.fullscreenEnabled;

const LOAD_TIMEOUT = 10_000;
let loadTimer = null;
let verifyController = null;

const related = computed(() =>
  catalog
    .filter((a) => a.id !== item.value.id && a.subject === item.value.subject)
    .sort((a, b) => (b.stage === item.value.stage) - (a.stage === item.value.stage) || !!b.file - !!a.file)
    .slice(0, 3),
);

function clearTimer() {
  if (loadTimer) clearTimeout(loadTimer);
  loadTimer = null;
}

function startTimer() {
  clearTimer();
  loadTimer = setTimeout(() => {
    if (!loaded.value) failed.value = true;
  }, LOAD_TIMEOUT);
}

function onLoad() {
  loaded.value = true;
  failed.value = false;
  clearTimer();
}

function onFail() {
  failed.value = true;
  clearTimer();
}

function resetFrame() {
  loaded.value = false;
  failed.value = false;
  startTimer();
}

// iframe 的 load 事件对 404/错误页同样会触发，所以先用 HEAD 探测一次真实文件状态
//（服务器与 nginx 均支持 HEAD，不下载正文，避免动画文件被下载两次）。
async function verifySource() {
  if (!item.value?.file) return;
  verifyController?.abort();
  const controller = new AbortController();
  verifyController = controller;
  try {
    const response = await fetch(item.value.file, { method: 'HEAD', signal: controller.signal });
    // 某些静态托管只响应 GET。HEAD 不受支持时交给 iframe 和超时逻辑处理。
    if (response.status === 405 || response.status === 501) return;
    if (!response.ok) throw new Error(String(response.status));
  } catch (err) {
    if (err?.name !== 'AbortError' && verifyController === controller) {
      failed.value = true;
      clearTimer();
    }
  }
}

function retry() {
  attempt.value += 1;
  resetFrame();
  verifySource();
}

async function fullscreen() {
  const el = frameWrap.value;
  if (!el) return;
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await el.requestFullscreen?.();
  } catch {
    // 浏览器拒绝全屏（权限/策略）时保持现状。
  }
}

watch(
  () => route.params.id,
  (id) => {
    if (!id || !item.value) return;
    resetFrame();
    verifySource();
  },
  { immediate: true },
);

onBeforeUnmount(() => {
  verifyController?.abort();
  verifyController = null;
  clearTimer();
});

watchEffect(() => {
  if (!item.value) return;
  applyMeta({ title: view.value.title, description: view.value.summary, path: route.path });
});
</script>

<template>
  <div class="player container" :style="{ '--c': subject.color }">
    <nav class="crumb" :aria-label="i18n.t('a11y.breadcrumb')">
      <RouterLink to="/explore">{{ i18n.t('player.explore') }}</RouterLink><span>/</span>
      <RouterLink :to="`/explore/${subject.id}/${stage.id}`">{{ i18n.isEn ? `${stage.en} · ${subject.en}` : `${stage.name}${subject.name}` }}</RouterLink><span>/</span>
      <b><MathText :text="view.title" /></b>
    </nav>

    <header class="title-row">
      <div>
        <h1><MathText :text="view.title" /></h1>
        <div class="tags">
          <span class="pill">{{ sName(subject) }} · {{ i18n.isEn ? stage.en : stage.name }}</span>
          <span v-for="t in view.tags" :key="t">#{{ t }}</span>
        </div>
      </div>
      <div class="actions">
        <a :href="item.file" target="_blank" rel="noopener noreferrer" class="btn btn-ghost sm">{{ i18n.t('player.newWindow') }}</a>
        <button v-if="fullscreenAvailable" class="btn btn-primary sm" type="button" @click="fullscreen">{{ i18n.t('player.fullscreen') }}</button>
      </div>
    </header>

    <div ref="frameWrap" class="stage-frame" :aria-busy="!loaded && !failed">
      <div v-if="!loaded && !failed" class="loading" role="status">{{ i18n.t('player.loading') }}</div>
      <div v-if="failed" class="load-error" role="alert">
        <p class="hand">{{ i18n.t('player.loadError') }}</p>
        <div class="load-actions">
          <button class="btn btn-primary sm" type="button" @click="retry">{{ i18n.t('player.retry') }}</button>
          <a :href="item.file" target="_blank" rel="noopener noreferrer" class="btn btn-ghost sm">{{ i18n.t('player.newWindow') }}</a>
        </div>
      </div>
      <!-- 动画不需要同源能力（无存储/网络/父页面通信），故收紧为仅允许脚本：
           即使动画出错或被篡改，也无法读取主站 DOM、Cookie 或 localStorage -->
      <iframe
        v-if="!failed"
        :key="`animation-${attempt}`"
        :src="item.file"
        :title="stripMathForMeta(view.title)"
        sandbox="allow-scripts"
        allow="fullscreen"
        allowfullscreen
        referrerpolicy="no-referrer"
        @load="onLoad"
        @error="onFail"
      />
    </div>

    <section class="about">
      <h2 class="section-label"><b>✎</b> {{ i18n.t('player.about') }}</h2>
      <p><MathText :text="view.summary" /></p>
    </section>

    <section v-if="related.length" class="related">
      <h2 class="section-label"><b>∴</b> {{ i18n.t('player.related') }}</h2>
      <div class="grid">
        <AnimationCard v-for="a in related" :key="a.id" :item="a" show-path />
      </div>
    </section>
  </div>
</template>

<style scoped>
.player {
  padding-top: 32px;
}
.crumb {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 14px;
  color: var(--ink-3);
}
.crumb a:hover {
  color: var(--ink);
}
.crumb b {
  color: var(--c);
  font-weight: 500;
}
.title-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
  flex-wrap: wrap;
  margin: 18px 0 26px;
}
h1 {
  font-family: var(--font-serif-cn);
  font-size: clamp(28px, 3.6vw, 42px);
  font-weight: 900;
}
.tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  margin-top: 12px;
  font-size: 13px;
  color: var(--ink-3);
}
.pill {
  padding: 2px 12px;
  border-radius: 999px;
  background: var(--c);
  color: var(--paper);
}
.actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.btn.sm {
  height: 38px;
  padding: 0 18px;
  font-size: 14px;
}
.stage-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  min-height: 460px;
  background: var(--card);
  border: 1px solid var(--rule-strong);
  border-radius: 6px;
  box-shadow: var(--shadow-lift);
  overflow: hidden;
}
.stage-frame:fullscreen {
  width: 100%;
  height: 100%;
  min-height: 0;
  border-radius: 0;
  border: 0;
}
iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
}
.loading {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 26px;
  color: var(--ink-3);
}
.load-error {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
  padding: 32px;
  text-align: center;
  background: var(--card);
}
.load-error p {
  max-width: 34em;
  font-size: 22px;
  color: var(--ink-2);
}
.load-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.about,
.related {
  margin-top: 64px;
}
.about p {
  margin-top: 18px;
  max-width: 760px;
  font-family: var(--font-serif-cn);
  font-size: 17px;
  line-height: 2;
  color: var(--ink-2);
}
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 26px;
  margin-top: 28px;
}
@media (max-width: 860px) {
  .grid {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 14px;
  }
  .stage-frame {
    aspect-ratio: auto;
    height: clamp(460px, 74vh, 720px);
    height: clamp(460px, 74svh, 720px);
    min-height: 0;
  }
}
@media (max-width: 560px) {
  .player {
    padding-top: 12px;
  }
  .crumb {
    align-items: center;
    gap: 0 8px;
  }
  .crumb a {
    display: inline-flex;
    align-items: center;
    min-height: var(--tap-size);
  }
  .title-row {
    gap: 14px;
    margin-block: 4px 14px;
  }
  .tags {
    gap: 4px 10px;
    margin-top: 8px;
  }
  .actions {
    width: 100%;
    gap: 8px;
  }
  .actions .btn {
    flex: 1 1 auto;
  }
  .btn.sm {
    min-height: var(--tap-size);
    height: auto;
    padding: 6px 12px;
    text-align: center;
  }
  .about,
  .related {
    margin-top: 36px;
  }
  .about p {
    font-size: 16px;
    line-height: 1.8;
  }
}
@media (max-width: 1000px) and (max-height: 550px) and (orientation: landscape) {
  .stage-frame {
    aspect-ratio: auto;
    height: max(300px, 85svh);
    min-height: 0;
  }
}
</style>
