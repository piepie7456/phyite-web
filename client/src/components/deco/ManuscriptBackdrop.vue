<script setup>
/**
 * 页面背景的「手稿」装饰层：学科图示、公式和文具，按视差分组。
 * 低透明度、描线入场、按视差分组的 3 个合成层随鼠标轻微移动，离屏或隐藏时暂停旋转。
 */
import { computed, ref, onMounted, onBeforeUnmount } from 'vue';
import SubjectGlyph from './SubjectGlyph.vue';

const props = defineProps({ variant: { type: String, default: 'hero' } });
const isPage = computed(() => props.variant === 'page');

const root = ref(null);
const l1El = ref(null);
const l2El = ref(null);
const l3El = ref(null);
const inView = ref(true);
const tabVisible = ref(typeof document === 'undefined' ? true : !document.hidden);
const paused = computed(() => !inView.value || !tabVisible.value);

let raf = 0;
let mx = 0;
let my = 0;
let observer = null;
const parallax = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference) and (min-width: 621px)');

function applyParallax() {
  raf = 0;
  if (l1El.value) l1El.value.style.transform = `translate3d(${(mx * -26).toFixed(1)}px, ${(my * -20).toFixed(1)}px, 0)`;
  if (l2El.value) l2El.value.style.transform = `translate3d(${(mx * 16).toFixed(1)}px, ${(my * 12).toFixed(1)}px, 0)`;
  if (l3El.value) l3El.value.style.transform = `translate3d(${(mx * -10).toFixed(1)}px, ${(my * 14).toFixed(1)}px, 0)`;
}

function onMove(e) {
  if (paused.value) return;
  mx = e.clientX / window.innerWidth - 0.5;
  my = e.clientY / window.innerHeight - 0.5;
  if (!raf) raf = requestAnimationFrame(applyParallax);
}

function onVisibility() {
  tabVisible.value = !document.hidden;
}

function syncPointer() {
  if (parallax.matches) {
    window.addEventListener('pointermove', onMove, { passive: true });
  } else {
    window.removeEventListener('pointermove', onMove);
    cancelAnimationFrame(raf);
    raf = 0;
    for (const layer of [l1El, l2El, l3El]) layer.value.style.transform = '';
  }
}

onMounted(() => {
  syncPointer();
  parallax.addEventListener('change', syncPointer);
  document.addEventListener('visibilitychange', onVisibility);
  if ('IntersectionObserver' in window && root.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        inView.value = entry.isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(root.value);
  }
});

onBeforeUnmount(() => {
  parallax.removeEventListener('change', syncPointer);
  window.removeEventListener('pointermove', onMove);
  document.removeEventListener('visibilitychange', onVisibility);
  observer?.disconnect();
  if (raf) cancelAnimationFrame(raf);
});
</script>

<template>
  <div ref="root" class="deco" :class="[`v-${props.variant}`, { paused }]" aria-hidden="true">
    <div ref="l1El" class="parallax">
      <!-- orbit system, top right -->
      <svg class="layer orbit draw" viewBox="0 0 400 400" fill="none" stroke="currentColor">
        <ellipse cx="200" cy="200" rx="180" ry="62" transform="rotate(-24 200 200)" stroke-width="1" style="--len: 820" />
        <ellipse cx="200" cy="200" rx="180" ry="62" transform="rotate(36 200 200)" stroke-width="1" style="--len: 820; --delay: .3s" />
        <ellipse cx="200" cy="200" rx="180" ry="62" transform="rotate(96 200 200)" stroke-width="1" style="--len: 820; --delay: .6s" />
        <circle cx="200" cy="200" r="10" stroke-width="1.2" style="--len: 70" />
        <circle cx="200" cy="200" r="3" fill="currentColor" />
        <circle class="spin" cx="360" cy="128" r="5" fill="var(--gold)" stroke="none" />
      </svg>

      <div v-if="!isPage" class="layer f f3">
        <math>
          <mi>i</mi><mi>ℏ</mi>
          <mfrac><mrow><mo>∂</mo><mi>ψ</mi></mrow><mrow><mo>∂</mo><mi>t</mi></mrow></mfrac>
          <mo>=</mo><mover accent="true"><mi>H</mi><mo>^</mo></mover><mi>ψ</mi>
        </math>
      </div>
      <div v-if="!isPage" class="layer f f6">
        <math><mi>E</mi><mo>=</mo><mi>m</mi><msup><mi>c</mi><mn>2</mn></msup></math>
      </div>

      <SubjectGlyph v-if="!isPage" subject="biology" class="layer dna draw" />
      <svg v-else class="layer dna draw" viewBox="0 0 80 220" fill="none" stroke="currentColor">
        <path d="M14 6 C74 40 6 74 66 110 C6 146 74 180 14 214" stroke-width="1.4" style="--len: 420" />
        <path d="M66 6 C6 40 74 74 14 110 C74 146 6 180 66 214" stroke-width="1.4" style="--len: 420; --delay: .3s" />
        <path d="M26 20 H54 M38 40 H42 M26 58 H54 M20 78 H60 M26 96 H54 M26 124 H54 M20 142 H60 M26 160 H54 M38 180 H42 M26 198 H54" stroke-width=".8" stroke-dasharray="2 3" style="--len: 300; --delay: .6s" />
      </svg>
    </div>

    <div ref="l2El" class="parallax">
      <!-- sine wave + axis, bottom left -->
      <svg v-if="!isPage" class="layer wave draw" viewBox="0 0 520 160" fill="none" stroke="currentColor">
        <path d="M0 80 H520" stroke-width=".8" stroke-dasharray="3 5" style="--len: 520" />
        <path d="M0 80 C40 10 90 10 130 80 S220 150 260 80 S350 10 390 80 S480 150 520 80" stroke-width="1.4" style="--len: 700; --delay: .2s" />
        <path d="M0 80 C60 40 110 40 173 80 S283 120 346 80 S456 40 520 80" stroke-width="1" stroke="var(--math)" style="--len: 600; --delay: .5s" />
      </svg>

      <div v-if="!isPage" class="layer f f1">
        <math>
          <mo>∇</mo><mo>⋅</mo><mi mathvariant="bold">E</mi><mo>=</mo>
          <mfrac><mi>ρ</mi><msub><mi>ε</mi><mn>0</mn></msub></mfrac>
        </math>
      </div>
      <div class="layer f f4">
        <math><mi>P</mi><mi>V</mi><mo>=</mo><mi>n</mi><mi>R</mi><mi>T</mi></math>
      </div>
      <div v-if="!isPage" class="layer f f7">
        <math>
          <mi>v</mi><mo>=</mo>
          <mfrac>
            <mrow><msub><mi>V</mi><mi>max</mi></msub><mo>[</mo><mi>S</mi><mo>]</mo></mrow>
            <mrow><msub><mi>K</mi><mi>m</mi></msub><mo>+</mo><mo>[</mo><mi>S</mi><mo>]</mo></mrow>
          </mfrac>
        </math>
      </div>
    </div>

    <div ref="l3El" class="parallax">
      <!-- protractor, left -->
      <svg class="layer protractor draw" viewBox="0 0 240 130" fill="none" stroke="currentColor">
        <path d="M10 120 A110 110 0 0 1 230 120 Z" stroke-width="1.2" style="--len: 600" />
        <path d="M40 120 A80 80 0 0 1 200 120" stroke-width=".8" style="--len: 260" />
        <path
          d="M120 120 L120 10 M120 120 L42 42 M120 120 L198 42 M120 120 L25 65 M120 120 L215 65 M120 120 L14 92 M120 120 L226 92 M120 120 L65 25 M120 120 L175 25"
          stroke-width=".6"
          stroke-dasharray="2 4"
          style="--len: 600"
        />
        <circle cx="120" cy="120" r="3" fill="currentColor" />
      </svg>

      <div class="layer f f2">
        <math><msup><mi>e</mi><mrow><mi>i</mi><mi>π</mi></mrow></msup><mo>+</mo><mn>1</mn><mo>=</mo><mn>0</mn></math>
      </div>
      <div class="layer f f5">
        <math>
          <msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup>
          <mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=".15em" /><mi mathvariant="normal">d</mi><mi>x</mi>
        </math>
      </div>

      <!-- benzene (Kekulé), bottom right -->
      <svg v-if="!isPage" class="layer benzene draw" viewBox="0 0 120 120" fill="none" stroke="currentColor">
        <polygon points="60,14 100,37 100,83 60,106 20,83 20,37" stroke-width="1.2" style="--len: 300" />
        <path d="M61.1 26.2 L88.9 42.2" stroke-width="1" style="--len: 33; --delay: .35s" />
        <path d="M88.9 77.9 L61.1 93.9" stroke-width="1" style="--len: 33; --delay: .42s" />
        <path d="M30 76 L30 44" stroke-width="1" style="--len: 33; --delay: .49s" />
      </svg>
      <svg v-if="!isPage" class="layer pencil draw" viewBox="0 0 112 44" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 12 H85 L104 22 L85 32 H16 Q10 32 10 26 V18 Q10 12 16 12 Z" fill="var(--gold)" fill-opacity=".2" style="--len: 230" />
        <path d="M28 12 V32 M34 12 V32 M39 22 H85 M85 12 V32" style="--len: 115; --delay: .3s" />
        <path d="M97 18.3 L104 22 L97 25.7 Z" fill="currentColor" stroke="none" />
      </svg>
      <svg v-if="!isPage" class="layer eraser draw" viewBox="0 0 78 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M15 8 H63 Q68 8 68 13 V27 Q68 32 63 32 H15 Q10 32 10 27 V13 Q10 8 15 8 Z" style="--len: 170" />
        <path d="M33 8 H63 Q68 8 68 13 V27 Q68 32 63 32 H33 Z" fill="currentColor" fill-opacity=".16" stroke="none" />
        <path d="M33 8 V32 M38 12 V28" style="--len: 45; --delay: .25s" />
      </svg>
      <svg v-if="!isPage" class="layer set-square draw" viewBox="0 0 100 92" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13 10 V77 H87 Z M28 41 V64 H54 Z" fill="currentColor" fill-rule="evenodd" fill-opacity=".12" style="--len: 320" />
        <path d="M22 77 V71 M30 77 V73 M38 77 V71 M46 77 V73 M54 77 V71 M62 77 V73 M70 77 V71 M13 34 H19 M13 44 H17 M13 54 H19 M13 64 H17" style="--len: 65; --delay: .3s" />
      </svg>
    </div>
  </div>
</template>

<style scoped>
.deco {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  contain: layout style paint;
  color: var(--ink);
  z-index: 0;
}
.parallax {
  position: absolute;
  inset: 0;
  transition: transform 0.5s var(--ease);
}
.layer {
  position: absolute;
}
.orbit {
  width: 460px;
  right: -90px;
  top: -40px;
  opacity: 0.22;
}
.spin {
  transform-origin: 200px 200px;
  will-change: transform;
  animation: orbit 14s linear infinite;
}
.deco.paused .spin {
  animation-play-state: paused;
}
@keyframes orbit {
  to {
    transform: rotate(360deg);
  }
}
.wave {
  width: 560px;
  left: -60px;
  bottom: 30px;
  opacity: 0.2;
}
.protractor {
  width: 220px;
  left: 4%;
  top: 90px;
  opacity: 0.16;
}
.benzene {
  width: 110px;
  right: 8%;
  bottom: 60px;
  opacity: 0.22;
  color: var(--chemistry);
}
.dna {
  opacity: 0.26;
  color: var(--biology);
}
.v-hero .dna {
  width: clamp(92px, 10vw, 118px);
  left: max(65%, 640px);
  top: max(436px, 55%);
  rotate: -10deg;
}
.pencil {
  width: clamp(76px, 9vw, 110px);
  left: 51%;
  bottom: clamp(12px, 3vh, 28px);
  rotate: -18deg;
  opacity: 0.3;
  color: var(--ink-2);
}
.eraser {
  width: clamp(60px, 7vw, 84px);
  left: 63%;
  bottom: min(22%, 138px);
  rotate: 16deg;
  opacity: 0.27;
  color: var(--math);
}
.set-square {
  width: clamp(76px, 9vw, 108px);
  left: 51%;
  top: 27%;
  rotate: -13deg;
  opacity: 0.24;
  color: var(--physics);
}
.f {
  white-space: nowrap;
  color: var(--ink);
  opacity: 0.2;
  animation: fade 1.6s var(--ease) both;
}
.f math {
  font-family: math;
}
.f1 { top: 74%; left: 38%; font-size: 26px; rotate: -4deg; animation-delay: .6s; }
.f2 { top: 14%; left: 30%; font-size: 30px; rotate: 3deg; opacity: .16; animation-delay: .9s; }
.f3 { top: 62%; right: 5%; font-size: 24px; rotate: -6deg; animation-delay: 1.2s; }
.f4 { top: 36%; left: 1.5%; font-size: 22px; rotate: 5deg; color: var(--chemistry); animation-delay: 1.4s; }
.f5 { top: 8%; right: 34%; font-size: 24px; rotate: -2deg; color: var(--math); animation-delay: 1.6s; }
.f6 { bottom: 6%; right: 28%; font-size: 22px; rotate: 4deg; color: var(--physics); animation-delay: 1.8s; }
.f7 { top: 48%; right: 14%; font-size: 22px; rotate: -3deg; color: var(--biology); animation-delay: 2s; }
@keyframes fade {
  from { opacity: 0; }
}

@media (min-width: 961px) {
  .v-hero :is(.orbit, .dna, .set-square, .f1, .f3, .f5, .f7, .eraser, .f4) { display: none; }
  .v-hero .protractor { top: 3%; left: 44%; opacity: .12; }
  .v-hero .wave { bottom: 0; left: 10%; opacity: .11; }
  .v-hero .f2 { left: 24%; top: 8%; }
}

/* compact variant for inner pages */
.v-page .orbit { width: 320px; top: -80px; right: -60px; }
.v-page .dna { top: 14px; right: 6%; width: 44px; }
.v-page .protractor { top: 20px; left: auto; right: 30%; width: 160px; }

@media (max-width: 960px) {
  .v-hero .dna {
    width: 62px;
    top: auto;
    left: auto;
    right: 3%;
    bottom: 8px;
  }
  .pencil {
    width: 72px;
    left: 42%;
    bottom: 12px;
  }
  .eraser {
    width: 49px;
    left: 65%;
    bottom: 12px;
  }
  .set-square {
    width: 46px;
    left: 9%;
    top: auto;
    bottom: 6px;
  }
}

@media (max-width: 860px) {
  .protractor, .f1, .f3, .f4, .f6, .f7 { display: none; }
  .orbit { width: 300px; right: -100px; }
}
@media (max-width: 620px) {
  .f, .benzene, .wave, .set-square, .eraser { display: none; }
  .orbit { width: 230px; top: -28px; right: -92px; opacity: .17; }
  .v-page .orbit { width: 214px; right: -78px; opacity: .12; }
  .v-page .dna { display: none; }
  .pencil { left: 48%; bottom: 8px; }
}
</style>
