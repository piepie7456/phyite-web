<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { subjects, localName } from '@/data/taxonomy';
import { countsBySubject, featured } from '@/data/catalog';
import { useI18n } from '@/stores/i18n';
import ManuscriptBackdrop from '@/components/deco/ManuscriptBackdrop.vue';
import SubjectGlyph from '@/components/deco/SubjectGlyph.vue';
import AnimationCard from '@/components/AnimationCard.vue';
import { vPauseOffscreen } from '@/utils/viewport';

const i18n = useI18n();
const root = ref(null);
const featuredSection = ref(null);
const typesetFeatured = ref(false);
const sName = (s) => localName(s, i18n.isEn);

const picks = featured();
const repos = [
  { name: 'GitHub', href: 'https://github.com/piepie7456/phyite-web', logo: '/logo/Github.svg', a11y: 'a11y.github' },
  { name: 'Gitee', href: 'https://gitee.com/piepie7456/phyite-web', logo: '/logo/Gitee.svg', a11y: 'a11y.gitee' },
];

let observer = null;

onMounted(() => {
  const elements = root.value?.querySelectorAll('.scroll-reveal') ?? [];
  if (!elements.length) return;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            if (entry.target === featuredSection.value) typesetFeatured.value = true;
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px 80px 0px' },
    );
    elements.forEach((el) => observer.observe(el));
  } else {
    elements.forEach((el) => el.classList.add('is-revealed'));
    typesetFeatured.value = true;
  }
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div ref="root" class="home">
    <!-- ── Hero ── -->
    <section v-pause-offscreen class="hero">
      <ManuscriptBackdrop variant="hero" />
      <div class="container hero-inner">
        <p class="kicker fade-up"><span class="kicker-brand">PhyitE</span>{{ ' · ' + i18n.t('home.kicker') }}</p>
        <h1 class="title fade-up" style="--delay: .1s" aria-label="Physics is too Easy.">
          <span class="l1">Physics</span>
          <span class="l2">is <em>too</em> Easy<span class="dot">.</span></span>
        </h1>
        <div class="note fade-up" :class="{ hand: i18n.isEn }" style="--delay: .65s">
          <template v-if="i18n.isEn">{{ i18n.t('home.note') }}</template>
          <template v-else>
            <span class="note-readable">{{ i18n.t('home.note') }}</span>
            <span class="note-arc" aria-hidden="true">
              <span v-for="(character, index) in i18n.t('home.note')" :key="index">{{ character }}</span>
            </span>
          </template>
          <svg viewBox="0 0 120 60" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" class="draw" aria-hidden="true">
            <path d="M6 10 C40 4 80 18 104 46" style="--len: 140; --delay: 1.1s" />
            <path d="M92 44 L105 48 L104 34" style="--len: 40; --delay: 1.8s" />
          </svg>
        </div>
        <RouterLink to="/a/pendulum" class="experiment" :aria-label="i18n.t('home.lede1')">
          <svg viewBox="0 0 360 320" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <g stroke-width="1.4">
              <path d="M119 35H241M130 26l-8 9m22-9-8 9m22-9-8 9m22-9-8 9m22-9-8 9m22-9-8 9m22-9-8 9m22-9-8 9m22-9-8 9"/>
              <path d="M180 35V266M180 35L66 232" stroke-dasharray="4 6" opacity=".6"/>
              <path d="M49 222A228 228 0 0 0 311 222" stroke-dasharray="3 5"/>
              <path d="M180 98A63 63 0 0 0 211.5 89.6M180 257v12" />
              <circle cx="66" cy="232" r="17" stroke-dasharray="4 4" opacity=".65"/>
              <circle cx="180" cy="263" r="17" opacity=".35"/>
            </g>
            <g class="bob">
              <path d="M180 35V263" stroke-width="2.2"/>
              <circle cx="180" cy="263" r="18" fill="var(--physics)" stroke-width="2"/>
              <path d="M166 264q1-12 13-14" stroke="var(--paper)" stroke-width="3"/>
            </g>
            <circle cx="180" cy="35" r="5" fill="var(--math)" stroke="var(--paper)"/>
            <g stroke="none" fill="currentColor" font-size="24" font-style="italic">
              <text x="198" y="118">θ</text><text x="254" y="140">L</text>
            </g>
          </svg>
          <span>{{ i18n.isEn ? 'Try the pendulum' : '试一试单摆' }} ↗</span>
        </RouterLink>
        <p class="lede fade-up" style="--delay: .25s">
          <RouterLink to="/a/pendulum">{{ i18n.t('home.lede1') }}</RouterLink>
          {{ i18n.t('home.lede2') }}
        </p>
        <div class="cta fade-up" style="--delay: .25s">
          <RouterLink to="/explore" class="btn btn-primary">{{ i18n.t('home.ctaExplore') }} <span aria-hidden="true">→</span></RouterLink>
          <a href="#subjects" class="btn btn-ghost">{{ i18n.t('home.ctaSubjects') }}</a>
        </div>

        <!-- 网页下拉探索指示动效 -->
        <a href="#subjects" class="scroll-hint fade-up" style="--delay: .6s" :aria-label="i18n.t('home.scrollHintAria')">
          <span class="scroll-text">{{ i18n.t('home.scrollHint') }}</span>
          <svg class="scroll-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M8 2.5v10m0 0l-4-4m4 4l4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </section>

    <!-- ── Subjects (下拉动画) ── -->
    <section id="subjects" class="container block scroll-reveal">
      <h2 class="section-label"><b>§ 1</b> {{ i18n.t('home.s1') }}</h2>
      <div class="subjects">
        <div
          v-for="(s, i) in subjects"
          :key="s.id"
          class="stagger-item"
          :style="{ '--item-delay': `${i * 0.06}s` }"
        >
          <RouterLink
            :to="{ name: 'explore', query: { subject: s.id } }"
            class="subject"
            :style="{ '--c': s.color, '--tilt': ['-1.2deg', '0.8deg', '-0.6deg', '1deg'][i] }"
          >
            <span class="no">0{{ i + 1 }}</span>
            <SubjectGlyph :subject="s.id" hide-labels class="art" />
            <div class="sname">
              <h3>{{ sName(s) }}</h3>
              <i>{{ i18n.isEn ? s.name : s.en }}</i>
            </div>
            <p class="motto">{{ i18n.isEn ? s.mottoEn : s.motto }}</p>
            <span class="count">{{ countsBySubject[s.id] }} {{ i18n.t('home.countSuffix') }}</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ── Featured (下拉动画) ── -->
    <section ref="featuredSection" class="container block scroll-reveal">
      <h2 class="section-label"><b>§ 2</b> {{ i18n.t('home.s2') }}</h2>
      <div class="featured">
        <div
          v-for="(a, i) in picks"
          :key="a.id"
          class="stagger-item"
          :style="{ '--item-delay': `${i * 0.06}s` }"
        >
          <AnimationCard :item="a" :typeset="typesetFeatured" show-path framed />
        </div>
      </div>
    </section>

    <!-- ── About Us (正文风格，无白色底框，置于名言之前) ── -->
    <section id="about" class="container block about-block scroll-reveal">
      <h2 class="section-label"><b>§ 3</b> {{ i18n.t('home.aboutTitle') }}</h2>
      <div class="about-plain">
        <p class="about-lead">
          {{ i18n.t('home.aboutLead1') }}<br class="hide-sm" />
          {{ i18n.t('home.aboutLead2') }}
        </p>
        <p class="about-sub">
          {{ i18n.t('home.aboutOpenSource') }}
        </p>
        <div class="repo-buttons">
          <a
            v-for="r in repos"
            :key="r.name"
            :href="r.href"
            target="_blank"
            rel="noopener noreferrer"
            class="glass-btn"
            :title="i18n.t(r.a11y)"
            :aria-label="`${i18n.t(r.a11y)} · ${i18n.t('a11y.external')}`"
          >
            <img :src="r.logo" :alt="r.name" class="repo-logo" width="22" height="22" loading="lazy" decoding="async" />
            <span class="repo-name">{{ r.name }}</span>
            <svg class="arrow-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </a>
        </div>
      </div>
    </section>

    <!-- ── Quote (维基百科独立大引号风格，置于关于我们之后) ── -->
    <section v-pause-offscreen class="container quote-section">
      <div class="wiki-quote scroll-reveal">
        <span class="quote-mark mark-open" aria-hidden="true">“</span>
        <blockquote class="quote-content" :class="{ 'is-en': i18n.isEn }">
          <p class="quote-cn" :lang="i18n.isEn ? 'en' : 'zh-CN'">{{ i18n.isEn ? i18n.t('home.quoteEn') : i18n.t('home.quoteCn') }}</p>
          <p class="quote-en" :lang="i18n.isEn ? 'zh-CN' : 'en'">{{ i18n.isEn ? i18n.t('home.quoteCn') : i18n.t('home.quoteEn') }}</p>
          <cite>
            <span>{{ i18n.t('home.quoteAuthor') }}</span>
            <span class="cite-en">{{ i18n.t('home.quoteAuthorEn') }}</span>
          </cite>
        </blockquote>
        <span class="quote-mark mark-close" aria-hidden="true">”</span>
      </div>
      <svg class="newton-cradle scroll-reveal" viewBox="0 0 180 90" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <defs>
          <g id="newton-cradle-bead">
            <circle r="8" fill="color-mix(in srgb, var(--physics) 12%, var(--card))" />
            <path d="M-4 -2 Q-3.5 -4 -1.5 -4.6" stroke="var(--card)" stroke-opacity=".95" />
          </g>
        </defs>
        <path d="M29 15 H151" stroke="var(--gold)" stroke-opacity=".2" stroke-width="5" />
        <path d="M20 90 V24 Q20 15 29 15 H151 Q160 15 160 24 V90" stroke-opacity=".45" stroke-width="2.2" />
        <g stroke="var(--physics)" stroke-opacity=".42">
          <path d="M74 16 V65 M90 16 V65 M106 16 V65" />
          <use href="#newton-cradle-bead" x="74" y="73" />
          <use href="#newton-cradle-bead" x="90" y="73" />
          <use href="#newton-cradle-bead" x="106" y="73" />
          <g class="cradle-ball cradle-ball-left">
            <path d="M58 16 V65" />
            <use href="#newton-cradle-bead" x="58" y="73" />
          </g>
          <g class="cradle-ball cradle-ball-right">
            <path d="M122 16 V65" />
            <use href="#newton-cradle-bead" x="122" y="73" />
          </g>
        </g>
      </svg>
    </section>
  </div>
</template>

<style scoped>
.quote-cn {
  font-family: var(--font-serif-cn);
}
.quote-en {
  font-family: var(--font-display);
}
.hero {
  position: relative;
  min-height: min(88vh, 800px);
  display: flex;
  align-items: center;
  margin-top: calc(-1 * var(--header-height));
  padding: 140px 0 60px;
}
.hero-inner {
  position: relative;
  z-index: 1;
}
.kicker {
  font-size: 13px;
  letter-spacing: 0.32em;
  color: var(--ink-2);
  margin-bottom: 28px;
}
.kicker-brand {
  letter-spacing: 0.08em;
}
.kicker::before {
  content: '';
  display: inline-block;
  width: 36px;
  height: 1px;
  background: var(--gold);
  vertical-align: middle;
  margin-right: 14px;
}
.title {
  font-size: clamp(64px, 10.6vw, 152px);
  font-weight: 600;
  line-height: 0.92;
  letter-spacing: -0.025em;
}
.title span {
  display: block;
}
.title .l2 {
  /* 错落感：整行右移半个字号（约一个字母宽），落在 "h" 下方，避开 "y" 的尾巴 */
  padding-left: 0.5em;
}
.title em {
  color: var(--math);
  font-weight: 500;
}
.title .dot {
  display: inline;
  color: var(--gold);
}
.note {
  position: absolute;
  top: -14px;
  left: 61%;
  font-size: 30px;
  color: var(--math);
  rotate: -8deg;
}
@font-face {
  /* 四字子集取自悠哉字体 v0.868 Regular，许可见 public/fonts/yozai-OFL.txt。 */
  font-family: 'PhyitE Note Hand';
  src: url('../assets/fonts/home-note-yozai-subset.woff2') format('woff2');
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  unicode-range: U+5417, U+7684, U+771F, U+FF1F;
}
.note:not(.hand) {
  font-family: 'PhyitE Note Hand', var(--font-serif-cn);
}
.note-readable {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.note-arc {
  display: inline-flex;
  gap: .02em;
}
.note-arc > span {
  rotate: var(--angle);
  translate: 0 var(--lift, 0);
}
.note-arc > :nth-child(2),
.note-arc > :nth-child(3) {
  margin-inline-start: .05em;
}
.note-arc > :nth-child(1) { --angle: -8deg; }
.note-arc > :nth-child(2) { --angle: -3deg; --lift: -.095em; }
.note-arc > :nth-child(3) { --angle: 3deg; --lift: -.095em; }
.note-arc > :nth-child(4) { --angle: 8deg; }
.note svg {
  width: 110px;
  margin: -4px 0 0 40px;
}
.experiment {
  position: absolute;
  right: 4%;
  top: 14%;
  width: 31%;
  text-align: center;
  color: var(--physics);
  font: 500 14px var(--font-sans);
  letter-spacing: .08em;
}
.experiment svg { font-family: var(--font-display); }
.bob { transform-origin: 180px 35px; transform: rotate(-30deg); }
.experiment:is(:hover, :focus-visible) .bob { animation: swing 2s ease-in-out 2; }
.experiment:is(:hover, :focus-visible) span, .lede a:hover { text-decoration: underline; text-underline-offset: .3em; }
@keyframes swing { 50% { transform: rotate(30deg); } }
.lede a {
  display: block;
  font-weight: 600;
  font-size: 1.24em;
  color: var(--ink);
  margin-bottom: 4px;
}
.lede {
  max-width: min(36em, 59%);
  text-wrap: balance;
  margin: 36px 0 0;
  font-size: clamp(16px, 1.4vw, 18px);
  line-height: 1.95;
  color: var(--ink-2);
}
.cta {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 36px 0 0;
}

/* 下拉探索指示器 */
.scroll-hint {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 44px 0 0;
  font-size: 13px;
  letter-spacing: 0.12em;
  color: var(--ink-3);
  text-decoration: none;
  width: fit-content;
  transition: color 0.25s var(--ease);
}
.scroll-hint:hover {
  color: var(--ink);
}
.scroll-arrow {
  animation: bounceDown 2.2s infinite var(--ease);
}
@keyframes bounceDown {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(6px);
  }
  60% {
    transform: translateY(3px);
  }
}

/* 网页下拉出现动画核心 (Scroll Reveal) */
.scroll-reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.5s var(--ease), transform 0.5s var(--ease);
}
.scroll-reveal.is-revealed {
  opacity: 1;
  transform: translateY(0);
}

/* 错峰进场 */
.stagger-item {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.45s var(--ease), transform 0.45s var(--ease);
  transition-delay: var(--item-delay, 0s);
}
.scroll-reveal.is-revealed .stagger-item {
  opacity: 1;
  transform: translateY(0);
}

.block {
  margin-top: 100px;
}
#subjects {
  scroll-margin-block-start: calc(var(--header-height) + 18px);
}
.block > .section-label {
  margin-bottom: 36px;
}

.subjects {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: clamp(16px, 1.8vw, 24px);
}
.subjects > .stagger-item {
  display: flex;
}
.subject {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  padding: clamp(22px, 2.4vw, 34px) clamp(18px, 2.2vw, 32px) clamp(20px, 2vw, 28px);
  background: var(--card);
  border: 1px solid var(--rule);
  border-top: 3px solid var(--c);
  box-shadow: var(--shadow-card);
  rotate: var(--tilt);
  transition: rotate 0.5s var(--ease), transform 0.5s var(--ease), box-shadow 0.5s var(--ease);
}
.subject::before {
  /* tape */
  content: '';
  position: absolute;
  top: -14px;
  left: 50%;
  width: 84px;
  height: 24px;
  translate: -50% 0;
  rotate: 2deg;
  background: rgba(184, 145, 58, 0.22);
  border: 1px solid rgba(184, 145, 58, 0.25);
}
.no {
  font-family: var(--font-display);
  font-style: italic;
  font-size: 18px;
  color: var(--ink-3);
}
.art {
  width: clamp(96px, 10vw, 140px);
  margin: 8px auto 20px;
  color: var(--c);
  transition: transform 0.6s var(--ease);
}
@media (hover: hover) {
  .subject:hover {
    rotate: 0deg;
    transform: translateY(-6px);
    box-shadow: var(--shadow-lift);
  }
  .subject:hover .art {
    transform: scale(1.06);
  }
}
.sname {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
}
.sname h3 {
  font-family: var(--font-serif-cn);
  font-size: clamp(24px, 2.4vw, 32px);
  font-weight: 700;
  color: var(--c);
}
.sname i {
  font-family: var(--font-display);
  font-size: clamp(15px, 1.5vw, 20px);
  color: var(--ink-3);
}
.motto {
  margin: 10px 0 12px;
  color: var(--ink-2);
  font-size: clamp(14px, 1.1vw, 15px);
}
.count {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px dashed var(--rule-strong);
  font-size: clamp(12px, 1vw, 13px);
  color: var(--c);
  font-weight: 500;
  text-align: right;
  white-space: nowrap;
}

.featured {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: stretch;
  gap: clamp(16px, 1.8vw, 24px);
}
.featured > .stagger-item {
  display: flex;
  min-width: 0;
}

/* ── About Us (正文风格，与网页风格相同，无白底框) ── */
.about-block {
  margin-top: 100px;
}
.about-plain {
  padding: 6px 0 0;
  max-width: 820px;
}
.about-lead {
  font-size: 18px;
  line-height: 1.9;
  color: var(--ink);
  margin-bottom: 12px;
  font-weight: 500;
}
.about-sub {
  font-size: 15px;
  color: var(--ink-2);
  margin-bottom: 22px;
}
.repo-buttons {
  display: flex;
  gap: 18px;
  flex-wrap: wrap;
}
.glass-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 26px;
  border-radius: 999px;
  background: rgba(251, 248, 241, 0.85);
  border: 1.5px solid var(--rule-strong);
  box-shadow: 0 4px 16px -4px rgba(30, 38, 56, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.85);
  color: var(--ink);
  text-decoration: none;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.02em;
  transition: background 0.3s var(--ease), border-color 0.3s var(--ease), transform 0.3s var(--ease), box-shadow 0.3s var(--ease);
}
.glass-btn:hover {
  background: rgba(255, 255, 255, 0.92);
  border-color: var(--ink);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px -6px rgba(30, 38, 56, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.95);
}
.repo-logo {
  width: 22px;
  height: 22px;
  object-fit: contain;
  flex-shrink: 0;
}
.repo-name {
  font-weight: 600;
  font-size: 15px;
}
.arrow-icon {
  color: var(--ink-3);
  margin-left: 2px;
  transition: transform 0.2s;
}
.glass-btn:hover .arrow-icon {
  transform: translate(2px, -2px);
  color: var(--ink);
}

/* ── Quote (维基百科独立大引号风格) ── */
.quote-section {
  margin-top: 120px;
  margin-bottom: 0;
}
.wiki-quote {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(16px, 3.5vw, 44px);
  max-width: 980px;
  margin: 0 auto;
  padding: 0;
}
.quote-mark {
  font-family: var(--font-display);
  font-size: clamp(60px, 8vw, 100px);
  font-weight: 700;
  line-height: 0.7;
  color: var(--gold);
  opacity: 0.55;
  user-select: none;
  flex-shrink: 0;
}
.quote-mark.mark-open {
  align-self: flex-start;
}
.quote-mark.mark-close {
  align-self: flex-end;
}
.quote-content {
  margin: 0;
  padding: 0;
  text-align: center;
  flex: 1;
  min-width: 0;
}
.quote-cn {
  font-size: clamp(20px, 2.5vw, 29px);
  color: var(--ink);
  line-height: 1.55;
  margin: 0;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.quote-en {
  font-style: italic;
  font-size: clamp(20px, 2.6vw, 27px);
  color: var(--ink-2);
  line-height: 1.4;
  letter-spacing: 0.01em;
  margin: 14px auto 0;
  max-width: 92%;
}
/* 英文界面下，第二行是中文原文，保持从属层级 */
.quote-content.is-en .quote-en {
  font-size: clamp(18px, 2.1vw, 23px);
  max-width: 88%;
}
.quote-content > p[lang="en"] {
  font-family: var(--font-display);
  font-style: italic;
  font-weight: 500;
}
.quote-content.is-en > p[lang="en"] {
  font-weight: 600;
}
.quote-content cite {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 16px 0 0;
  font-style: normal;
  font-size: 15px;
  letter-spacing: 0.08em;
  color: var(--ink-2);
}
.quote-content .cite-en {
  font-family: var(--font-display);
  color: var(--ink-3);
}
.newton-cradle {
  --swing-period: 2.4s;
  width: clamp(90px, 12vw, 117px);
  margin: clamp(20px, 3.6vw, 36px) 0 0 auto;
  color: var(--ink-2);
  transform: none;
}
.cradle-ball-left {
  --swing-angle: 28deg;
  transform-origin: 58px 16px;
}
.cradle-ball-right {
  --swing-angle: -28deg;
  transform-origin: 122px 16px;
}
.newton-cradle.is-revealed .cradle-ball {
  animation: cradle-swing var(--swing-period) linear infinite;
}
.newton-cradle.is-revealed .cradle-ball-right {
  animation-delay: calc(var(--swing-period) * -0.5);
}
.offscreen .scroll-arrow,
.offscreen .newton-cradle .cradle-ball {
  animation-play-state: paused;
}
/* 摆球在碰撞处速度最快，在摆到最高点时减速至零。 */
@keyframes cradle-swing {
  0% {
    transform: rotate(0);
    animation-timing-function: cubic-bezier(.61, 1, .88, 1);
  }
  25% {
    transform: rotate(var(--swing-angle));
    animation-timing-function: cubic-bezier(.12, 0, .39, 0);
  }
  50%, 100% {
    transform: rotate(0);
  }
}

@media (max-width: 960px) {
  .subjects,
  .featured {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .lede { max-width: 36em; }
  .experiment, .note {
    display: none;
  }
}
@media (max-width: 620px) {
  .hero {
    min-height: 0;
    margin-top: 0;
    padding-block: 38px 42px;
  }
  .kicker {
    margin-bottom: 17px;
    font-size: 12px;
    letter-spacing: 0.16em;
  }
  .kicker::before {
    width: 22px;
    margin-inline-end: 8px;
  }
  .title {
    font-size: clamp(44px, 18vw, 90px);
    line-height: 0.96;
  }
  .lede {
    margin-top: 24px;
    font-size: 15px;
    text-wrap: pretty;
    line-height: 1.75;
  }
  .lede a { font-size: clamp(16px, 4.6vw, 20px); }
  .lede a::after { content: ' ↗'; color: var(--physics); }
  .cta {
    gap: 10px;
    margin-top: 20px;
  }
  .cta .btn {
    min-height: var(--tap-size);
    height: auto;
    padding: 8px 14px;
    text-align: center;
    font-size: 14px;
  }
  .scroll-hint {
    display: none;
  }
  .fade-up,
  .scroll-reveal,
  .stagger-item {
    opacity: 1;
    transform: none;
    animation: none;
    transition: none;
  }
  .block,
  .quote-section {
    margin-top: 50px;
  }
  #subjects {
    margin-top: 12px;
  }
  .block > .section-label {
    margin-bottom: 24px;
  }
  .subjects {
    gap: 22px 12px;
  }
  .subject {
    rotate: none;
    padding: 12px 11px;
  }
  .subject::before {
    top: -9px;
    width: 50px;
    height: 15px;
  }
  .no {
    display: none;
  }
  .art {
    width: clamp(53px, 16vw, 86px);
    margin: 4px auto 9px;
  }
  .sname h3 {
    font-size: clamp(17px, 4.6vw, 24px);
  }
  .motto {
    margin: 6px 0 8px;
  }
  .count {
    padding-top: 7px;
  }
  .featured {
    gap: 22px 12px;
  }
  .wiki-quote {
    gap: 12px;
  }
  .quote-mark {
    font-size: 48px;
  }
  .quote-content cite {
    flex-wrap: wrap;
  }
}
@media (max-width: 560px) {
  .featured {
    grid-template-columns: minmax(0, 1fr);
  }
  .hide-sm {
    display: none;
  }
}

@media (max-width: 1000px) and (max-height: 550px) and (orientation: landscape) {
  .hero {
    min-height: 0;
    margin-top: 0;
    padding-block: 26px;
  }
  .title {
    font-size: clamp(43px, 8vw, 70px);
  }
  .kicker {
    margin-bottom: 14px;
  }
  .lede,
  .cta {
    margin-top: 16px;
  }
  .scroll-hint {
    display: none;
  }
  #subjects {
    margin-top: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .experiment .bob, .newton-cradle.is-revealed .cradle-ball {
    animation: none !important;
  }
  .scroll-reveal,
  .stagger-item,
  .scroll-arrow {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
    animation: none !important;
  }
}
</style>
