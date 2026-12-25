<script setup>
import { nextTick, ref, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import DiscoveryIcon from '@/components/deco/DiscoveryIcon.vue';
import { discoveryTopics } from '@/data/discovery';
import { localName } from '@/data/taxonomy';
import { useI18n } from '@/stores/i18n';

defineProps({ cosmos: Boolean });

const i18n = useI18n();
const route = useRoute();

const discoveryOpen = ref(false);
const discoveryTrigger = ref(null);
const langOpen = ref(false);
const langTrigger = ref(null);
const navOpen = ref(false);
const nav = ref(null);
const navTrigger = ref(null);
const scrolled = ref(false);

const onScroll = () => (scrolled.value = window.scrollY > 8);

const dropdowns = [
  ['.discovery-dropdown', discoveryOpen],
  ['.lang-dropdown', langOpen],
];
const onDocClick = (e) => {
  for (const [selector, open] of dropdowns) {
    if (!e.target.closest?.(selector)) open.value = false;
  }
  if (!e.target.closest?.('.header')) navOpen.value = false;
};

const onDocKeydown = (e) => {
  if (e.key !== 'Escape') return;
  if (langOpen.value) {
    langOpen.value = false;
    langTrigger.value?.focus();
    return;
  }
  if (discoveryOpen.value) {
    const focusInMenu = document.activeElement?.closest('.discovery-dropdown');
    discoveryOpen.value = false;
    if (focusInMenu) discoveryTrigger.value?.focus();
    return;
  }
  if (navOpen.value && nav.value?.contains(document.activeElement)) navTrigger.value?.focus();
  closeAll();
};

const onResize = () => {
  if (window.innerWidth > 860) navOpen.value = false;
};

function onDiscoveryEnter(event) {
  if (event.pointerType === 'mouse') discoveryOpen.value = true;
}

function onDiscoveryLeave(event) {
  if (event.pointerType === 'mouse' && !event.currentTarget.querySelector(':focus-visible')) {
    discoveryOpen.value = false;
  }
}

// 焦点离开下拉面板时收起，避免键盘用户 Tab 走后菜单仍然悬空
function onFocusOut(event, menu) {
  const next = event.relatedTarget;
  if (next && event.currentTarget.contains(next)) return;
  if (menu === 'discovery') discoveryOpen.value = false;
  else if (menu === 'lang') langOpen.value = false;
}

function closeAll() {
  discoveryOpen.value = false;
  langOpen.value = false;
  navOpen.value = false;
}

async function toggleNav(event) {
  navOpen.value = !navOpen.value;
  if (navOpen.value && event.detail === 0) {
    await nextTick();
    nav.value?.querySelector('a')?.focus();
  }
}

let docListening = false;
function setDocListeners(on) {
  if (on === docListening) return;
  docListening = on;
  const method = on ? 'addEventListener' : 'removeEventListener';
  document[method]('click', onDocClick);
  document[method]('keydown', onDocKeydown);
}

watch(() => discoveryOpen.value || langOpen.value || navOpen.value, setDocListeners);

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  onScroll();
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onResize);
  setDocListeners(false);
});

watch(() => route.fullPath, closeAll);

function selectLang(lang) {
  i18n.setLocale(lang);
  langTrigger.value?.focus();
  langOpen.value = false;
}
</script>

<template>
  <header class="header" :class="{ scrolled }">
    <div class="container bar">
      <!-- 品牌 Logo 点击回首页 -->
      <RouterLink to="/" class="brand" :aria-label="`PhyitE ${i18n.t('nav.home')}`">
        <img v-if="cosmos" class="cosmos-logo" src="/logo/phyite-logo-cosmos.svg" alt="" width="455" height="164" />
        <template v-else>
          <img src="/logo/phyite-mark.svg" alt="" width="40" height="40" />
          <span class="word">Phy<em>it</em>E</span>
        </template>
      </RouterLink>

      <!-- 主导航 -->
      <nav id="site-nav" ref="nav" class="nav" :class="{ open: navOpen }" :aria-label="i18n.t('a11y.mainNav')">
        <!-- 1. 主页链接 -->
        <RouterLink to="/" class="nav-link" :class="{ active: route.name === 'home' }" :aria-current="route.name === 'home' ? 'page' : undefined" @click="closeAll">
          {{ i18n.t('nav.home') }}
        </RouterLink>

        <!-- 2. 学科页面 -->
        <RouterLink to="/explore" class="nav-link" :class="{ active: route.name === 'explore' || route.name === 'collection' }" :aria-current="route.name === 'explore' ? 'page' : undefined" @click="closeAll">
          {{ i18n.t('nav.subjects') }}
        </RouterLink>

        <!-- 3. 探索下拉栏 -->
        <div
          class="dropdown discovery-dropdown"
          :class="{ open: discoveryOpen }"
          @pointerenter="onDiscoveryEnter"
          @pointerleave="onDiscoveryLeave"
          @focusout="onFocusOut($event, 'discovery')"
        >
          <button
            ref="discoveryTrigger"
            class="nav-link dropdown-toggle"
            :class="{ active: route.meta.discovery }"
            type="button"
            aria-controls="discovery-menu"
            :aria-expanded="discoveryOpen"
            @click="discoveryOpen = !discoveryOpen"
          >
            <span>{{ i18n.t('nav.explore') }}</span>
            <svg class="chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" />
            </svg>
          </button>

          <ul v-show="discoveryOpen" id="discovery-menu" class="dropdown-menu discovery-menu">
            <li v-for="topic in discoveryTopics" :key="topic.id">
              <RouterLink
                :to="{ name: `discovery-${topic.id}` }"
                class="dropdown-item"
                exact-active-class="active"
                @click="closeAll"
              >
                <DiscoveryIcon :topic="topic" />
                <span class="item-name">{{ localName(topic, i18n.isEn) }}</span>
                <span class="item-sub" :lang="i18n.isEn ? 'zh-CN' : 'en'">{{ localName(topic, !i18n.isEn) }}</span>
              </RouterLink>
            </li>
          </ul>
        </div>
      </nav>

      <!-- 头部右侧区域 -->
      <div class="right">
        <!-- 语言切换 -->
        <div class="dropdown lang-dropdown" :class="{ open: langOpen }" @focusout="onFocusOut($event, 'lang')">
          <button
            ref="langTrigger"
            class="lang-btn"
            type="button"
            :aria-expanded="langOpen"
            :aria-label="i18n.t('a11y.switchLang')"
            aria-haspopup="menu"
            aria-controls="lang-menu"
            :title="i18n.t('a11y.switchLang')"
            @click="langOpen = !langOpen"
          >
            <span class="lang-icon" aria-hidden="true" />
            <span class="lang-text">{{ i18n.locale === 'zh' ? i18n.t('lang.zh') : i18n.t('lang.en') }}</span>
            <svg class="chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" />
            </svg>
          </button>

          <div v-if="langOpen" id="lang-menu" class="dropdown-menu lang-menu" role="menu">
            <button
              class="dropdown-item"
              :class="{ active: i18n.locale === 'zh' }"
              type="button"
              role="menuitem"
              @click="selectLang('zh')"
            >
              <span class="check-mark">{{ i18n.locale === 'zh' ? '✓' : '' }}</span>
              <span lang="zh-CN">{{ i18n.t('lang.zh') }}</span>
            </button>
            <button
              class="dropdown-item"
              :class="{ active: i18n.locale === 'en' }"
              type="button"
              role="menuitem"
              @click="selectLang('en')"
            >
              <span class="check-mark">{{ i18n.locale === 'en' ? '✓' : '' }}</span>
              <span lang="en">{{ i18n.t('lang.en') }}</span>
            </button>
          </div>
        </div>

        <!-- 移动端汉堡菜单 -->
        <button
          ref="navTrigger"
          class="burger"
          :aria-expanded="navOpen"
          :aria-label="i18n.t('a11y.menu')"
          aria-controls="site-nav"
          type="button"
          @click="toggleNav"
        >
          <span /><span />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  transition: background 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.header.geo-theme, .header.geo-theme.scrolled {
  background: var(--geo-dark);
  box-shadow: 0 1px 0 var(--rule);
}
.header.scrolled {
  /* 近乎不透明的纸色底，替代 backdrop-filter：滚动时无需每帧重算模糊 */
  background: rgba(244, 239, 228, 0.96);
  box-shadow: 0 1px 0 var(--rule);
}
.header.ocean-theme, .header.ocean-theme.scrolled {
  background: #031a2af7;
  box-shadow: 0 1px 0 var(--rule);
}
.header.ocean-theme .brand img { filter: brightness(0) invert(1); }
.header.ocean-theme .nav-link::after { background: var(--sea); }
.header.cosmos-theme {
  background: rgba(4, 9, 15, .92);
  box-shadow: 0 1px 0 rgba(220, 235, 255, .14);
}
.header.cosmos-theme.scrolled {
  background: rgba(4, 9, 15, .92);
}
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .header.cosmos-theme,
  .header.cosmos-theme.scrolled {
    background: rgba(5, 11, 19, .36);
    -webkit-backdrop-filter: blur(14px) saturate(130%);
    backdrop-filter: blur(14px) saturate(130%);
  }
}
@media (prefers-reduced-transparency: reduce) {
  .header.cosmos-theme,
  .header.cosmos-theme.scrolled {
    background: #080e16;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
.header.cosmos-theme .brand .cosmos-logo {
  width: 132px;
  height: auto;
}
.header.cosmos-theme .nav-link,
.header.cosmos-theme .lang-btn {
  color: #dce6f2;
  text-shadow: 0 1px 5px rgba(0, 0, 0, .65);
}
.bar {
  display: flex;
  align-items: center;
  gap: 36px;
  height: var(--header-height);
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}
.word {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--ink);
}
.word em {
  color: var(--math);
  font-style: italic;
  padding: 0 1px;
}

/* 导航 */
.nav {
  display: flex;
  align-items: center;
  gap: 8px;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  font-size: 15px;
  color: var(--ink-2);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  transition: color 0.2s;
}
.nav-link::after {
  content: '';
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 2px;
  height: 1.5px;
  background: var(--ink);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease);
}
.nav-link:hover,
.nav-link.active {
  color: var(--ink);
}
.nav-link:hover::after,
.nav-link.active::after {
  transform: scaleX(1);
}

.dropdown-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.chevron {
  transition: transform 0.25s var(--ease);
}
.dropdown.open .chevron {
  transform: rotate(180deg);
}

/* 通用下拉面板 */
.dropdown {
  position: relative;
}
.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  background: var(--card);
  border: 1px solid var(--rule);
  border-radius: 8px;
  box-shadow: var(--shadow-lift);
  padding: 6px;
  z-index: 60;
  animation: dropIn 0.2s var(--ease);
}
@keyframes dropIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 12px;
  border: 0;
  border-radius: 6px;
  background: none;
  text-align: left;
  cursor: pointer;
  font-size: 14px;
  color: var(--ink);
  text-decoration: none;
  box-sizing: border-box;
  transition: background 0.15s;
}
.dropdown-item:hover,
.dropdown-item.active {
  background: var(--paper-2);
}

/* 面板贴住触发按钮，指针移动到菜单时保持展开。 */
.discovery-menu {
  top: 100%;
  left: 0;
  min-width: 216px;
  margin: 0;
  list-style: none;
  animation: none;
}
.item-name {
  font-weight: 600;
}
.item-sub {
  font-size: 12px;
  color: var(--ink-3);
  margin-left: auto;
  font-family: var(--font-display);
}

/* 右侧工具栏 */
.right {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
}

/* 语言切换栏 */
.lang-dropdown {
  position: relative;
}
.lang-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  font-size: 13px;
  color: var(--ink-2);
  transition: background 0.2s, border-color 0.2s, color 0.2s;
}
.lang-btn:hover,
.lang-dropdown.open .lang-btn {
  background: var(--paper-2);
  border-color: var(--rule-strong);
  color: var(--ink);
}
.lang-icon {
  flex: none;
  width: 17px;
  height: 17px;
  background: var(--ink-3);
  mask: url('../assets/language-switch.svg') center / contain no-repeat;
}
.lang-text {
  font-size: 13px;
  font-weight: 500;
}
.lang-menu {
  right: 0;
  min-width: 140px;
}
.check-mark {
  width: 16px;
  font-weight: bold;
  color: var(--chemistry);
  font-size: 13px;
}

/* 汉堡菜单 */
.burger {
  display: none;
  width: 40px;
  height: 40px;
  border: 0;
  background: none;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  gap: 7px;
  padding: 0 9px;
}
.burger span {
  height: 1.5px;
  background: var(--ink);
}

@media (max-width: 860px) {
  .header {
    background: var(--paper);
    box-shadow: 0 1px 0 var(--rule);
  }
  .bar {
    gap: 10px;
  }
  .brand {
    min-height: var(--tap-size);
    gap: 8px;
  }
  .brand img {
    width: 32px;
    height: 32px;
  }
  .header.cosmos-theme .brand .cosmos-logo {
    width: 112px;
    height: auto;
  }
  .word {
    font-size: 25px;
  }
  .right {
    gap: 6px;
  }
  .lang-btn,
  .dropdown-item {
    min-height: var(--tap-size);
  }
  .burger {
    display: flex;
    width: var(--tap-size);
    height: var(--tap-size);
    border: 1px solid var(--rule);
    border-radius: var(--radius);
    padding-inline: 11px;
  }
  .burger[aria-expanded='true'] {
    background: var(--paper-2);
  }
  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100dvh - var(--header-height));
    overflow-y: auto;
    flex-direction: column;
    align-items: flex-start;
    padding: 12px var(--gutter) 20px;
    background: var(--paper);
    border-bottom: 1px solid var(--rule);
    box-shadow: 0 20px 30px -24px rgba(30, 38, 56, 0.35);
    display: none;
  }
  .nav.open {
    display: flex;
  }
  .nav-link {
    min-height: var(--tap-size);
    padding: 10px 0;
    font-size: 16px;
    width: 100%;
  }
  .nav-link::after {
    left: 0;
    right: auto;
    width: 40px;
  }
  .discovery-dropdown {
    width: 100%;
  }
  .discovery-menu {
    position: static;
    box-shadow: none;
    border: none;
    background: var(--paper-2);
    margin-top: 4px;
  }
}

.header.cosmos-theme .nav-link::after {
  background: #fc3d21;
}

</style>
