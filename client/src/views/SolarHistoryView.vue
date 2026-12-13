<script setup>
import { computed, defineAsyncComponent, nextTick, ref, watch } from 'vue';
import DebateTimeline from '@/components/DebateTimeline.vue';
import '@/styles/orbit-type.css';
import ObserverExperiments from '@/components/ObserverExperiments.vue';
import spheres from '@/assets/celestial-spheres.webp';
import order from '@/assets/geocentric-order.webp';
import photo from '@/assets/mars-tezel.webp';
import { useRoute } from 'vue-router';
import { useI18n } from '@/stores/i18n';
import { useReadingProgress } from '@/composables/useReadingProgress';
import { plateImage } from '@/data/cosmos';
import { historyImages } from '@/data/history-images';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import OrbitStage from '@/components/OrbitStage.vue';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const local = (obj) => tr(obj.zh, obj.en);
const { progressBar } = useReadingProgress();
const reading = ref(false);
const OrbitReading = defineAsyncComponent(() => import('@/components/OrbitReading.vue'));
const route = useRoute();
// 阿波罗专题等页面可直接链接到延伸阅读中的章节。
const target = ref('');
watch(
  () => route.hash,
  (hash) => {
    target.value =
      ['#precision', '#kepler', '#gravity', '#evidence'].includes(hash) && !reading.value ? hash.slice(1) : '';
    if (target.value) reading.value = true;
  },
  { immediate: true },
);
function revealChapter() {
  if (target.value) document.getElementById(target.value)?.scrollIntoView({ behavior: 'instant' });
  target.value = '';
}
const pages = computed(() => [
  {
    id: 'geo',
    plate: 'ptolemaic',
    name: tr('地心说', 'Geocentrism'),
    era: tr('托勒密 · 公元 2 世纪', 'Ptolemy · 2nd century CE'),
    title: tr('地球静止，天球旋转', 'A stationary Earth'),
    text: tr(
      '看着太阳东升西落，脚下的大地却纹丝不动。公元 2 世纪，托勒密在《天文学大成》中把地心模型系统化，用它预测行星的位置。这套方法在欧洲和阿拉伯语世界沿用了上千年。',
      'The Sun rises and sets while the ground feels still. In the second century Ptolemy used a systematic Earth-centered model in the Almagest to predict planetary positions. Its methods endured for over a millennium in Europe and the Arabic-speaking world.',
    ),
    more: tr(
      '在亚里士多德的自然哲学中，重物趋向宇宙中心，苹果落地和大地聚成球形便有了共同解释。天体则被认为永恒而完美，适合做匀速圆周运动。',
      'In Aristotle’s physics heavy matter sought the center of the cosmos. That explained both a falling apple and a spherical Earth. The heavens were thought perfect and eternal, suited to uniform circular motion.',
    ),
    description: tr(
      '由地球向外依次为月球、水星、金星、太阳、火星、木星、土星和恒星天。',
      'From Earth outward: Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn and the fixed stars.',
    ),
  },
  {
    id: 'helio',
    plate: 'copernican',
    name: tr('日心说', 'Heliocentrism'),
    era: tr('哥白尼 · 1543 年', 'Copernicus · 1543'),
    title: tr('地球也成了行星', 'Earth becomes a planet'),
    text: tr(
      '1543 年，哥白尼出版《天体运行论》。太阳居于体系中央附近，地球排在金星与火星之间。月球绕地球转，同时随地球绕太阳走。天体可以有不同的绕转中心。',
      'In 1543 Copernicus published On the Revolutions. The Sun lay near the center and Earth between Venus and Mars. The Moon circled Earth while traveling with it around the Sun. Motion could have more than one center.',
    ),
    more: tr(
      '地球每天自转，昼夜便交替出现。地轴相对轨道面的法线倾斜，地球公转时，两半球受光的角度和日照时长随之改变，形成四季。',
      'Earth’s spin gives us day and night. As Earth orbits the Sun, its tilted axis changes the angle and duration of sunlight in each hemisphere, giving us seasons.',
    ),
    description: tr(
      '太阳居中，水星、金星、地球、火星、木星、土星在外依次环绕，月球绕地球转。',
      'Mercury, Venus, Earth, Mars, Jupiter and Saturn orbit the Sun in order. The Moon orbits Earth.',
    ),
  },
  {
    id: 'epicycle',
    name: tr('本轮与均轮', 'Epicycles'),
    era: tr('托勒密体系 · 轨迹', 'Ptolemaic geometry · Path'),
    title: tr('小圆怎样走出回环？', 'How can circles make loops?'),
    text: tr(
      '金色的大圆叫均轮。沿着它走的 P 点，是绿色小圆的圆心。这个随 P 一起走的小圆叫本轮，火星就在本轮上转。',
      'The large gold circle is the deferent. Point P travels along it, carrying a smaller green circle called the epicycle. Mars moves around P.',
    ),
    more: tr(
      '当火星转到小圆内侧，它的横向运动可以抵消并超过 P 的运动。看蓝色虚线，它从地球指向火星，这时会短暂反向扫过星空。',
      'On the inside of the epicycle, the motion of Mars can outweigh the sideways motion of P. Watch the dashed blue sightline from Earth briefly swing back.',
    ),
    description: tr(
      'P 沿均轮转动，火星绕 P 转动，橙红线记录两种运动合成的轨迹。',
      'P travels on the deferent. Mars circles P and leaves a looping orange trace.',
    ),
    note: tr(
      '橙红线是火星在模型中的路径。这里用 4∶1 的转速比突出回环，后面的对照图再用地球和火星的公转周期。',
      'Orange shows the combined path. A 4:1 speed ratio makes the loops clear. The comparison uses Earth and Mars orbital periods.',
    ),
  },
  {
    id: 'equant',
    name: tr('偏心圆与等距点', 'The equant'),
    era: tr('托勒密体系 · 速度', 'Ptolemaic geometry · Speed'),
    title: tr('从哪里看才匀速？', 'Uniform from which point?'),
    text: tr(
      '先把本轮隐藏，只追踪它的圆心 P。把均轮的圆心 O 从地球 E 挪开，便得到偏心圆。圆仍然是正圆，但 P 到地球的距离在变。',
      'Hide the epicycle and follow its center P. Move the deferent’s center O away from Earth E. The orbit stays circular, but the distance EP changes.',
    ),
    more: tr(
      '在 O 的另一侧取等距点 Q，使 EO = OQ。让绿线 QP 每隔相同时间转过 30°。蓝色虚线 EP 是地球上的视线，它在同样长的时间里扫过的角度有大有小。',
      'Place the equant Q opposite Earth so EO = OQ. The green ray QP sweeps 30° in each equal interval. The dashed blue line from Earth sweeps unequal angles in those same intervals.',
    ),
    description: tr(
      '地球 E 和等距点 Q 关于圆心 O 对称。金点标出等时间间隔内的 P 点位置。',
      'Earth E and the equant Q are equally far from O on opposite sides. Gold dots mark P at equal time intervals.',
    ),
    note: tr(
      '金点标出等时间间隔的位置，空心点预示 P 下一步到达的位置。Q 是用来量角的几何点，那里没有天体。',
      'Gold dots mark equal time steps. The hollow marker shows the next position of P. Q is a geometric reference point with no body there.',
    ),
  },
]);
const plate = (key) => {
  const { src, width, height } = historyImages[key];
  return plateImage(src, width, height);
};
const chapters = computed(() => [
  ['geo', tr('地心说', 'Earth')],
  ['helio', tr('日心说', 'Sun')],
  ['retrograde', tr('火星逆行', 'Mars')],
  ['objections', tr('当时的疑问', 'Objections')],
  ['models', tr('其他学说', 'Other models')],
  ['tycho', tr('第谷体系', 'Tycho')],
  ['debate', tr('证据与定律', 'Evidence')],
]);
const illustrations = computed(() => ({
  spheres: {
    src: spheres,
    title: tr('分层天球古图', 'Nested spheres'),
    alt: tr('地球位于中央，四种元素和各层天球围绕着地球。', 'The four elements and celestial spheres surround Earth.'),
  },
  order: {
    src: order,
    title: tr('地心体系的天球层次', 'Order of the spheres'),
    alt: tr(
      '从月球、水星到土星、恒星天与最外层的原动天。',
      'From the Moon and Mercury to Saturn, the fixed stars and the outermost sphere.',
    ),
  },
  photo: {
    src: photo,
    title: tr('火星逆行', 'Retrograde Mars'),
    alt: tr('多晚合成照片中，火星相对恒星画出折返的 Z 形。', 'A composite shows Mars zigzagging among the stars.'),
    credit: '© Tunc Tezel · 2022–2023',
  },
}));
const selected = ref('');
const dialog = ref(null);
async function enlarge(key) {
  selected.value = key;
  await nextTick();
  dialog.value.showModal();
}
</script>

<template>
  <article class="atlas" id="atlas">
    <div class="progress"><span ref="progressBar" /></div>
    <header class="container intro">
      <RouterLink class="back" to="/discover/space#space-observations">←　{{ i18n.t('cosmos.skyTitle') }}</RouterLink>
      <div class="cover">
        <div>
          <p class="era">{{ tr('行星运动史', 'A history of planetary motion') }}</p>
          <h1>{{ i18n.t('cosmos.sky.solarSystem.title') }}</h1>
          <blockquote lang="zh-CN">
            天何所沓？十二焉分？
            <br />
            日月安属？列星安陈？
            <cite>{{ tr('屈原《天问》', 'Qu Yuan, Questions of Heaven') }}</cite>
          </blockquote>
          <p class="explain">
            {{
              tr(
                '天与地在哪里相接？天穹怎样划分？日月依附在何处，群星又如何排列？',
                'Where do heaven and earth meet? How is the sky divided? What holds the Sun and Moon, and how are the stars arranged?',
              )
            }}
          </p>
        </div>
        <button
          class="engraving"
          @click="enlarge('spheres')"
          :aria-label="tr('放大分层天球古图', 'Enlarge the celestial spheres engraving')"
        >
          <img :src="spheres" fetchpriority="high" width="500" height="500" alt="" />
        </button>
      </div>
      <p class="opening">
        {{
          tr(
            '没有望远镜，你会相信脚下的大地在运动吗？',
            'Without a telescope, would you believe the ground beneath you moves?',
          )
        }}
      </p>
      <p class="explain">
        {{
          tr(
            '1543 年，哥白尼把地球放到了行星的行列里。为什么这个今天看起来很自然的想法，当年却没能立刻说服天文学家？',
            'In 1543 Copernicus placed Earth among the planets. Why did this now familiar idea fail to convince astronomers at once?',
          )
        }}
      </p>
      <nav :aria-label="i18n.t('cosmos.history.contents')">
        <a v-for="([id, name], i) in chapters" :key="id" :href="'#' + id">
          <i>0{{ i + 1 }}</i>
          {{ name }}
        </a>
      </nav>
    </header>
    <template v-for="(page, i) in pages" :key="page.id">
      <div v-if="page.id === 'epicycle'" class="observation container" id="retrograde">
        <div>
          <p class="era">
            <i>03</i>
            {{ tr('火星逆行 · 先看星空', 'Retrograde Mars · The observation') }}
          </p>
          <h2>{{ tr('哪一颗星走了回头路？', 'Which point of light turned back?') }}</h2>
          <p class="explain">
            {{
              tr(
                '图中一串亮点是不同夜晚拍到的同一颗火星。从右下方出发，沿它的足迹走一遍。火星相对恒星先向东、再向西，最后又向东。中间向西的这一段叫逆行。',
                'The bright dots show Mars on different nights. Trace the path from the lower right. Against the stars, Mars travels east, then west, then east again. The westward stretch is retrograde motion.',
              )
            }}
          </p>
          <p class="explain">
            {{
              tr(
                '古人在望远镜发明之前就注意到了这种折返。让地球静止和让地球运动，怎样解释同一幅景象？',
                'Observers knew this reversal long before telescopes. How could a stationary Earth and a moving Earth both explain it?',
              )
            }}
          </p>
          <a class="action" href="#mars">{{ tr('直接对照两种解释', 'Compare the explanations') }} ↓</a>
        </div>
        <figure>
          <button
            type="button"
            @click="enlarge('photo')"
            :aria-label="tr('放大火星逆行合成照片', 'Enlarge the Mars composite')"
          >
            <img :src="photo" alt="" loading="lazy" decoding="async" width="535" height="356" />
          </button>
          <figcaption>
            <a href="https://apod.nasa.gov/apod/ap230415.html" target="_blank" rel="noopener noreferrer">
              © Tunc Tezel · 2022–2023 ↗
            </a>
          </figcaption>
        </figure>
      </div>
      <section :id="page.id" :aria-labelledby="page.id + '-title'">
        <div class="container">
          <OrbitStage :scene="page.id" :description="page.description">
            <p class="era">
              <i>{{ ['01', '02', '03a', '03b'][i] }}</i>
              {{ page.name }} · {{ page.era }}
            </p>
            <h2 :id="page.id + '-title'">{{ page.title }}</h2>
            <p class="explain">{{ page.text }}</p>
            <p v-if="page.more" class="explain">{{ page.more }}</p>
            <template v-if="page.plate" #plate>
              <button class="plate" type="button" @click="enlarge(page.plate)">
                <ResponsiveImage
                  v-bind="plate(page.plate)"
                  sizes="144px"
                  loading="lazy"
                  decoding="async"
                  alt=""
                  :style="{ aspectRatio: '1100 / ' + historyImages[page.plate].height }"
                />
                <span>
                  {{ tr('《宇宙和谐》', 'Harmonia Macrocosmica') }}
                  <small>Andreas Cellarius · 1661</small>
                  <b>{{ tr('放大图版', 'Enlarge plate') }}　⤢</b>
                </span>
              </button>
            </template>
            <template #legend>
              <p class="note">{{ page.note }}</p>
            </template>
          </OrbitStage>
          <div v-if="page.id === 'geo'" class="boundary">
            <button @click="enlarge('order')" :aria-label="tr('放大天球层次图', 'Enlarge sphere order')">
              <img :src="order" width="491" height="489" loading="lazy" alt="" />
            </button>
            <div>
              <h3>{{ tr('为什么以月球为界？', 'Why draw the line at the Moon?') }}</h3>
              <p class="explain">
                {{
                  tr(
                    '古典地心宇宙有边界。月球天以下，土、水、气、火四种元素相互变化，万物有生有灭。月球天及其以外则被认为由第五种元素“以太”构成，永恒不变。',
                    'In this finite cosmos, earth, water, air and fire below the Moon could change and decay. The heavens from the Moon outward were thought to consist of an unchanging fifth element, aether.',
                  )
                }}
              </p>
              <p class="note">
                {{
                  tr(
                    '点开层次图，注意恒星天外的原动天。再想一想，如果月球以外突然出现新星，哪条假设会动摇？',
                    'Look for the outer sphere beyond the fixed stars. Which assumption would a new star beyond the Moon challenge?',
                  )
                }}
              </p>
            </div>
          </div>
        </div>
      </section>
    </template>
    <section id="mars" aria-labelledby="mars-title">
      <div class="container">
        <p class="era">
          <i>03c</i>
          {{ tr('同一时刻 · 两种解释', 'Two models · One clock') }}
        </p>
        <h2 id="mars-title">{{ tr('从地球看，火星倒退了', 'When Mars appears to move backward') }}</h2>
        <p class="explain lead">
          {{
            tr(
              '每隔几晚，把火星的位置标在同一张星图上。它通常向东走，在冲日前后却会向西走一段。按下暂停，拖动时间轴，看上方两条白色视线怎样同时转向。',
              'Plot Mars against the same stars night after night. It usually drifts east, but briefly moves west around opposition. Drag the timeline to see both white sightlines turn together.',
            )
          }}
        </p>
        <div class="key">
          <span>● {{ tr('地球', 'Earth') }}</span>
          <span>● {{ tr('火星', 'Mars') }}</span>
          <span>● {{ tr('太阳', 'Sun') }}</span>
          <span>╌ {{ tr('地球视线', 'Line of sight') }}</span>
        </div>
        <OrbitStage
          scene="mars"
          :description="
            tr(
              '两种俯视图与下方地球星空同步。火星在第一次留后向右逆行，第二次留后向左顺行。',
              'Two overhead views share the sky below. Mars moves right between stations, then resumes moving left.',
            )
          "
        />
        <p class="note">
          {{
            tr(
              '圆轨道示意，冲日记为第 0 天。星图左东右西，纵向放大，灰蓝色星点作参照。实际逆行的日期与轨迹每次不同。',
              'Circular model, day 0 at opposition. East is left and latitude is exaggerated. The background stars are illustrative. Real dates and paths vary.',
            )
          }}
        </p>
        <div class="compare">
          <div>
            <h3>{{ tr('地心说怎样解释？', 'Geocentric explanation') }}</h3>
            <p>
              {{
                tr(
                  '地球不动，P 沿金色均轮前进。火星走到绿色本轮靠近地球的一侧时，反向的横向分量占了上风，地球到火星的视线开始向西转。',
                  'Earth stays fixed while P follows the gold deferent. On the near side of the green epicycle, the backward component dominates and the sightline swings west.',
                )
              }}
            </p>
          </div>
          <div>
            <h3>{{ tr('日心说怎样解释？', 'Heliocentric explanation') }}</h3>
            <p>
              {{
                tr(
                  '地球在内圈跑得快，从火星旁边超了过去。冲日当天，太阳、地球、火星依次排成一线。即使两颗行星始终向前公转，火星也会在背景恒星间短暂后退。',
                  'Faster Earth overtakes Mars on the inside. At opposition Earth lies between the Sun and Mars. Both planets keep orbiting forward while Mars briefly appears to drift backward.',
                )
              }}
            </p>
          </div>
        </div>
        <p class="insight">
          {{
            tr(
              '两次“留”标出视黄经改变方向的时刻。试着关掉轨迹，只用恒星作参照，你能找到这两个转折点吗？',
              'At each station the apparent longitude changes direction. Hide the trails and try to spot both turns using only the stars.',
            )
          }}
        </p>
        <details>
          <summary>{{ tr('为什么两种模型共用一张星图？', 'Why do both models give the same sky?') }}</summary>
          <p>
            {{
              tr(
                '在日心图里，从地球指向火星的向量等于太阳到火星的向量减去太阳到地球的向量。把地球移到原点，第一段就成了均轮半径，第二段反向后成了本轮半径。两图中白线的方向完全相同，所以从地球看见的火星也落在同一个位置。',
                'The Earth-to-Mars vector equals the Sun-to-Mars vector minus the Sun-to-Earth vector. Put Earth at the origin. The first vector now traces the deferent and the reversed second vector traces the epicycle. Both sightlines therefore point to the same place in the sky.',
              )
            }}
          </p>
          <p>
            {{
              tr(
                '这里用简化圆轨道作几何对照，省略偏心圆和等距点。地球和火星的周期约为 365.26 天和 686.98 天，轨道半径比为 1∶1.524。假设火星轨道倾斜 1.85°，冲日恰逢升交点。下图横轴是相对冲日方向的黄经，纵向是放大显示的黄纬，点迹间隔 10 天。恒星仅作示意。实际每次逆行的形状、日期和时长都会变化。',
                'This circular comparison omits the eccentric and equant. Periods are 365.26 and 686.98 days, radii 1 and 1.524 AU. Mars is inclined by 1.85° with opposition at its ascending node. The chart shows longitude relative to opposition and exaggerated latitude. Dots are ten days apart. Stars are illustrative. Real tracks, dates and durations vary.',
              )
            }}
          </p>
        </details>
      </div>
    </section>
    <section id="objections">
      <div class="container">
        <p class="era">
          <i>04</i>
          {{ tr('站在当时的地面上', 'Through a sixteenth-century observer’s eyes') }}
        </p>
        <h2>{{ tr('为什么日心说没有立刻胜出？', 'Why was heliocentrism hard to accept?') }}</h2>
        <p class="explain lead">
          {{
            tr(
              '你已经看到两种模型能画出同一条逆行轨迹。哥白尼还保留了圆和本轮，早期预测也没有明显胜过旧表。除了宗教和哲学上的分歧，还有两个可以亲手检验的问题。',
              'Both models reproduced the same apparent reversal. Copernicus still used circles and epicycles, and his early predictions were not clearly better than older tables. Two practical objections mattered alongside religious and philosophical disputes.',
            )
          }}
        </p>
        <ObserverExperiments />
        <p class="insight">
          {{
            tr(
              '抛球说明人可以察觉不到共同运动，视差实验说明位移可能小到测不出。两者都给地球运动留下了可能，但哪一个能证明地球确实在动？',
              'A shared motion can go unnoticed. A shift can be too small to measure. Both leave room for a moving Earth, but does either prove it moves?',
            )
          }}
        </p>
      </div>
    </section>
    <section id="models">
      <div class="container options">
        <div>
          <p class="era">
            <i>05</i>
            {{ tr('其他宇宙模型', 'Other models') }}
          </p>
          <h2>{{ tr('天一定有个中心吗？', 'Does the sky need a center?') }}</h2>
          <p class="explain">
            {{
              tr(
                '有人让地球绕着看不见的火运行，有人让地球只自转、不公转。中国古人也争论过，天像一顶盖笠，像一个包围大地的球，还是根本没有实体？',
                'Some made Earth orbit an unseen fire. Others let it spin in place. In China scholars debated whether the heavens were a canopy, a sphere enclosing Earth or open space with no solid shell.',
              )
            }}
          </p>
          <RouterLink class="action" :to="{ name: 'space-models' }">
            {{ tr('对照八种宇宙模型', 'Compare eight models') }}　→
          </RouterLink>
        </div>
        <svg viewBox="0 0 400 164" aria-hidden="true" stroke="#dbb979" fill="none">
          <g
            v-for="(name, n) in tr(['盖天', '浑天', '宣夜'], ['Canopy', 'Sphere', 'Open sky'])"
            :key="name"
            :transform="'translate(' + (68 + n * 132) + ' 66)'"
          >
            <path v-if="n === 0" d="M-56 12Q0 -78 56 12M-55 22H55M-40 -8Q0 4 40 -8" />
            <g v-if="n === 1">
              <circle r="48" />
              <ellipse rx="48" ry="14" />
              <ellipse rx="18" ry="48" transform="rotate(35)" />
            </g>
            <g v-if="n === 2">
              <circle
                v-for="k in 21"
                :key="k"
                :cx="((k * 37) % 98) - 49"
                :cy="((k * k * 15) % 84) - 40"
                :r="(k % 3) + 0.6"
                fill="#dfbc88"
                stroke="none"
              />
            </g>
            <text y="80" fill="#c5d5e6" stroke="none" text-anchor="middle" font-size="15">{{ name }}</text>
          </g>
        </svg>
      </div>
    </section>
    <section id="tycho">
      <div class="container">
        <OrbitStage
          scene="tycho"
          :description="
            tr(
              '地球静止，月球和太阳绕地球，水金火木土五颗行星绕太阳。可切换为固定太阳。',
              'Earth is fixed. The Moon and Sun circle Earth, and the five other planets circle the Sun. Switch to a Sun-centered view.',
            )
          "
        >
          <p class="era">
            <i>06</i>
            {{ tr('第谷体系 · 1588 年', 'Tycho Brahe · 1588') }}
          </p>
          <h2>{{ tr('让太阳带着行星走', 'The Sun carries the planets') }}</h2>
          <p class="explain">
            {{
              tr(
                '第谷·布拉赫保留了静止的地球，让月球和太阳绕地球转，同时让水星、金星、火星、木星和土星都绕太阳转。他既能解释火星逆行，又不必预期会看到恒星周年视差。',
                'Tycho Brahe kept Earth at rest. The Moon and Sun circle Earth, while Mercury, Venus, Mars, Jupiter and Saturn circle the Sun. He could explain retrograde Mars without predicting annual stellar parallax.',
              )
            }}
          </p>
          <p class="explain">
            {{
              tr(
                '暂停动画，在“固定地球”和“固定太阳”之间切换。白色虚线从地球指向火星。图上的中心变了，视线的方向变了吗？',
                'Pause and switch between fixing Earth and fixing the Sun. Does the dashed line from Earth to Mars change direction when you change the origin?',
              )
            }}
          </p>
        </OrbitStage>
        <p class="insight">
          {{
            tr(
              '在这组简化轨道里，平移原点就能保留地球上看到的行星方向。要判断谁真的在运动，还得找行星位置以外的证据。',
              'Translating the origin preserves the directions of the planets seen from Earth. To decide what moves, look beyond planetary positions.',
            )
          }}
        </p>
      </div>
    </section>
    <section id="debate">
      <div class="container">
        <p class="era">
          <i>07</i>
          {{ tr('观测与定律', 'Observations and laws') }}
        </p>
        <h2>{{ tr('哪一条证据能区分它们？', 'Which observations decide the question?') }}</h2>
        <p class="explain lead">
          {{
            tr(
              '先猜一猜，看到金星也有盈亏，能否证明地球绕日公转？沿时间线查看每次发现，分清它排除了什么，又留下了什么。',
              'If Venus shows phases, does Earth have to orbit the Sun? Follow the evidence to see which models each discovery could distinguish.',
            )
          }}
        </p>
        <DebateTimeline />
        <p class="insight">
          {{
            tr(
              '回到开头的问题。地球既自转又公转，天空和地面遵循相同的引力规律。太阳在太阳系中占主导地位，宇宙却没有一个必须放置太阳的中心。',
              'Earth both spins and orbits. Gravity acts on the ground and in the heavens alike. The Sun dominates our planetary system, but need not be the center of the universe.',
            )
          }}
        </p>
        <div class="topics">
          <RouterLink :to="{ name: 'space-how-it-works', hash: '#precision' }">
            {{ tr('火星的 8 角分', 'Eight arcminutes') }}
          </RouterLink>
          <RouterLink :to="{ name: 'space-how-it-works', hash: '#kepler' }">
            {{ tr('演示开普勒三定律', 'Explore Kepler’s laws') }}
          </RouterLink>
          <RouterLink :to="{ name: 'space-how-it-works', hash: '#gravity' }">
            {{ tr('引力与轨道', 'Gravity and orbits') }}
          </RouterLink>
        </div>
      </div>
    </section>
    <div class="container end">
      <details :open="reading" @toggle="reading = $event.target.open">
        <summary>
          {{ tr('延伸阅读 · 从第谷的火星观测到开普勒定律与引力', 'Further reading · Tycho, Kepler and gravity') }}
        </summary>
        <OrbitReading v-if="reading" @vue:mounted="revealChapter" />
      </details>
      <details>
        <summary>{{ tr('资料与图像来源', 'References and images') }}</summary>
        <ul>
          <li><a href="https://www.shidianguji.com/book/HY0570/chapter/1kob5lskrckz8">屈原《天问》 ↗</a></li>
          <li><a href="https://galileo.library.rice.edu/sci/brahe.html">Rice University · Tycho Brahe ↗</a></li>
          <li>
            <a href="https://science.nasa.gov/solar-system/orbits-and-keplers-laws/">
              NASA · Orbits and Kepler’s Laws ↗
            </a>
          </li>
          <li>
            <a
              href="https://sci.esa.int/documents/33580/36006/1567260353925-ESA_Gaia_DR2_MediaKit_23042018.pdf#page=36"
            >
              ESA · Gaia / Stellar parallax ↗
            </a>
          </li>
          <li>
            <a href="https://adsabs.harvard.edu/pdf/2011IAUS..260..172G#page=7">
              IAU · Galileo and the phases of Venus ↗
            </a>
          </li>
          <li>{{ tr('天球古图及地心层次示意图选自课程讲义。', 'Sphere illustrations from the course notes.') }}</li>
          <li>
            <a href="https://galileo.library.rice.edu/sci/theories/ptolemaic_system.html">
              Rice University · The Ptolemaic System ↗
            </a>
          </li>
          <li>
            <a href="https://galileo.library.rice.edu/sci/theories/copernican_system.html">
              Rice University · The Copernican System ↗
            </a>
          </li>
          <li>
            <a href="https://farside.ph.utexas.edu/books/Syntaxis/Almagest/node3.html">
              University of Texas · Ptolemy’s Model of the Solar System ↗
            </a>
          </li>
          <li>
            <a href="https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/">
              NASA · Basics of Space Flight ↗
            </a>
          </li>
          <li>
            <a href="https://home.ifa.hawaii.edu/users/barnes/ASTR110L_F03/marsmotion.html">
              University of Hawaiʻi · Motions of Mars ↗
            </a>
          </li>
          <li>
            Andreas Cellarius · Harmonia Macrocosmica (1661) ·
            <a
              href="https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Hypothesis_Ptolemaica.jpg"
            >
              Ptolemaica ↗
            </a>
            /
            <a
              href="https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Scenographia_Systematis_Copernicani.jpg"
            >
              Copernicani ↗
            </a>
          </li>
          <li>NASA · Apollo 17 / Viking 1 / GSFC Solar Dynamics Observatory</li>
        </ul>
      </details>
      <div class="topics">
        <RouterLink :to="{ name: 'space-planets' }">{{ tr('认识太阳系中的星球', 'Meet the planets') }} →</RouterLink>
        <RouterLink :to="{ name: 'space-solar-viewer' }">{{ tr('进入三维太阳系', '3D solar system') }} →</RouterLink>
        <RouterLink :to="{ name: 'space-achievements' }">
          {{ tr('从飞行到深空探测', 'From flight to deep space') }} →
        </RouterLink>
      </div>
      <div class="links">
        <RouterLink class="back" to="/discover/space#space-observations">←　{{ i18n.t('cosmos.skyTitle') }}</RouterLink>
        <a href="#atlas">{{ tr('回到顶部', 'Back to top') }} ↑</a>
      </div>
    </div>
    <dialog ref="dialog" aria-labelledby="plate-title" @click.self="dialog.close()" @close="selected = ''">
      <template v-if="selected">
        <div class="links">
          <strong id="plate-title">
            {{ illustrations[selected]?.title ?? local(historyImages[selected].caption) }}
          </strong>
          <button type="button" @click="dialog.close()">{{ tr('关闭', 'Close') }} ×</button>
        </div>
        <img v-if="illustrations[selected]" :src="illustrations[selected].src" :alt="illustrations[selected].alt" />
        <ResponsiveImage
          v-else
          v-bind="plate(selected)"
          sizes="min(94vw, 1100px)"
          :alt="local(historyImages[selected].alt)"
        />
        <small>
          {{ illustrations[selected] ? illustrations[selected].credit : local(historyImages[selected].credit) }}
        </small>
      </template>
    </dialog>
  </article>
</template>

<style scoped>
.atlas {
  --brass: #ebc489;
  --muted: #a4b7c9;
  background: radial-gradient(ellipse 65% 460px at 80% 0%, #122339, transparent), #060d17;
  color: #f8f4e9;
}
.progress {
  position: fixed;
  top: var(--header-height);
  z-index: 10;
  inset-inline: 0;
  height: 2px;
}
.progress span {
  display: block;
  background: var(--brass);
  height: 100%;
  transform: scaleX(0);
  transform-origin: left;
}
.intro {
  padding-top: 12px;
}
.cover,
.boundary,
.observation,
.options {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(32px, 6vw, 84px);
}
.cover {
  padding: 16px 0 36px;
}
.cover h1 {
  margin: 16px 0 32px;
  font-size: clamp(40px, 5vw, 66px);
}
.cover blockquote {
  margin: 0 0 22px;
  padding-left: 22px;
  border-left: 2px solid var(--brass);
  font: 600 clamp(22px, 2.45vw, 36px) / 1.6 var(--font-serif-cn);
  color: #efd5a9;
  letter-spacing: 0.04em;
}
.cover cite {
  display: block;
  margin-top: 8px;
  font: 14px/1.5 var(--font-sans);
  color: var(--muted);
}
.cover .explain {
  max-width: 31em;
  text-wrap: balance;
}
.engraving,
.boundary button,
.observation button {
  display: block;
  cursor: zoom-in;
  background: transparent;
  border: 0;
  padding: 0;
}
.engraving {
  width: 94%;
  position: relative;
  justify-self: center;
  max-width: 440px;
  border-radius: 50%;
  padding: 10px;
  border: 1px solid #c69c6699;
  box-shadow: 0 0 110px #bd945621;
}
.engraving::after {
  content: '';
  position: absolute;
  inset: -6px;
  border: 1px dashed #dbb47475;
  border-radius: 50%;
}
.engraving img,
.boundary img,
.observation img {
  width: 100%;
  height: auto;
}
.engraving img {
  border-radius: 50%;
  filter: sepia(0.44) contrast(1.12);
}
.opening {
  font: 600 clamp(23px, 2.2vw, 32px) / 1.45 var(--font-display);
  margin-bottom: 8px;
}
.intro nav {
  justify-content: space-between;
  column-gap: 14px;
}
.intro nav a:last-child {
  margin-left: 0;
}
.boundary {
  grid-template-columns: minmax(120px, 240px) 1fr;
  margin: 36px auto 0;
  max-width: 990px;
  border-top: 1px solid var(--rule);
  padding-top: 36px;
}
.boundary img {
  border-radius: 50%;
}
.observation {
  padding-block: clamp(40px, 6vw, 90px);
  scroll-margin-top: var(--header-height);
  grid-template-columns: 1fr 1fr;
}
.observation figure {
  margin: 0;
}
.observation figcaption {
  font-size: 13px;
  color: var(--muted);
  text-align: right;
  margin-top: 8px;
}
.action,
.topics a {
  display: inline-flex;
  align-items: center;
  color: var(--brass);
  min-height: 46px;
  border-bottom: 1px solid currentColor;
}
.action {
  margin-top: 12px;
}
.topics {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 30px;
  padding: 0 0 32px;
}
#tycho .insight {
  margin: 36px auto 0;
}
#tycho,
#objections {
  background: #080f1b;
}
#mars {
  padding-bottom: 30px;
}
.end .topics {
  margin-top: 32px;
}
@media (max-width: 760px) {
  .cover,
  .boundary,
  .observation,
  .options {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
  .cover {
    grid-template-columns: minmax(0, 1fr) 24%;
    gap: 16px 10px;
    padding-bottom: 22px;
  }
  .cover > div {
    display: contents;
  }
  .cover .era,
  .cover h1,
  .cover .explain {
    grid-column: 1/-1;
  }
  .cover .engraving {
    grid-column: 2;
    grid-row: 3;
    width: 90%;
    padding: 2px;
  }
  .cover blockquote {
    font-size: clamp(16px, 5.2vw, 28px);
    padding-left: 10px;
    margin: 0;
    letter-spacing: 0;
  }
  .cover h1 {
    font-size: clamp(34px, 9vw, 48px);
    margin: 0;
  }
  .boundary button {
    width: 190px;
    justify-self: center;
  }
  .intro nav {
    justify-content: flex-start;
  }
  .options svg {
    max-width: 420px;
  }
}
.back,
.links a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 14px;
  color: var(--muted);
}
h1 {
  font-size: clamp(42px, 5vw, 72px);
  margin: 10px 0 16px;
  letter-spacing: 0.01em;
}
.intro > p:not(.opening),
.explain,
.compare p,
details > p {
  font-size: clamp(16px, 1.3vw, 18px);
  line-height: 1.9;
  color: #c9d6e3;
}
nav {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0 clamp(15px, 3vw, 44px);
  margin-top: 24px;
  border-top: 1px solid var(--rule);
}
nav a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 60px;
  font-size: 15px;
}
nav a:last-child {
  margin-left: auto;
  color: #ffa98c;
}
i {
  font: italic 600 22px var(--font-display);
  color: var(--brass);
}
a:hover,
summary:hover {
  color: var(--brass);
  text-decoration: underline;
  text-underline-offset: 5px;
}
section {
  border-top: 1px solid var(--rule);
  padding-block: clamp(44px, 5vw, 80px);
  scroll-margin-top: var(--header-height);
}
#geo {
  padding-top: 16px;
}
#epicycle,
#helio {
  background: #080f1b;
}
#epicycle :deep(.copy),
#helio :deep(.copy) {
  order: 1;
}
#epicycle :deep(.stage),
#helio :deep(.stage) {
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
}
.era {
  display: flex;
  align-items: center;
  gap: 14px;
  font: 500 13px var(--font-sans);
  letter-spacing: 0.12em;
  color: var(--brass);
}
.era i {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 30px;
}
.era i::after {
  content: '';
  width: 46px;
  height: 1px;
  background: var(--brass);
}
h2 {
  margin: 16px 0 18px;
  font-size: clamp(30px, 3.1vw, 46px);
  line-height: 1.24;
}
.explain + .explain,
details > p {
  margin-top: 14px;
}
.note {
  margin-top: 12px;
  color: var(--muted);
  font-size: 14px;
}
.plate {
  display: flex;
  width: 100%;
  text-align: left;
  gap: 20px;
  align-items: center;
  background: none;
  border: none;
  padding: 0;
  cursor: zoom-in;
}
.plate :deep(img) {
  width: min(34%, 144px);
  height: auto;
  flex: none;
  box-shadow: 0 6px 24px #0004;
}
.plate:hover :deep(img) {
  outline: 1px solid var(--brass);
  outline-offset: 4px;
}
.plate span {
  font: 600 20px/1.2 var(--font-display);
}
.plate small,
.plate b {
  display: block;
  font: 400 13px/1.6 var(--font-sans);
  color: var(--muted);
  margin-top: 6px;
}
.plate b {
  color: var(--brass);
  margin-top: 12px;
}
#mars {
  padding-bottom: 10px;
}
.lead {
  max-width: 47em;
}
.key {
  display: flex;
  gap: 10px 20px;
  flex-wrap: wrap;
  font-size: 14px;
  margin: 22px 0 12px;
}
.key span:first-child {
  color: #84ccff;
}
.key span:nth-child(2) {
  color: #ff8e6c;
}
.key span:nth-child(3) {
  color: var(--brass);
}
.compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5vw;
  margin-block: 42px 32px;
}
h3 {
  margin-bottom: 12px;
  font-size: 26px;
}
.insight {
  margin-bottom: 32px;
  padding-left: 20px;
  border-left: 2px solid var(--brass);
  color: var(--brass);
  font-size: 18px;
}
details {
  border-top: 1px solid var(--rule);
  padding-block: 8px;
}
details > p {
  max-width: 50em;
}
summary {
  cursor: pointer;
  padding-block: 14px;
}
.end {
  padding-bottom: 70px;
  font-size: 16px;
}
ul {
  font-size: 14px;
  color: var(--muted);
  line-height: 2;
  padding-left: 22px;
}
.links {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
dialog {
  background: #0a1423;
  color: var(--ink);
  border: 1px solid var(--rule);
  max-width: min(96vw, 1100px);
  padding: 0 14px 10px;
}
dialog::backdrop {
  background: #000d;
}
dialog :deep(img) {
  max-height: 77dvh;
  width: auto;
  height: auto;
  margin: 0 auto 8px;
  object-fit: contain;
}
dialog button {
  cursor: pointer;
  min-height: 48px;
  border: 0;
  background: none;
  color: var(--brass);
  white-space: nowrap;
}
dialog small {
  color: var(--muted);
}

@media (max-width: 860px) {
  #epicycle :deep(.stage),
  #helio :deep(.stage),
  .compare {
    grid-template-columns: minmax(0, 1fr);
  }
  #epicycle :deep(.copy),
  #helio :deep(.copy) {
    order: 0;
  }
  nav a:last-child {
    margin-left: 0;
  }
  nav a {
    min-height: 44px;
    font-size: 14px;
    gap: 5px;
  }
  nav {
    margin-top: 16px;
    padding-block: 6px;
  }
  .intro {
    padding-top: 10px;
  }
  h1 {
    font-size: clamp(32px, 9vw, 52px);
  }
  .plate {
    margin-top: 14px;
  }
  .plate :deep(img) {
    width: 102px;
  }
  .plate span {
    font-size: 17px;
  }
  .plate small,
  .plate b {
    margin-top: 3px;
  }
  .era i {
    font-size: 25px;
  }
  .compare {
    gap: 22px;
    margin-top: 24px;
  }
}
@media (max-width: 560px) {
  .intro p {
    line-height: 1.65;
  }
  nav {
    padding-block: 2px;
  }
  .era i {
    font-size: 22px;
  }
  h2 {
    margin: 8px 0 12px;
    font-size: 26px;
  }
  .explain {
    line-height: 1.7;
  }
  .key {
    font-size: 13px;
    gap: 6px 14px;
  }
}
</style>
