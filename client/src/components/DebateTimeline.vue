<script setup>
import { computed, ref } from 'vue';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const index = ref(0);
const steps = computed(() => [
  [
    '1572 / 1577',
    tr('新星与彗星', 'Nova and comet'),
    tr(
      '第谷发现，新星没有可测的日周视差，彗星也远在月球之外。如果月上世界完美不变，那里怎么会突然多出一颗亮星？',
      'Tycho found no measurable daily parallax for the new star and placed the comet beyond the Moon. How could a new star appear in an unchanging heaven?',
    ),
    tr(
      '月上世界永恒不变的说法受到挑战。地球是否运动，仍然悬而未决。',
      'The immutable heavens were in doubt. Earth’s motion remained an open question.',
    ),
  ],
  [
    '1609 / 1619',
    tr('开普勒三定律', 'Kepler’s laws'),
    tr(
      '第谷的火星观测与开普勒的一次圆轨道计算相差 8 角分。开普勒接受了观测结果，重新寻找轨道的形状和速度规律。',
      'One of Kepler’s circular models missed Tycho’s Mars observations by eight arcminutes. Kepler trusted the measurements and reconsidered both shape and speed.',
    ),
    tr(
      '椭圆取代了完美的圆。日心模型本身也要修改。单凭轨道形状，还无法排除第谷体系。',
      'Ellipses replaced perfect circles. Even the Sun-centered model needed revision. Orbital shape alone could not settle whether Earth moved.',
    ),
  ],
  [
    '1610',
    tr('木星的卫星与金星的盈亏', 'Moons of Jupiter and phases of Venus'),
    tr(
      '伽利略看见四颗卫星绕木星转。更关键的是，金星有时呈细弯月，有时大半个圆面都被照亮。要看到这样的凸相，金星必须能走到太阳的远侧。',
      'Galileo saw four moons orbit Jupiter. Venus also appeared as both a crescent and a gibbous disk. The latter requires Venus to pass to the far side of the Sun.',
    ),
    tr(
      '木星的卫星说明绕转中心不止一个。金星的凸相排除了传统托勒密排布，日心说和第谷体系都能解释它。',
      'Jupiter showed there were multiple centers of motion. Gibbous Venus ruled out the traditional Ptolemaic arrangement. Both Copernicus and Tycho could explain it.',
    ),
  ],
  [
    '1687',
    tr('万有引力', 'Universal gravitation'),
    tr(
      '苹果落地，月球却一直绕地球走。牛顿用同一条引力定律解释两者。月球不断向地球下落，同时也在横向前进。',
      'An apple falls while the Moon orbits. Newton’s gravity explains both. The Moon falls toward Earth while moving sideways.',
    ),
    tr(
      '太阳和地球相互吸引，绕共同质心运动。太阳质量远大于地球，质心靠近太阳。第谷设想的绝对静止地球与这套动力学不相容。',
      'Earth and Sun attract each other and orbit a common center of mass close to the much more massive Sun. A physically stationary Earth is incompatible with this dynamics.',
    ),
  ],
  [
    '1728 / 1838',
    tr('光行差与恒星视差', 'Aberration and parallax'),
    tr(
      '布拉德利发现，地球运动速度的方向变化，会让星光的来向看似偏转。后来，贝塞尔测到天鹅座 61 的周年视差，只有约三分之一角秒。',
      'Bradley detected apparent shifts caused by the changing direction of Earth’s velocity. Bessel later measured an annual parallax of roughly a third of an arcsecond for 61 Cygni.',
    ),
    tr(
      '一种效应来自观测者速度的改变，另一种来自观测位置的改变。两者都支持地球绕日公转。',
      'One effect tracks changing velocity, the other changing position. Both support Earth’s annual orbit.',
    ),
  ],
  [
    '1851',
    tr('傅科摆', 'Foucault’s pendulum'),
    tr(
      '在巴黎先贤祠，长摆的摆动平面相对地面的标线慢慢转动。站在地面上，人们也能检验脚下的大地是否在转。',
      'In the Paris Panthéon, the swing plane of a long pendulum slowly turned relative to marks on the floor. Earth’s spin could be tested indoors.',
    ),
    tr(
      '傅科摆检验的是地球自转。要检验地球公转，要看前面的周年视差等证据。',
      'The pendulum tests rotation. Annual parallax tests orbital motion. These are distinct claims.',
    ),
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
      <b>{{ active[0] }}</b>
      <h3>{{ active[1] }}</h3>
      <p>{{ active[2] }}</p>
      <ol v-if="index === 1">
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
  font: italic 600 36px var(--font-display);
}
h3 {
  color: #fff;
  font-size: clamp(24px, 2.4vw, 34px);
  margin: 12px 0 20px;
  line-height: 1.3;
}
ol {
  padding-left: 1.6em;
}
.finding {
  border-left: 2px solid var(--brass);
  padding-left: 16px;
  color: var(--brass);
  margin: 22px 0;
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
    display: none;
  }
  .result {
    font-size: 16px;
  }
}
</style>
