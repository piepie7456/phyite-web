<script setup>
import { computed, ref } from 'vue';
import SolarHistoryDiagram from './SolarHistoryDiagram.vue';
import { useI18n } from '@/stores/i18n';

defineProps({ book: String, gravity: Boolean });
defineEmits(['enlarge']);
const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const selected = ref(0);
const laws = computed(() => [
  {
    scene: 'ellipses', date: '1609',
    title: tr('椭圆', 'Ellipses'),
    text: tr('行星沿椭圆运行，太阳位于一个焦点上。', 'A planet orbits in an ellipse with the Sun at one focus.'),
    prompt: tr('把偏心率从 0 慢慢调大。太阳还在轨道中心吗？', 'Increase eccentricity from zero. Does the Sun stay at the center?'),
  },
  {
    scene: 'areas', date: '1609',
    title: tr('面积', 'Areas'),
    text: tr('相同时间内，太阳与行星的连线扫过相等的面积。', 'The line from the Sun to the planet sweeps out equal areas in equal times.'),
    prompt: tr('比较两个扇形。行星靠近太阳时，走过的弧更长，速度也更快。', 'Compare the sectors. Near the Sun, the planet covers a longer arc and moves faster.'),
  },
  {
    scene: 'periods', date: '1619',
    title: tr('周期', 'Periods'),
    text: tr('绕同一颗恒星运行，公转周期的平方与轨道半长轴的立方成正比。', 'For planets orbiting the same star, the period squared scales with the semimajor axis cubed.'),
    prompt: tr('外圈半径是内圈的 2 倍。外圈走完一周，内圈已经走了约 2.83 周。', 'Double the radius. In one outer orbit, the inner planet completes about 2.83 laps.'),
  },
]);
const law = computed(() => laws.value[selected.value]);
</script>

<template>
  <div class="laws">
    <div v-if="!gravity" class="pair">
      <div>
        <p class="date">{{ law.date }}　·　{{ tr('开普勒三定律', 'Kepler’s three laws') }}</p>
        <h3>{{ tr('差了 8 角分，圆还对吗？', 'Eight arcminutes off. Still a circle?') }}</h3>
        <p>{{ tr('第谷的观测精度可达约 1 角分。圆轨道计算却偏了 8 角分，开普勒重新检验了火星的轨道。', 'Tycho could measure Mars to about one arcminute. An eight-arcminute discrepancy led Kepler to reconsider the orbit.') }}</p>
        <div class="switch" role="group" :aria-label="tr('开普勒三定律', 'Kepler’s laws')">
          <button v-for="(item, i) in laws" :key="item.scene" type="button" :aria-pressed="selected === i" @click="selected = i">
            {{ ['Ⅰ', 'Ⅱ', 'Ⅲ'][i] }} {{ item.title }}
          </button>
        </div>
        <div aria-live="polite">
          <p class="rule">{{ law.text }} <span v-if="selected === 2">T² ∝ a³</span></p>
          <p>{{ law.prompt }}</p>
        </div>
      </div>
      <SolarHistoryDiagram :scene="law.scene" />
    </div>
    <div v-else class="pair newton">
      <div>
        <p class="date">1687　·　{{ tr('牛顿《自然哲学的数学原理》', 'Newton’s Principia') }}</p>
        <h3>{{ tr('什么让轨道弯曲？', 'What bends an orbit?') }}</h3>
        <p>{{ tr('行星向前运动，太阳的引力不断改变它的速度方向。距离加倍，引力会变成多少？', 'As a planet moves forward, solar gravity deflects it. What happens to the pull if the distance doubles?') }}</p>
        <div class="book">
          <button type="button" @click="$emit('enlarge')">
            <img :src="book" loading="lazy" width="800" height="943" :alt="tr('放大牛顿《原理》扉页', 'Enlarge the title page of Newton’s Principia')" />
          </button>
          <div>
            <p class="rule">F = Gm₁m₂ / r²</p>
            <p>{{ tr('地球和太阳相互吸引，绕共同质心运动。太阳质量大得多，质心靠近太阳中心。第谷设想的地球无法保持静止。', 'Earth and the Sun orbit a common center of mass close to the much heavier Sun. Earth cannot stay at rest as Tycho proposed.') }}</p>
          </div>
        </div>
      </div>
      <SolarHistoryDiagram scene="gravity" />
    </div>
  </div>
</template>

<style scoped>
.laws { --history-accent: var(--brass); color: #c9d6e3; line-height: 1.8; }
.pair {
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
  gap: clamp(28px, 5vw, 72px);
  align-items: center;
  padding-bottom: 18px;
}
h3 { color: #f8f4e9; font-size: clamp(24px, 2.3vw, 32px); line-height: 1.28; margin: 10px 0 14px; }
.date { font-size: 14px; color: var(--brass); letter-spacing: .08em; }
.switch { display: flex; margin: 22px 0 16px; border-bottom: 1px solid var(--rule); }
button { background: none; border: none; color: inherit; cursor: pointer; padding: 0; }
.switch button { min-height: 46px; flex: 1; border-bottom: 2px solid transparent; }
.switch button:hover, .switch button[aria-pressed="true"] { color: var(--brass); border-color: currentColor; }
.rule { color: var(--brass); font-size: 18px; margin-bottom: 8px; }
.rule span { white-space: nowrap; }
.book { display: flex; align-items: center; gap: 20px; margin-top: 22px; }
.book button { flex: 0 0 30%; cursor: zoom-in; }
.book img { width: 100%; height: auto; }
.book .rule { font-size: 22px; }
@media (min-width: 861px) {
  .newton { grid-template-columns: minmax(0, 1.15fr) minmax(0, .85fr); }
  .newton > div { order: 1; }
}
@media (max-width: 860px) {
  .pair { grid-template-columns: minmax(0, 1fr); padding: 20px 0 30px; }
  .laws :deep(.diagram-screen) { width: 100%; min-height: 245px; }
}
</style>
