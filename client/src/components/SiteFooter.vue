<script setup>
import { subjects, stages, localName } from '@/data/taxonomy';
import { useI18n } from '@/stores/i18n';
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { whenNearby } from '@/utils/viewport';
const i18n = useI18n();
const footer = ref(null);
const showHand = ref(false);
let cancel;
onMounted(() => { cancel = whenNearby(footer.value, () => { showHand.value = true; }); });
onBeforeUnmount(() => cancel?.());
const year = new Date().getFullYear();
const sName = (s) => localName(s, i18n.isEn);
</script>

<template>
  <footer ref="footer" class="footer">
    <div class="container">
      <div class="top">
        <div class="about">
          <img src="/logo/phyite-logo.svg" alt="PhyitE — Physics is too Easy" class="logo" width="455" height="164" loading="lazy" decoding="async" />
          <p>{{ i18n.t('footer.tagline') }}</p>
        </div>
        <nav v-for="s in subjects" :key="s.id" class="col" :aria-label="sName(s)">
          <h2 class="col-title" :style="{ color: s.color }">{{ sName(s) }} <i>{{ i18n.isEn ? s.name : s.en }}</i></h2>
          <RouterLink v-for="st in stages" :key="st.id" :to="`/explore/${s.id}/${st.id}`">
            {{ i18n.isEn ? `${s.en} · ${st.en}` : `${st.name}${s.name}` }}
          </RouterLink>
        </nav>
      </div>
      <div class="bottom">
        <span>© {{ year }} PhyitE · phyite.cn</span>
        <span class="signature" :class="{ hand: showHand }">∮ curiosity · d(knowledge) &gt; 0</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--footer-gap, 120px);
  border-top: 1px solid var(--rule);
  background: linear-gradient(to bottom, rgba(236, 229, 214, 0.6), rgba(227, 218, 199, 0.7));
}
.top {
  display: grid;
  grid-template-columns: 1.4fr repeat(4, minmax(0, 1fr));
  gap: clamp(20px, 2.4vw, 32px);
  padding: 64px 0 48px;
}
.logo {
  width: min(240px, 100%);
  height: auto;
  margin-bottom: 20px;
}
.about p {
  max-width: 100%;
  font-size: 14px;
  color: var(--ink-2);
}
.col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.col-title {
  margin: 4px 0 10px;
  font-family: var(--font-serif-cn);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: normal;
}
.col-title i {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 15px;
  opacity: 0.75;
  margin-left: 4px;
}
.col a {
  font-size: 14px;
  color: var(--ink-2);
  width: fit-content;
}
.col a:hover {
  color: var(--ink);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.bottom {
  display: flex;
  justify-content: space-between;
  padding: 20px 0 28px;
  border-top: 1px dashed var(--rule-strong);
  font-size: 13px;
  color: var(--ink-3);
}
.bottom .signature {
  font-size: 19px;
}
@media (max-width: 960px) {
  .top {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 28px 20px;
  }
  .about {
    grid-column: 1 / -1;
  }
}
@media (max-width: 560px) {
  .top {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 14px;
    padding-block: 32px 24px;
  }
  .logo {
    margin-bottom: 10px;
  }
  .col {
    gap: 0;
  }
  .col-title {
    margin-bottom: 3px;
  }
  .col a {
    display: flex;
    align-items: center;
    min-height: var(--tap-size);
    line-height: 1.4;
  }
  .bottom {
    flex-direction: column;
    gap: 6px;
  }
}
</style>
