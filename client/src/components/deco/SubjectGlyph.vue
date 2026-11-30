<script setup>
/**
 * 学科小插图：数学=函数曲线与坐标、物理=单摆、生物=DNA 双螺旋与细胞、化学=凯库勒式苯环。
 * 作为卡片/徽章中的装饰，颜色继承 currentColor。
 */
defineProps({
  subject: { type: String, required: true },
  hideLabels: Boolean,
});
</script>

<template>
  <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="subject === 'math'">
      <path d="M14 96 H108 M100 91 l8 5 -8 5" stroke-width="1.4" style="--len: 120" />
      <path d="M24 106 V14 M19 22 l5 -8 5 8" stroke-width="1.4" style="--len: 120; --delay: .15s" />
      <path d="M24 60 C34 28 44 28 54 60 S74 92 84 60 S100 34 106 44" stroke-width="2.4" style="--len: 200; --delay: .3s" />
      <circle cx="54" cy="60" r="3.2" fill="currentColor" stroke="none" />
      <path d="M54 60 V96" stroke-width="1" stroke-dasharray="2 3" />
      <text v-if="!hideLabels" x="84" y="30" font-family="KaTeX_Math, 'Cormorant Garamond', 'Times New Roman', serif" font-style="italic" font-size="17" fill="currentColor" stroke="none">f(x)</text>
    </template>
    <template v-else-if="subject === 'physics'">
      <path d="M22 16 H98" stroke-width="2" style="--len: 80" />
      <path d="M28 16 l-6 -6 M40 16 l-6 -6 M52 16 l-6 -6 M64 16 l-6 -6 M76 16 l-6 -6 M88 16 l-6 -6 M100 16 l-6 -6" stroke-width="1" />
      <path d="M60 16 V88" stroke-width="1" stroke-dasharray="2 3" />
      <path d="M60 16 L86 82" stroke-width="1.6" style="--len: 80; --delay: .2s" />
      <path d="M36 84 A72 72 0 0 0 84 84" stroke-width="1" stroke-dasharray="3 4" />
      <circle cx="86" cy="82" r="9" fill="currentColor" stroke="none" />
      <g v-if="!hideLabels" class="math-glyph">
        <path d="M60 46 A30 30 0 0 0 71 44" stroke-width="1.2" />
        <!-- 摆角 θ 使用矢量轮廓，避免字体回退造成偏差。 -->
        <path d="M 67.5 54 c -2.2 0 -3.6 2.4 -3.6 5.8 c 0 3.4 1.4 5.8 3.6 5.8 c 2.2 0 3.6 -2.4 3.6 -5.8 c 0 -3.4 -1.4 -5.8 -3.6 -5.8 z M 64.2 59.8 h 6.6" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round" />
        <!-- 周期公式 T = 2π√(L/g) -->
        <text x="17" y="108" font-family="KaTeX_Math, 'Cormorant Garamond', 'Times New Roman', serif" font-style="italic" font-size="13.5" fill="currentColor" stroke="none">T</text>
        <text x="28" y="108" font-family="KaTeX_Main, 'Cormorant Garamond', 'Times New Roman', serif" font-style="normal" font-size="13.5" fill="currentColor" stroke="none">=</text>
        <text x="39" y="108" font-family="KaTeX_Main, 'Cormorant Garamond', 'Times New Roman', serif" font-style="normal" font-size="13.5" fill="currentColor" stroke="none">2</text>
        <text x="47" y="108" font-family="KaTeX_Math, 'Cormorant Garamond', 'Times New Roman', serif" font-style="italic" font-size="13.5" fill="currentColor" stroke="none">π</text>
        <!-- 标准根号：下勾折角 + 上升沿 + 顶部水平覆盖横线 -->
        <path d="M 60 102.5 l 2.2 3.2 l 3.8 -15.5 h 33" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" />
        <!-- 被开方数 L/g -->
        <text x="69" y="108" font-family="KaTeX_Math, 'Cormorant Garamond', 'Times New Roman', serif" font-style="italic" font-size="13" fill="currentColor" stroke="none">L</text>
        <text x="79" y="108" font-family="KaTeX_Main, 'Cormorant Garamond', 'Times New Roman', serif" font-style="normal" font-size="12" fill="currentColor" stroke="none">/</text>
        <text x="85" y="108" font-family="KaTeX_Math, 'Cormorant Garamond', 'Times New Roman', serif" font-style="italic" font-size="13" fill="currentColor" stroke="none">g</text>
      </g>
    </template>
    <template v-else-if="subject === 'biology'">
      <path d="M36 8 C36 30 84 38 84 60 C84 82 36 90 36 112" stroke-width="2.4" style="--len: 200" />
      <path d="M84 8 C84 30 36 38 36 60 C36 82 84 90 84 112" stroke-width="2.4" style="--len: 200; --delay: .2s" />
      <path d="M42 18 H78 M36 60 H84 M42 102 H78 M47 47 H73 M47 73 H73" stroke-width="1.3" style="--len: 200; --delay: .4s" />
      <circle cx="36" cy="8" r="3" fill="currentColor" stroke="none" />
      <circle cx="84" cy="112" r="3" fill="currentColor" stroke="none" />
    </template>
    <template v-else>
      <!-- 凯库勒式苯环：六元碳环 + 三条交替双键 -->
      <polygon points="60,18 96,39 96,81 60,102 24,81 24,39" stroke-width="2.2" style="--len: 260" />
      <path d="M60.6 28.8 L86.4 43.8" stroke-width="1.8" style="--len: 30; --delay: .3s" />
      <path d="M86.4 76.2 L60.6 91.2" stroke-width="1.8" style="--len: 30; --delay: .36s" />
      <path d="M33 75 L33 45" stroke-width="1.8" style="--len: 30; --delay: .42s" />
      <path d="M60 18 V4 M96 39 l12 -7 M96 81 l12 7 M60 102 v14 M24 81 l-12 7 M24 39 l-12 -7" stroke-width="1.2" />
      <circle cx="60" cy="4" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="108" cy="88" r="2.5" fill="currentColor" stroke="none" />
      <circle cx="12" cy="32" r="2.5" fill="currentColor" stroke="none" />
    </template>
  </svg>
</template>
