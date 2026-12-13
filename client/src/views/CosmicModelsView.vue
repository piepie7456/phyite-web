<script setup>
import { computed, ref } from 'vue';
import '@/styles/orbit-type.css';
import { useI18n } from '@/stores/i18n';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const selected = ref(0);
const models = computed(() => [
  [
    tr('中心火说', 'Central fire'),
    tr('如果中心不是太阳呢？', 'What if the center is not the Sun?'),
    tr(
      '斐洛劳斯让地球、月球、太阳和行星都绕一团中心火运行。他还设想了反地球。我们居住的这一面始终背向中心火，所以看不到它。',
      'Philolaus placed Earth, Moon, Sun and planets around a central fire. He also imagined a Counter-Earth. Our inhabited side always faced away from the fire.',
    ),
    tr(
      '地球绕中心火一周，朝向太阳的时间随之改变，形成昼夜。地球在运动，却没有绕太阳走。这个模型还不能定量预报火星逆行。',
      'Earth’s daily circuit changes when we face the Sun. Earth moves but does not orbit the Sun. The model gives no quantitative prediction of retrograde Mars.',
    ),
    'https://plato.stanford.edu/entries/philolaus/',
  ],
  [
    tr('同心天球说', 'Homocentric spheres'),
    tr('几个匀速转动能合成倒退吗？', 'Can uniform rotations make a reversal?'),
    tr(
      '欧多克索斯设想多层共用地心的球壳。每一层有自己的转轴和转速，外层转动又会带着内层一起动。行星附在最内层的球面上。',
      'Eudoxus imagined nested spheres sharing Earth’s center. Each has its own axis and speed, and an outer rotation carries the inner spheres along. A planet sits on the innermost sphere.',
    ),
    tr(
      '把不同方向的转动叠加，行星可以在天上折返。但它到地球的距离始终不变，难以用远近解释亮度和视直径的变化。',
      'Combined rotations can produce a reversal. The fixed distance to Earth leaves no change in distance to account for changes in brightness or apparent diameter.',
    ),
    'https://web.calstatela.edu/faculty/hmendel/Ancient%20Mathematics/Eudoxus/Astronomy/EudoxusHomocentricSpheres.htm',
  ],
  [
    tr('地球自转说', 'Rotating Earth'),
    tr('是天空在转，还是脚下的大地在转？', 'Does the sky turn, or do we?'),
    tr(
      '赫拉克利德主张地球居中，却可以自西向东自转。这样，整片星空看起来就会从东向西转。',
      'Heraclides proposed that Earth could spin from west to east while remaining at the center. The sky would appear to turn the other way.',
    ),
    tr(
      '它解释了天体每天的东升西落，却没有让地球绕日公转。只靠一夜的观测，怎样判断究竟是谁在动？',
      'This accounts for daily rising and setting without an annual orbit. Could one night of observations distinguish the two motions?',
    ),
    'https://web.math.princeton.edu/~eprywes/F22FRS/Linton/From_Eudoxus_to_Einstein_A_History_of_Mathematical..._----_%281_Introduction%29.pdf#page=24',
  ],
  [
    tr('卡佩拉体系', 'Capellan system'),
    tr('为什么水星和金星总在太阳附近？', 'Why do Mercury and Venus stay near the Sun?'),
    tr(
      '卡佩拉记述了一种混合排布。太阳绕地球运行，水星和金星围着太阳转。火星、木星和土星仍以地球为绕转中心。',
      'In the arrangement described by Martianus Capella, the Sun circles Earth and carries Mercury and Venus with it. Mars, Jupiter and Saturn still circle Earth.',
    ),
    tr(
      '从地球看，两颗内行星离太阳的角度有上限。第谷后来把绕太阳的行星从两颗扩展到了五颗。',
      'Seen from Earth, the two inner planets cannot stray far from the Sun. Tycho later placed all five known planets around it.',
    ),
    'https://classics-at.chs.harvard.edu/wp-content/uploads/2023/03/fdrafts-Athanasakis.pdf#page=12',
  ],
  [
    tr('无限宇宙说', 'Infinite universe'),
    tr('恒星天之外还有什么？', 'What lies beyond the stars?'),
    tr(
      '布鲁诺设想宇宙没有最外层的天球。远处的星星也可能是太阳，各自拥有自己的世界。没有哪颗恒星占据整个宇宙唯一的中心。',
      'Bruno imagined no outermost celestial sphere. Distant stars might be suns with worlds of their own. No star would be the unique center of everything.',
    ),
    tr(
      '这个猜想改变了人们对宇宙尺度的想象。发现其他恒星也有行星，并不能据此断定宇宙在空间上无限。',
      'This changed the scale of the question. Finding planets around other stars does not establish that space is infinite.',
    ),
    'https://plato.stanford.edu/entries/bruno/',
  ],
  [
    tr('盖天说', 'Gaitian · Canopy'),
    tr('怎样用一根表杆量天？', 'How can a shadow measure the sky?'),
    tr(
      '盖天说有多种形态。《周髀算经》一脉把天想成覆盖大地的盖笠。太阳在头顶上方绕行，不同季节走过的圈大小不同。',
      'In one canopy model associated with the Zhoubi, the sky arches above the land. The Sun travels in circles of different sizes in different seasons.',
    ),
    tr(
      '立杆测量正午的影长，再用勾股关系推算远近。这套方法把几何和节气联系起来，但要说明太阳如何在地平线以下运行就很困难。',
      'A gnomon’s noon shadow connects right triangles to the seasons. Explaining a Sun passing below the horizon is more difficult in this picture.',
    ),
  ],
  [
    tr('浑天说', 'Huntian · Sphere'),
    tr('太阳落下后去了哪里？', 'Where does the Sun go at night?'),
    tr(
      '古人用鸡蛋打比方，天像蛋壳一样包围着地，地在其中如同蛋黄。天球的一半在地平线上方，另一半在下方。',
      'An egg supplied the analogy. The spherical sky surrounds the land like a shell around a yolk. Half the sphere is above the horizon and half below.',
    ),
    tr(
      '太阳随天球转入地平线以下，再从另一侧升起。浑仪把天球上的圆圈做成可转动的环，帮助观测者记录天体方位。',
      'The Sun passes below the horizon and rises on the other side. Armillary instruments represent celestial circles as movable rings to measure positions.',
    ),
  ],
  [
    tr('宣夜说', 'Xuanye · Open sky'),
    tr('星星一定要钉在天球上吗？', 'Must stars be attached to a shell?'),
    tr(
      '《晋书·天文志》记载的宣夜说认为天没有坚硬的实体。日月星辰浮在虚空之中，古人以气来解释它们的运行。',
      'In the account preserved in the Book of Jin, the sky has no solid surface. The Sun, Moon and stars float in open space. Their motion was attributed to qi.',
    ),
    tr(
      '天体没有被同一球壳绑住，就可以各走各的路。这回应了行星有快有慢、有顺有逆的问题，却没有给出计算位置的定量定律。',
      'Free of a common shell, bodies can move independently at different rates and even reverse. This picture supplies no quantitative law for their positions.',
    ),
  ],
]);
const m = computed(() => models.value[selected.value]);
const jin = 'https://zh.wikisource.org/zh-hans/晉書_(四庫全書本)/卷011';
</script>
<template>
  <article class="container models">
    <RouterLink :to="{ name: 'space-how-it-works', hash: '#models' }">
      ← {{ tr('太阳系如何运作', 'How the Solar System Works') }}
    </RouterLink>
    <h1>{{ tr('古人怎样想象宇宙？', 'Eight visions of the cosmos') }}</h1>
    <p>
      {{
        tr(
          '选择一种学说，看看它把地球放在哪里，又怎样解释眼前的星空。',
          'Choose a model. Where does it place Earth, and what does it explain?',
        )
      }}
    </p>
    <div class="layout">
      <nav :aria-label="tr('宇宙模型', 'Models')">
        <button v-for="(item, i) in models" :key="i" :aria-pressed="i === selected" @click="selected = i">
          <i>0{{ i + 1 }}</i>
          {{ item[0] }}
        </button>
      </nav>
      <section aria-live="polite">
        <svg viewBox="0 0 400 214" role="img" :aria-label="m[0]" stroke="#86aecb" fill="none">
          <circle v-for="i in 80" :key="i" :cx="(i * 139) % 400" :cy="(i * i * 27) % 214" r=".6" opacity=".46" />
          <g v-if="selected === 0">
            <circle v-for="r in [24, 50, 67, 87]" :key="r" cx="200" cy="107" :r="r" />
            <path fill="#ff8959" stroke="none" d="M200 93q-21 24 0 25q19 -2 0 -25" />
            <circle cx="176" cy="107" r="5" fill="#697480" />
            <circle cx="200" cy="40" r="4" fill="#eee" />
            <circle cx="250" cy="107" r="8" fill="#69aaf9" />
            <circle cx="113" cy="107" r="10" fill="#ffca71" />
          </g>
          <g v-else-if="selected === 1 || selected === 2">
            <circle cx="200" cy="107" r="90" />
            <circle cx="200" cy="107" r="20" fill="#397abb" />
            <ellipse
              v-for="a in selected === 1 ? [0, 50, 110] : [0]"
              :key="a"
              cx="200"
              cy="107"
              :rx="selected === 1 ? 90 : 36"
              ry="14"
              :transform="'rotate(' + a + ' 200 107)'"
            />
            <circle v-if="selected === 1" cx="290" cy="107" r="6" fill="#ff996f" />
            <path v-else d="M195 68v78M224 118l-7 -5m7 5 -4 7" stroke="#ffd796" stroke-width="2" />
          </g>
          <g v-else-if="selected === 3">
            <circle cx="185" cy="107" r="10" fill="#73caff" />
            <circle v-for="r in [49, 94]" :key="r" cx="185" cy="107" :r="r" />
            <circle cx="234" cy="107" r="9" fill="#ffd175" />
            <circle v-for="r in [19, 32]" :key="r" cx="234" cy="107" :r="r" stroke="#ffd175" />
            <circle cx="215" cy="107" r="4" fill="#ddd" />
            <circle cx="234" cy="75" r="5" fill="#ffdb98" />
            <circle cx="91" cy="107" r="6" fill="#ff8967" />
          </g>
          <g v-else-if="selected === 4">
            <g v-for="i in 9" :key="i" :transform="'translate(' + ((i * 157) % 400) + ' ' + ((i * 73) % 214) + ')'">
              <circle r="6" fill="#ffd98a" />
              <ellipse rx="28" ry="16" />
              <circle cx="28" r="3" fill="white" />
            </g>
          </g>
          <g v-else-if="selected === 5">
            <path d="M45 156Q200 -105 355 156M36 161H364M188 161V110" stroke-width="2" />
            <ellipse cx="200" cy="84" rx="108" ry="14" />
            <circle cx="110" cy="76" r="9" fill="#fdc674" />
            <path d="M110 76L188 110 305 161" stroke-dasharray="4" />
            <path d="M188 161H305" stroke="#ffce75" stroke-width="4" />
          </g>
          <g v-else-if="selected === 6">
            <circle cx="200" cy="107" r="94" />
            <ellipse cx="200" cy="107" rx="94" ry="31" />
            <ellipse cx="200" cy="107" rx="38" ry="94" transform="rotate(30 200 107)" />
            <ellipse cx="200" cy="107" rx="33" ry="12" fill="#49685c" />
            <circle cx="294" cy="107" r="8" fill="#ffcb75" />
          </g>
          <g v-else>
            <g
              v-for="i in 6"
              :key="i"
              :transform="'translate(' + (((i * 129) % 315) + 20) + ' ' + (((i * 83) % 158) + 25) + ')'"
            >
              <path d="M-32 16Q-18 0 0 0" stroke-dasharray="3 3" />
              <circle :r="i + 2" fill="#f6c67d" />
            </g>
          </g>
        </svg>
        <h2>{{ m[1] }}</h2>
        <p>{{ m[2] }}</p>
        <p>{{ m[3] }}</p>
        <a :href="m[4] || jin" target="_blank" rel="noopener noreferrer">
          {{ m[4] ? tr('查阅资料', 'Source') : tr('《晋书·天文志》', 'Book of Jin, Treatise on Astronomy') }} ↗
        </a>
      </section>
    </div>
    <RouterLink :to="{ name: 'space-how-it-works', hash: '#tycho' }">
      {{ tr('继续看第谷的混合体系', 'Continue to Tycho’s hybrid system') }} →
    </RouterLink>
  </article>
</template>
<style scoped>
.models {
  padding-block: 32px 68px;
  color: #cad6e5;
}
a {
  color: #eac58d;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
h1,
h2 {
  color: #fff4df;
  margin: 18px 0;
  font-size: clamp(30px, 4vw, 58px);
}
h2 {
  font-size: clamp(23px, 2.3vw, 34px);
  line-height: 1.4;
}
.layout {
  display: grid;
  grid-template-columns: 27% minmax(0, 1fr);
  gap: 7%;
  margin-block: 32px 52px;
}
nav {
  display: grid;
  align-content: start;
}
button {
  background: none;
  border: none;
  border-top: 1px solid var(--rule);
  color: inherit;
  display: flex;
  text-align: left;
  align-items: center;
  gap: 14px;
  padding: 14px 4px;
  min-height: 44px;
  cursor: pointer;
}
button[aria-pressed='true'],
button:hover {
  color: #ffce86;
  background: #e9c68e13;
  border-color: #ffce86;
}
i {
  font: italic 600 22px var(--font-display);
  color: #eac58d;
}
section {
  max-width: 720px;
}
p {
  line-height: 1.95;
  margin-bottom: 12px;
}
svg {
  background: radial-gradient(ellipse at center, #192b42, #060c14);
  width: 100%;
  max-height: 290px;
}
@media (max-width: 760px) {
  .layout {
    grid-template-columns: 1fr;
    gap: 20px;
    margin-top: 20px;
  }
  nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 10px;
  }
  button {
    font-size: 14px;
    gap: 8px;
    padding: 6px 0;
  }
  i {
    font-size: 16px;
  }
  .models {
    padding-top: 12px;
  }
}
</style>
