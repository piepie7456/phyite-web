<script setup>
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const chapters = [
  ['space-how-it-works', 'courseSolar', '地球在动，为什么我们感觉不到？', 'Why can’t we feel Earth moving?'],
  ['space-aviation', 'courseAir', '从气球到飞机，升力从哪里来？', 'What keeps balloons and aeroplanes aloft?'],
  ['space-spaceflight', 'courseOrbit', '卫星一直在下落，为什么不会落地？', 'Why do falling satellites miss Earth?'],
];
</script>

<template>
  <nav id="space-course" aria-labelledby="course-title">
    <div class="container">
      <h2 id="course-title">{{ i18n.t('cosmos.courseTitle') }}</h2>
      <ol>
        <li v-for="([route, key, zh, en], n) in chapters" :key="route">
          <RouterLink :to="{ name: route }">
            <span>{{ i18n.isEn ? 'Part ' + (n+1) : '第' + '一二三'[n] + '篇' }}</span>
            <strong>{{ i18n.t('cosmos.' + key) }} <b aria-hidden="true">→</b></strong>
            <p>{{ i18n.isEn ? en : zh }}</p>
          </RouterLink>
        </li>
      </ol>
    </div>
  </nav>
</template>

<style scoped>
nav {
  scroll-margin-top: var(--header-height);
  padding-block: clamp(40px, 5vw, 76px);
  border-block: 1px solid var(--space-line);
  background: linear-gradient(120deg, #0b1520, var(--space-bg));
}
h2 { font: 750 clamp(27px, 3.2vw, 46px)/1.3 var(--font-sans); }
ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4%; list-style: none; padding: 0; margin: 30px 0 0; }
a { display: block; padding-top: 16px; border-top: 1px solid var(--space-line-strong); }
span { color: #ff684f; letter-spacing: .12em; font-size: 14px; }
strong { display: flex; justify-content: space-between; gap: 12px; margin-block: 8px; font-size: clamp(20px, 1.9vw, 28px); }
b { font-weight: 400; }
a:hover, a:focus-visible { color: var(--physics); border-color: currentColor; }
p { color: var(--space-muted); line-height: 1.65; }
@media (max-width: 760px) {
  ol { grid-template-columns: 1fr; gap: 20px; }
  a { display: grid; grid-template-columns: auto 1fr; gap: 4px 18px; align-items: baseline; }
  strong { margin: 0; }
  p { grid-column: 2; font-size: 14px; }
}
</style>
