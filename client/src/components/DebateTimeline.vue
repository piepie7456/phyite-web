<script setup>
import { computed, ref } from 'vue';
import EvidenceIllustration from './EvidenceIllustration.vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const index = ref(0);
const steps = computed(() => [
  [
    '1572 / 1577',
    tr('新星与彗星', 'Nova and comet'),
    tr('月球之外出现了新星和彗星。', 'A new star and a comet appeared beyond the Moon.'),
    tr('天界也会改变。', 'Even the heavens change.'),
  ],
  [
    '1609 / 1619',
    tr('开普勒三定律', 'Kepler’s laws'),
    tr('火星的位置与圆轨道计算相差 8 角分。', 'A circular model missed Mars by eight arcminutes.'),
    tr('开普勒用椭圆取代了圆。', 'Kepler replaced circles with ellipses.'),
  ],
  [
    '1610',
    tr('木星与金星', 'Jupiter and Venus'),
    tr('木星有卫星，金星有凸相。', 'Jupiter has moons. Venus shows gibbous phases.'),
    tr('哥白尼和第谷的模型都能解释。', 'Both Copernicus and Tycho fit these observations.'),
  ],
  [
    '1687',
    tr('万有引力', 'Universal gravitation'),
    tr('月球一边向前飞，一边向地球下落。', 'The Moon moves forward while falling toward Earth.'),
    tr('让苹果落地的引力也让月球留在轨道上。', 'Gravity brings apples down and keeps the Moon in orbit.'),
  ],
  [
    '1728 / 1838',
    tr('光行差与视差', 'Aberration and parallax'),
    tr('相隔半年，近星在远方星空中的位置略有变化。', 'Six months apart, a nearby star shifts against distant stars.'),
    tr('周年视差为地球公转提供了证据。', 'Annual parallax reveals Earth’s orbital motion.'),
  ],
  [
    '1851',
    tr('傅科摆', 'Foucault’s pendulum'),
    tr('长摆的摆动平面相对地面缓慢转动。', 'The swing plane slowly turns relative to the ground.'),
    tr('在室内也能观察到地球自转。', 'Earth’s spin becomes visible indoors.'),
  ],
]);
const active = computed(() => steps.value[index.value]);
</script>
<template>
  <div class="investigation">
    <div class="dates" role="group" :aria-label="tr('选择证据', 'Choose evidence')">
      <button v-for="([date, name], i) in steps" :key="date" :aria-pressed="i === index" @click="index = i">
        <b>{{ date }}</b>
        <span>{{ name }}</span>
      </button>
    </div>
    <div class="result" aria-live="polite">
      <EvidenceIllustration :step="index" :description="active[2]" />
      <b>{{ active[0] }}</b>
      <h3>{{ active[1] }}</h3>
      <p>{{ active[2] }}</p>
      <details v-if="index === 1">
        <summary>{{ tr('查看三条定律', 'Show the three laws') }}</summary>
        <ol>
          <li>{{ tr('行星沿椭圆运行，太阳位于一个焦点。', 'Planets follow ellipses with the Sun at one focus.') }}</li>
          <li>
            {{
              tr('行星与太阳的连线在相等时间内扫过相等面积。', 'The Sun–planet line sweeps equal areas in equal times.')
            }}
          </li>
          <li>
            {{
              tr(
                '绕太阳公转的周期平方与轨道半长轴的立方成正比。',
                'The square of the period is proportional to the cube of the semimajor axis.',
              )
            }}
          </li>
        </ol>
      </details>
      <details v-if="index === 4">
        <summary>{{ tr('两次发现有何不同？', 'How do these discoveries differ?') }}</summary>
        <p>{{ tr('1728 年，布拉德利发表了光行差的解释，关键在于地球速度方向的变化。1838 年，贝塞尔测得恒星周年视差，关键在于观测位置的变化。图中放大了视差。',
          'Bradley explained aberration in 1728 through changes in Earth’s velocity. Bessel measured parallax in 1838, caused by a change in viewpoint. The diagram exaggerates parallax.') }}</p>
      </details>
      <p class="finding">{{ active[3] }}</p>
      <div class="pager">
        <button :disabled="!index" @click="index--">← {{ tr('上一条', 'Previous') }}</button>
        <button :disabled="index === steps.length - 1" @click="index++">{{ tr('下一条', 'Next') }} →</button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.investigation {
  margin: 36px 0;
  display: grid;
  grid-template-columns: 34% 1fr;
  gap: clamp(20px, 5vw, 70px);
  align-items: start;
}
button {
  padding: 10px 0;
  min-height: 44px;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
  text-align: left;
}
button:disabled {
  opacity: 0.38;
  cursor: default;
}
button:hover:not(:disabled) {
  color: var(--brass);
}
.dates button {
  display: grid;
  gap: 10px;
  grid-template-columns: minmax(90px, 35%) 1fr;
  width: 100%;
  align-items: center;
  color: #c0cfde;
  border-top: 1px solid var(--rule);
  font-size: 14px;
}
.dates button[aria-pressed='true'] {
  color: var(--brass);
  border-color: currentColor;
  background: linear-gradient(to left, #e9c99212, transparent);
}
.dates b {
  font-variant-numeric: tabular-nums;
}
.result {
  line-height: 1.85;
  color: #d0dbe7;
  font-size: 17px;
}
.result > b {
  color: var(--brass);
  font: italic 600 24px var(--font-display);
}
h3 {
  color: #fff;
  font-size: clamp(24px, 2.4vw, 34px);
  margin: 4px 0 10px;
  line-height: 1.3;
}
summary { cursor: pointer; color: var(--muted); padding: 6px 0; }
ol {
  padding-left: 1.6em;
}
.finding {
  border-left: 2px solid var(--brass);
  padding-left: 16px;
  color: var(--brass);
  margin: 12px 0;
}
.pager {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}
@media (max-width: 800px) {
  .investigation {
    grid-template-columns: 1fr;
  }
  .dates {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0 10px;
  }
  .dates button {
    display: block;
    font-size: 12px;
  }
  .dates span {
    display: block;
    font-size: 11px;
    margin-top: 3px;
  }
  .result {
    font-size: 16px;
  }
}
</style>
