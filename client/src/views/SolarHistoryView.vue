<script setup>
import { computed, defineAsyncComponent, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue';
import DebateTimeline from '@/components/DebateTimeline.vue';
import '@/styles/orbit-type.css';
import ObserverExperiments from '@/components/ObserverExperiments.vue';
import VenusPhases from '@/components/VenusPhases.vue';
import globe from '@/assets/ptolemy-globe.webp';
import globePreview from '@/assets/ptolemy-globe-preview.webp';
import plan from '@/assets/copernicus-plan.webp';
import planPreview from '@/assets/copernicus-plan-preview.webp';
import tychoDetail from '@/assets/tycho-detail.webp';
import tychoDetailPreview from '@/assets/tycho-detail-preview.webp';
import nova from '@/assets/tycho-nova.webp';
import moonPage from '@/assets/galileo-moon.webp';
import moonPagePreview from '@/assets/galileo-moon-preview.webp';
import principia from '@/assets/newton-principia.webp';
import principiaPreview from '@/assets/newton-principia-preview.webp';
import OrbitLaws from '@/components/OrbitLaws.vue';
import phases from '@/assets/venus-phases.webp';
import moons from '@/assets/jupiter-moons.webp';
import spheres from '@/assets/celestial-spheres.webp';
import order from '@/assets/geocentric-order.webp';
import photo from '@/assets/mars-tezel.webp';
import { useRoute } from 'vue-router';
import { useI18n } from '@/stores/i18n';
import { plateImage, solarSystemGuideImage } from '@/data/cosmos';
import { historyImages } from '@/data/history-images';
import ResponsiveImage from '@/components/ResponsiveImage.vue';
import OrbitStage from '@/components/OrbitStage.vue';

const i18n = useI18n();
const tr = (zh, en) => (i18n.isEn ? en : zh);
const local = (obj) => tr(obj.zh, obj.en);
const reading = ref(false);
const prediction = ref('');
const choices = computed(() => [
  ['geo', tr('地球静止', 'At rest'), tr('太阳每天东升西落，脚下的大地却感觉不到在动。', 'The Sun crosses the sky while the ground feels still.')],
  ['helio', tr('地球在动', 'Moving'), tr('如果地球在转，整片天空也会看起来在转。', 'If Earth spins, the whole sky will seem to turn.')],
  ['unsure', tr('还说不准', 'Undecided'), tr('两种说法都能解释日出。再看看火星吧。', 'Both explain sunrise. What about Mars?')],
]);
const guess = computed(() => choices.value.find(([key]) => key === prediction.value));
const marked = ref({ nova: false, moon: false });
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
const systems = computed(() => [
  {
    id: 'geo',
    plate: 'ptolemaic', refNo: 1,
    name: tr('地心说', 'Geocentrism'),
    era: tr('托勒密 · 公元 2 世纪', 'Ptolemy · 2nd century CE'),
    text: tr(
      '《天文学大成》把球形的地球置于宇宙中央。地球静止，日月和行星绕它运行，天球每天旋转一周。',
      'In the Almagest, a spherical Earth stands still at the center. The Sun, Moon and planets orbit Earth, and the heavens turn once a day.',
    ),
    more: tr(
      '在亚里士多德的自然哲学中，重物趋向宇宙中心，苹果落地和大地聚成球形便有了共同解释。月球以下的万物有生有灭，月球及其以外的天体则被认为永恒、完美，适合做匀速圆周运动。',
      'In Aristotle’s physics heavy matter sought the center of the cosmos. That explained both a falling apple and a spherical Earth. Things below the Moon changed and decayed, while the heavens from the Moon outward were considered perfect and eternal, suited to uniform circular motion.',
    ),
    description: tr(
      '由地球向外依次为月球、水星、金星、太阳、火星、木星、土星和恒星天。',
      'From Earth outward: Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn and the fixed stars.',
    ),
  },
  {
    id: 'helio',
    plate: 'copernican', refNo: 2,
    name: tr('日心说', 'Heliocentrism'),
    era: tr('哥白尼 · 1543 年', 'Copernicus · 1543'),
    text: tr(
      '《天体运行论》把地球列为行星。地球每天自转，每年绕太阳一周，月球则绕着地球转。',
      'In On the Revolutions, Earth became a planet. It spins daily and orbits the Sun yearly, carrying the Moon with it.',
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
    id: 'tycho', refNo: 4,
    name: tr('第谷体系', 'Tychonic system'),
    era: tr('第谷·布拉赫 · 1588 年', 'Tycho Brahe · 1588'),
    text: tr('地球静止。太阳和月球绕地球运行，其他五颗已知行星围绕太阳运行。',
      'The Sun and Moon circle a stationary Earth. The other five known planets orbit the Sun.'),
    description: tr('对照固定地球与固定太阳的两种视角。', 'Compare Earth-centered and Sun-centered views.'),
  },
]);
const mechanisms = computed(() => [
  {
    id: 'epicycle',
    name: tr('本轮与均轮', 'Epicycles'),
    title: tr('小圆怎样走出回环？', 'How can circles make loops?'),
    text: tr(
      '金色大圆是均轮。P 沿大圆走，火星绕着 P 走小圆，叫本轮。',
      'P moves along the gold deferent. Mars circles P on a smaller epicycle.',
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
      '转速比设为 4∶1，便于看清回环。',
      'A 4:1 speed ratio highlights the loops.',
    ),
  },
  {
    id: 'equant',
    name: tr('偏心圆与等距点', 'The equant'),
    title: tr('从哪里看才匀速？', 'Uniform from which point?'),
    text: tr(
      '火星顺行时也有快慢。把圆心 O 移离地球 E。从等距点 Q 看，P 每次转过 30°。从地球看呢？',
      'Even direct motion varies in speed. Offset the center O from Earth E. P sweeps 30° at a time as seen from Q. What does Earth see?',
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
      '金点等时取样，空心点是下一步。',
      'Gold dots mark equal times. The open dot marks the next step.',
    ),
  },
]);
const plate = (key) => {
  const { src, width, height } = historyImages[key];
  return plateImage(src, width, height);
};
// 目录与正文共用课件第一篇章的顺序。
const chapters = computed(() => {
  const [geo, helio, tycho] = systems.value;
  return [
    { id: 'atlas', name: tr('天问', 'Questions of Heaven') },
    geo,
    helio,
    { id: 'retrograde', name: tr('火星逆行', 'Retrograde Mars') },
    { id: 'objections', name: tr('日心说的争议', 'Objections to heliocentrism') },
    { id: 'models', name: tr('其他宇宙模型', 'Other models') },
    tycho,
    { id: 'galileo', name: tr('观测带来的发现', 'New observations') },
    { id: 'debate', name: tr('开普勒三定律', 'Kepler’s laws') },
    { id: 'newton', name: tr('万有引力', 'Universal gravitation') },
    { id: 'solar-tour', name: tr('回看太阳系', 'The solar system today') },
    { id: 'related', name: tr('延伸阅读', 'Further reading') },
    { id: 'references', name: tr('参考资料', 'References') },
  ];
});
const active = ref('atlas');
const tocOpen = ref(false);
const number = i => String(i).padStart(2, '0');
let sections = [];
function trackChapter() {
  const threshold = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) + 36;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  // 短章节靠近页底时，滚动可能在标题到达页首前停止。
  if (atEnd) {
    const requested = sections.find(el => '#' + el.id === route.hash && el.getBoundingClientRect().top >= threshold - 30);
    active.value = requested?.id || 'references';
    return;
  }
  // 章节按文档顺序排列，二分查找已越过页头的最后一个标题。
  let low = 0, high = sections.length;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (sections[mid].getBoundingClientRect().top <= threshold) low = mid + 1;
    else high = mid;
  }
  active.value = sections[low - 1]?.id ?? 'atlas';
}
onMounted(() => {
  sections = chapters.value.map(({ id }) => document.getElementById(id));
  revealTarget(route.hash);
  window.addEventListener('scroll', trackChapter, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener('scroll', trackChapter));

function revealTarget(hash) {
  const id = hash.slice(1);
  const panel = document.getElementById(id);
  if (panel?.tagName === 'DETAILS') panel.open = true;
  trackChapter();
}
watch(() => route.hash, revealTarget, { flush: 'post' });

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
  geo: {
    src: globePreview, original: globe,
    title: tr('地心宇宙图', 'Earth-centered cosmos'),
    alt: tr('球形地球位于天球中央，各层轨道依次向外展开。', 'A spherical Earth sits inside nested celestial orbits.'),
  },
  helio: {
    src: planPreview, original: plan,
    title: tr('哥白尼的行星次序图', 'Copernican order of the planets'),
    alt: tr('太阳在中央，地球在第三圈，月球绕地球转。', 'Earth occupies the third orbit around the Sun and has its own Moon.'),
  },
  nova: {
    src: nova,
    title: tr('第谷的仙后座星图', 'Tycho’s map of Cassiopeia'),
    alt: tr('星图上方标记 I 的亮星是 1572 年出现的超新星。', 'The star marked I near the top is the supernova of 1572.'),
  },
  moon: {
    src: moonPagePreview, original: moonPage,
    title: tr('伽利略《星际信使》中的月面图', 'Galileo’s lunar drawings in Sidereus Nuncius'),
    alt: tr('两幅月面图上，明暗交界处起伏不平，暗处可见亮点。', 'Two drawings show a jagged lunar terminator and bright peaks in shadow.'),
  },
  principia: {
    src: principiaPreview, original: principia,
    title: tr('牛顿《自然哲学的数学原理》扉页', 'Title page of Newton’s Principia'),
    alt: tr('1687 年在伦敦出版的拉丁文版《自然哲学的数学原理》。', 'Latin edition of the Principia published in London in 1687.'),
  },
  tycho: {
    src: tychoDetailPreview, original: tychoDetail,
    title: tr('第谷体系图版', 'The Tychonic system'),
    alt: tr('地球居中，太阳带着五颗行星环绕地球。', 'The Sun carries the five planets around a central Earth.'),
  },
  venus: {
    src: phases,
    title: tr('金星的盈亏与视直径', 'Phases and apparent size of Venus'),
    alt: tr('从左到右，金星的亮面比例逐渐增大，视直径逐渐缩小。', 'From left to right, more of Venus is lit as its apparent diameter shrinks.'),
  },
  jupiter: {
    src: moons,
    title: tr('木星和卫星的六幅观测示意图', 'Six views of Jupiter and its moons'),
    alt: tr('编号一到六的图中，亮点在木星两侧的位置和可见数量发生变化。', 'Across six numbered drawings, the dots change position and number on either side of Jupiter.'),
  },
  photo: {
    src: photo,
    title: tr('火星逆行', 'Retrograde Mars'),
    alt: tr('多晚合成照片中，火星相对恒星画出折返的 Z 形。', 'A composite shows Mars zigzagging among the stars.'),
    credit: '© Tunc Tezel · 2022–2023',
  },
}));
const observations = computed(() => [
  {
    id: 'nova', year: '1572',
    title: tr('第谷的超新星', 'Tycho’s supernova'),
    cue: tr('标出仙后座的新星', 'Locate the new star'),
    text: tr('第谷测不出这颗超新星的日周视差，推断它比月球远。月球之外的天界也会改变。',
      'Tycho found no measurable daily parallax and placed the star beyond the Moon. Even the distant heavens could change.'),
  },
  {
    id: 'moon', year: '1609',
    title: tr('伽利略的月面观测', 'Galileo’s lunar observations'),
    cue: tr('标出月面的明暗交界', 'Locate the lunar terminator'),
    text: tr('明暗交界线参差不齐，暗处还有亮点。伽利略推断，月球也有山峰和洼地。',
      'A jagged boundary and points of light in shadow suggested mountains and valleys to Galileo.'),
  },
]);
const selected = ref('');
const dialog = ref(null);
const zoomed = ref(false);
const traceMars = ref(false);
async function enlarge(key) {
  zoomed.value = false;
  selected.value = key;
  await nextTick();
  dialog.value.showModal();
}
</script>

<template>
  <div class="atlas" id="atlas">
    <header class="container intro">
      <RouterLink class="back" to="/discover/space#space-observations">←　{{ i18n.t('cosmos.skyTitle') }}</RouterLink>
      <div class="cover">
        <ResponsiveImage v-bind="solarSystemGuideImage" class="sky" fetchpriority="high"
          sizes="(max-width: 760px) 100vw, (max-width: 1280px) 65vw, 820px"
          :alt="tr('太阳与八颗行星的轨道示意图', 'Illustration of the Sun and eight planetary orbits')" />
        <div class="headline">
          <RouterLink class="era" to="/discover/space#space-solar-system">{{ tr('第一篇', 'Part 1') }} · {{ i18n.t('cosmos.courseSolar') }}</RouterLink>
          <h1>{{ i18n.t('cosmos.sky.solarSystem.title') }}</h1>
          <blockquote lang="zh-CN">
            天何所沓？十二焉分？<br />日月安属？列星安陈？
            <cite>{{ tr('屈原《天问》', 'Qu Yuan, Questions of Heaven') }}</cite>
          </blockquote>
          <p class="opening" id="vote-title">{{ tr('回到 1543 年，你相信地球在动吗？', 'It’s 1543. Do you think Earth moves?') }}</p>
          <div class="choices" role="group" aria-labelledby="vote-title">
            <button v-for="[key, name] in choices" :key="key" type="button"
              :aria-pressed="prediction === key" @click="prediction = key">{{ name }}</button>
          </div>
          <p class="reason" aria-live="polite">{{ guess?.[2] }}</p>
        </div>
      </div>
    </header>
    <div class="layout">
      <aside class="index">
        <button type="button" class="toc-toggle" aria-controls="chapter-list" :aria-expanded="tocOpen" @click="tocOpen = !tocOpen">
          {{ tr('目录', 'Contents') }} <span>{{ tocOpen ? '−' : '+' }}</span>
        </button>
        <strong>{{ tr('目录', 'Contents') }}</strong>
        <nav id="chapter-list" :class="{ expanded: tocOpen }" :aria-label="i18n.t('cosmos.history.contents')">
          <a v-for="({ id, name }, i) in chapters" :key="id" :href="'#' + id"
            :aria-current="active === id ? 'location' : undefined" @click="tocOpen = false">
            <span>{{ i ? number(i) : '✦' }}</span>{{ name }}
          </a>
        </nav>
      </aside>

      <article>
        <section v-for="(chapter, i) in chapters.slice(1)" :key="chapter.id" :id="chapter.id">
          <h2><span>{{ number(i + 1) }}</span>{{ chapter.name }}</h2>

          <template v-if="chapter.era">
            <OrbitStage :scene="chapter.id" :description="chapter.description">
              <p class="era">{{ chapter.era }} <sup><a :href="'#ref-' + chapter.id">[{{ chapter.refNo }}]</a></sup></p>
              <p>{{ chapter.text }}</p>
              <template #plate>
                <figure class="archive">
                  <button type="button" @click="enlarge(chapter.id)">
                    <ResponsiveImage :src="illustrations[chapter.id].src" :alt="illustrations[chapter.id].alt" loading="lazy" decoding="async" />
                  </button>
                  <figcaption>
                    {{ illustrations[chapter.id].title }}
                    <button v-if="chapter.plate" class="compare" type="button" @click="enlarge(chapter.plate)">
                      {{ tr('对照 1661 年版画', 'Compare the 1661 engraving') }} ⤢
                    </button>
                  </figcaption>
                </figure>
              </template>
            </OrbitStage>
            <details v-if="chapter.id !== 'tycho'">
              <summary>{{ chapter.id === 'geo' ? tr('古人怎样划分天上与人间？', 'How were the heavens divided?') : tr('昼夜和四季从何而来？', 'What causes day and night and the seasons?') }}</summary>
              <p>{{ chapter.more }}</p>
              <div v-if="chapter.id === 'geo'" class="plates">
                <figure v-for="key in ['spheres', 'order']" :key="key">
                  <button type="button" @click="enlarge(key)"><img :src="illustrations[key].src" :alt="illustrations[key].alt" loading="lazy" decoding="async" /></button>
                  <figcaption>{{ illustrations[key].title }}</figcaption>
                </figure>
              </div>
            </details>
            <p v-else class="conclusion">{{ tr('暂停后切换“固定地球”和“固定太阳”。火星的视线方向保持不变，因此单靠逆行现象还无法区分这两种模型。', 'Pause and switch between Earth and Sun as the fixed point. The sightline to Mars stays the same. Retrograde motion alone cannot distinguish these models.') }}</p>
          </template>

          <template v-else-if="chapter.id === 'retrograde'">
            <figure class="thumb">
              <button
                type="button"
                class="mars-photo"
                @click="enlarge('photo')"
                :aria-label="tr('放大火星逆行合成照片', 'Enlarge the Mars composite')"
              >
                <img :src="photo" :alt="illustrations.photo.alt" loading="lazy" decoding="async" width="535" height="356" />
                <svg v-if="traceMars" viewBox="0 0 535 356" aria-hidden="true">
                  <g stroke="#ffd68b" stroke-width="2" fill="none">
                    <path d="M118 151Q183 111 347 137M334 126L347 137L331 143" />
                    <path d="M116 159V186M353 151V173" stroke-dasharray="3 3" />
                  </g>
                  <text x="230" y="109" text-anchor="middle" fill="#ffda97" font-size="21">
                    {{ tr('逆行 · 向西', 'Retrograde · West') }}
                  </text>
                </svg>
              </button>
              <figcaption>
                {{ tr('不同时刻的火星叠在同一张星图上，形成折返的轨迹。', 'Mars on successive nights, plotted against the same stars.') }}
                <a href="https://apod.nasa.gov/apod/ap230415.html">© Tunc Tezel</a>
                <label><input type="checkbox" v-model="traceMars" /> {{ tr('标出逆行段', 'Mark the retrograde segment') }}</label>
              </figcaption>
            </figure>
            <p>{{ tr('相对于遥远的恒星，火星通常向东移动。每隔一段时间，它会减慢、停顿，转而向西移动，最后恢复向东运动。向西的这一段称为逆行。', 'Against distant stars, Mars usually moves east. At intervals it slows, stops, moves west, then resumes its eastward drift. The westward part is called retrograde motion.') }}<sup><a href="#ref-mars">[3]</a></sup></p>
            <p><strong>{{ tr('地心说的解释', 'Geocentric explanation') }}</strong>　{{ tr('火星在小圆（本轮）上运行，小圆的圆心沿大圆（均轮）移动。两种运动叠加，便能形成回环。', 'Mars moves on a small circle, the epicycle. Its center travels along a larger circle, the deferent. The two motions combine to form loops.') }}</p>
            <details class="mechanism" v-for="item in mechanisms" :key="item.id" :id="item.id">
              <summary>{{ item.name }}</summary>
              <div class="lab">
                <OrbitStage :scene="item.id" :description="item.description">
                  <h3>{{ item.title }}</h3>
                  <p>{{ item.text }}</p><p>{{ item.more }}</p>
                  <template #legend>{{ item.note }}</template>
                </OrbitStage>
              </div>
            </details>
            <p class="pursuit"><strong>{{ tr('日心说的解释', 'Heliocentric explanation') }}</strong>　{{ tr('地球从内圈追近火星，火星看起来逐渐减速。地球超越它时，视线向西扫过星空。等地球拉开距离，火星又恢复顺行。', 'As Earth catches up on the inside, Mars appears to slow. Our sightline swings west as we pass. Once Earth pulls ahead, Mars appears to move east again.') }}</p>
            <details id="mars" open>
              <summary>{{ tr('两种模型如何解释火星逆行？', 'How do the two models explain retrograde Mars?') }}</summary>
              <div class="lab">
                <OrbitStage
                  scene="mars"
                  :description="
                    tr(
                      '左栏是日心说的地球超越，右栏是地心说的本轮运动。两栏白线从地球指向火星，方向始终相同。下方星图里，火星在两次留之间向右逆行。',
                      'Earth overtakes Mars on the left. Mars circles an epicycle on the right. The two white sightlines stay parallel. Mars moves right between stations in the shared sky below.',
                    )
                  "
                />
                <p class="note">
                  {{
                    tr(
                      '冲日为第 0 天。星图左东右西，纵向放大。每个轨迹点相隔 10 天。',
                      'Day zero is opposition. East is left. Latitude is exaggerated. Sky dots are ten days apart.',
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
                        '这里用简化圆轨道作几何对照，省略偏心圆和等距点。地球和火星的周期约为 365.26 天和 686.98 天，轨道半径比为 1∶1.524。假设火星轨道倾斜 1.85°，冲日恰逢升交点。上图横轴是相对冲日方向的黄经，纵向是放大显示的黄纬，点迹间隔 10 天。恒星仅作示意。实际每次逆行的形状、日期和时长都会变化。',
                        'This circular comparison omits the eccentric and equant. Periods are 365.26 and 686.98 days, radii 1 and 1.524 AU. Mars is inclined by 1.85° with opposition at its ascending node. The chart shows longitude relative to opposition and exaggerated latitude. Dots are ten days apart. Stars are illustrative. Real tracks, dates and durations vary.',
                      )
                    }}
                  </p>
                </details>
              </div>
            </details>
          </template>

          <template v-else-if="chapter.id === 'objections'">
            <h3>{{ tr('为什么日心说没有立刻胜出？', 'Why wasn’t everyone convinced?') }}</h3>
            <p>{{ tr('两种模型都能解释火星逆行。地心星表已有上千年的使用历史，哥白尼也保留了本轮，早期预报的精度没有明显提高。', 'Both models explained retrograde Mars. Geocentric tables had worked for centuries, and Copernicus kept epicycles without a clear gain in accuracy.') }}</p>
            <ObserverExperiments />
            <p class="conclusion">{{ tr('地球的运动未必能被人察觉，恒星的位移也可能小到测不出。在当时，两种解释都值得检验。', 'Shared motion can go unnoticed, and the apparent shift of a star can be too small to measure. Both possibilities deserved testing.') }}</p>
          </template>

          <template v-else-if="chapter.id === 'models'">
            <div class="options">
              <div>
                <h3>{{ tr('地球能静止，行星又能绕太阳转吗？', 'Could Earth stand still while planets orbit the Sun?') }}</h3>
                <p>{{ tr('人们也曾设想，天像一顶盖笠、一个圆球，或是无边的虚空。', 'The sky has also been imagined as a canopy, a sphere, or open space.') }}</p>
                <RouterLink :to="{ name: 'space-models' }">{{ tr('对照八种宇宙模型', 'Compare eight models') }} →</RouterLink>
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
          </template>

          <template v-else-if="chapter.id === 'galileo'">
            <h3>{{ tr('新星和月球表面', 'A new star and the lunar surface') }}</h3>
            <p>{{ tr('如果天界完美而永恒，月球以外怎么会出现一颗新星？月球表面又为什么会有阴影？', 'If the heavens were perfect and eternal, how could a new star appear beyond the Moon? What could cast shadows on the lunar surface?') }}<sup><a href="#ref-tycho">[4]</a><a href="#ref-moon">[5]</a></sup></p>
            <div class="plates">
              <figure v-for="item in observations" :key="item.id">
                <button class="record" type="button" @click="enlarge(item.id)">
                  <img :src="illustrations[item.id].src" :alt="illustrations[item.id].alt" loading="lazy" decoding="async" />
                  <svg v-if="marked[item.id]" viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="none">
                    <circle v-if="item.id === 'nova'" cx="50" cy="23" r="7.6" />
                    <path v-else d="M70 11 Q67 22 70 31 T68 52 M29 54 Q32 61 29 70 T31 95" />
                  </svg>
                </button>
                <figcaption>
                  <strong>{{ item.year }} · {{ item.title }}</strong>
                  <p>{{ item.text }}</p>
                  <label><input type="checkbox" v-model="marked[item.id]" /> {{ item.cue }}</label>
                </figcaption>
              </figure>
            </div>
            <h3>{{ tr('木星的卫星与金星的盈亏', 'Jupiter’s moons and the phases of Venus') }}</h3>
            <div class="plates">
              <figure v-for="key in ['jupiter', 'venus']" :key="key">
                <button type="button" @click="enlarge(key)"><img :src="illustrations[key].src" :alt="illustrations[key].alt" loading="lazy" decoding="async" /></button>
                <figcaption>
                  <strong>{{ illustrations[key].title }}</strong>
                  <p v-if="key === 'jupiter'">{{ tr('1610 年，伽利略辨认出四颗围绕木星运行的卫星。这说明地球以外也有天体可以成为绕转中心。', 'In 1610 Galileo identified four moons orbiting Jupiter. Earth was not the only center of motion.') }}</p>
                  <p v-else>{{ tr('从左向右，金星看起来越来越小，亮面却越来越大。拖动下方滑块，哪种模型能重现这个变化？', 'Venus looks smaller but more fully lit from left to right. Which model below can reproduce that change?') }}<sup><a href="#ref-venus">[6]</a></sup></p>
                </figcaption>
              </figure>
            </div>
            <details id="venus" open>
              <summary>{{ tr('演示金星的亮面变化', 'Explore the phases of Venus') }}</summary>
              <div class="lab">
                <VenusPhases />
                <details>
                  <summary>{{ tr('为什么传统托勒密体系画不出凸相？', 'Why can’t traditional Ptolemy produce a gibbous phase?') }}</summary>
                  <p>{{ tr(
                    '把金星当作顶点，看它到地球和太阳的两条连线。夹角等于直角时，我们看到半个亮圆。夹角越小，朝向我们的亮面就越多。',
                    'Look at the angle at Venus between the lines to Earth and the Sun. A right angle gives a half-lit disk. A smaller angle turns more of the sunlit side toward us.',
                  ) }}</p>
                  <p>{{ tr(
                    '勾选“显示半相辅助圆和夹角”。绿色虚线圆以地球和太阳的连线为直径。托勒密模型中的整个本轮都在圆内。所以这个夹角始终是钝角，亮面永远不到一半。绕日模型中的金星可以走到圆外，夹角变成锐角，出现凸相。此时金星离地球也更远，所以在上面的观测图中显得更小。',
                    'Enable the half-phase circle. Earth and the Sun mark opposite ends of its diameter. The entire epicycle lies inside it, so the angle stays obtuse and less than half the disk is lit. An orbit around the Sun extends outside that circle, giving an acute angle and a gibbous disk. Venus is then farther away and looks smaller in the sequence above.',
                  ) }}</p>
                </details>
              </div>
            </details>
            <p class="conclusion">{{ tr('金星的凸相排除了传统托勒密模型，但第谷和哥白尼都让金星绕太阳转。接下来的线索又来自火星。', 'Gibbous Venus ruled out the traditional Ptolemaic model. Both Tycho and Copernicus let Venus orbit the Sun. The next clue came from Mars.') }}</p>
          </template>

          <template v-else-if="chapter.id === 'debate' || chapter.id === 'newton'">
            <OrbitLaws :gravity="chapter.id === 'newton'" :book="principiaPreview" @enlarge="enlarge('principia')" />
            <details v-if="chapter.id === 'debate'">
              <summary>{{ tr('三条定律一览', 'The three laws at a glance') }} <sup><a href="#ref-kepler">[7]</a></sup></summary>
              <ol>
                <li>{{ tr('行星的轨道是椭圆，太阳位于一个焦点上。', 'Planets follow ellipses with the Sun at one focus.') }}</li>
                <li>{{ tr('在相等的时间内，行星与太阳的连线扫过相等的面积。', 'The line from the Sun to a planet sweeps out equal areas in equal times.') }}</li>
                <li>{{ tr('行星公转周期的平方与轨道半长轴的立方成正比，即', 'The square of the orbital period is proportional to the cube of the semimajor axis,') }} <i>T² ∝ a³</i>{{ tr('。', '.') }}</li>
              </ol>
            </details>
            <details v-else>
              <summary>{{ tr('后续证据与发现年表', 'Later evidence and timeline') }}</summary>
              <p>{{ tr('1838 年，贝塞尔测得天鹅座 61 的周年视差，为地球公转提供了观测证据。1851 年，傅科摆的摆动平面相对地面缓慢转动，直观展示了地球的自转。', 'In 1838 Bessel measured the annual parallax of 61 Cygni, evidence of Earth’s orbit. In 1851 Foucault demonstrated Earth’s spin through the slow turn of a pendulum’s swing plane relative to the floor.') }}<sup><a href="#ref-parallax">[8]</a></sup></p>
              <DebateTimeline />
            </details>
          </template>

          <template v-else-if="chapter.id === 'solar-tour'">
            <p v-if="guess" class="era">{{ tr('回到开头，你的选择是「' + guess[1] + '」。', 'At the start you chose “' + guess[1] + '”.') }}</p>
            <p>{{ tr('地球每天自转，每年绕太阳公转。太阳的引力不断改变行星的运动方向，让八颗行星沿近似椭圆的轨道运行。', 'Earth rotates daily and orbits the Sun yearly. Solar gravity continually changes the direction of each planet’s motion, keeping the eight planets in nearly elliptical orbits.') }}</p>
            <RouterLink class="return-sky" :to="{ name: 'space-solar-viewer' }">
              <img src="/images/cosmos/earthset-1440.webp" loading="lazy" alt="" />
              <span>{{ tr('进入三维太阳系', 'Explore the solar system in 3D') }}　→</span>
            </RouterLink>
            <RouterLink class="back" :to="{ name: 'space-aviation' }">
              {{ tr('第二篇', 'Part 2') }} · {{ i18n.t('cosmos.courseAir') }} →
            </RouterLink>
          </template>

          <template v-else-if="chapter.id === 'related'">
            <ul class="related">
              <li v-for="[key, title] in [['precision', tr('火星观测的 8 角分偏差', 'Eight arcminutes')], ['kepler', tr('开普勒三定律', 'Kepler’s laws')], ['gravity', tr('引力与轨道', 'Gravity and orbits')], ['evidence', tr('轨道预言的检验', 'Testing predictions')]]" :key="key">
                <RouterLink :to="{ name: 'space-how-it-works', hash: '#' + key }">{{ title }}</RouterLink>
              </li>
              <li><RouterLink :to="{ name: 'space-planets' }">{{ tr('太阳系中的天体', 'Solar system bodies') }}</RouterLink></li>
              <li><RouterLink :to="{ name: 'space-solar-viewer' }">{{ tr('三维太阳系', '3D solar system') }}</RouterLink></li>
              <li><RouterLink :to="{ name: 'space-gallery' }">{{ tr('太空图库', 'Space gallery') }}</RouterLink></li>
              <li><RouterLink :to="{ name: 'space-achievements' }">{{ tr('从飞行到深空探测', 'From flight to deep space') }}</RouterLink></li>
            </ul>
            <details :open="reading" @toggle="reading = $event.target.open">
              <summary>{{ tr('延伸阅读 · 从火星观测到万有引力', 'Further reading on Mars, Kepler and gravity') }}</summary>
              <div class="lab reading"><OrbitReading v-if="reading" @vue:mounted="revealChapter" /></div>
            </details>
          </template>

          <template v-else-if="chapter.id === 'references'">
            <ol>
              <li id="ref-geo"> <a href="https://galileo.library.rice.edu/sci/theories/ptolemaic_system.html"> Rice University · The Ptolemaic System ↗ </a> </li>
              <li id="ref-helio"> <a href="https://galileo.library.rice.edu/sci/theories/copernican_system.html"> Rice University · The Copernican System ↗ </a> </li>
              <li id="ref-mars"> <a href="https://home.ifa.hawaii.edu/users/barnes/ASTR110L_F03/marsmotion.html"> University of Hawaiʻi · Motions of Mars ↗ </a> </li>
              <li id="ref-tycho"><a href="https://galileo.library.rice.edu/sci/brahe.html">Rice University · Tycho Brahe ↗</a></li>
              <li id="ref-moon"><a href="https://galileo.library.rice.edu/sci/observations/moon.html">Rice University · The Moon ↗</a></li>
              <li id="ref-venus"> <a href="https://adsabs.harvard.edu/pdf/2011IAUS..260..172G#page=7"> IAU · Galileo and the phases of Venus ↗ </a> </li>
              <li id="ref-kepler"> <a href="https://science.nasa.gov/solar-system/orbits-and-keplers-laws/"> NASA · Orbits and Kepler’s Laws ↗ </a> </li>
              <li id="ref-parallax"> <a href="https://sci.esa.int/documents/33580/36006/1567260353925-ESA_Gaia_DR2_MediaKit_23042018.pdf#page=36" > ESA · Gaia / Stellar parallax ↗ </a> </li>
            </ol>
            <details>
              <summary>{{ tr('图像来源与补充资料', 'Image credits and further sources') }}</summary>
              <ul>
                <li><a href="https://www.shidianguji.com/book/HY0570/chapter/1kob5lskrckz8">屈原《天问》 ↗</a></li>
                <li>{{ tr('地心宇宙图、行星次序图、第谷体系大图、仙后座星图、月面图与《原理》扉页选自《重走太空探索之路》第 4、5、13、15、16、20 页。', 'Historical plates from the course presentation, slides 4, 5, 13, 15, 16 and 20.') }}</li>
                <li>{{ tr('天球古图、地心层次图、第谷体系图、金星盈亏及木星卫星图选自课程讲义《基础设计》。', 'Sphere, Tycho, Venus and Jupiter illustrations from the course notes.') }}</li>
                <li> <a href="https://farside.ph.utexas.edu/books/Syntaxis/Almagest/node3.html"> University of Texas · Ptolemy’s Model of the Solar System ↗ </a> </li>
                <li> <a href="https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/"> NASA · Basics of Space Flight ↗ </a> </li>
                <li> Andreas Cellarius · Harmonia Macrocosmica (1661) · <a href="https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Hypothesis_Ptolemaica.jpg" > Ptolemaica ↗ </a> / <a href="https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Scenographia_Systematis_Copernicani.jpg" > Copernicani ↗ </a> </li>
                <li><a href="https://www.nasa.gov/image-article/earthset/">NASA · Earthset ↗</a></li>
                <li>NASA · Apollo 17 / Viking 1 / GSFC Solar Dynamics Observatory / JPL-Caltech / Space Science Institute</li>
                <li>Jupiter · Kevin M. Gill (CC BY) / NASA / JPL-Caltech / SwRI / MSSS</li>
              </ul>
            </details>
            <a href="#atlas" class="top">{{ tr('返回顶部', 'Back to top') }} ↑</a>
          </template>
        </section>
      </article>
    </div>
    <dialog ref="dialog" aria-labelledby="plate-title" @click.self="dialog.close()" @close="selected = ''">
      <template v-if="selected">
        <div class="links">
          <strong id="plate-title">
            {{ illustrations[selected]?.title ?? local(historyImages[selected].caption) }}
          </strong>
          <button type="button" @click="dialog.close()">{{ tr('关闭', 'Close') }} ×</button>
        </div>
        <div v-if="illustrations[selected]" class="image-window">
          <button
            type="button"
            class="zoom"
            :class="{ zoomed }"
            :aria-label="zoomed ? tr('缩小图片', 'Zoom out') : tr('放大图片', 'Zoom in')"
            @click="zoomed = !zoomed"
          >
            <img :src="illustrations[selected].original ?? illustrations[selected].src" :alt="illustrations[selected].alt" />
          </button>
        </div>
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
  </div>
</template>

<style scoped>
.atlas {
  --brass: #ebc489;
  --muted: #a4b7c9;
  --line: #ddc39840;
  color: #d4dfeb;
  background: radial-gradient(ellipse 65% 440px at 78% 0, #112036, transparent), #060d17;
  line-height: 1.8;
}
.atlas, [id] { scroll-margin-top: calc(var(--header-height) + 18px); }
a { color: var(--brass); }
a:hover, summary:hover { text-decoration: underline; text-underline-offset: 4px; }
.back { display: inline-flex; align-items: center; color: var(--muted); font-size: 14px; min-height: 40px; }
.era {
  font-size: 14px;
  color: var(--brass);
  letter-spacing: .07em;
  margin-bottom: 10px;
}
.intro {
  padding-top: 12px;
}
.cover {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(380px, 36vw, 465px);
  isolation: isolate;
}
.cover :deep(.sky) {
  position: absolute;
  z-index: -1;
  right: calc(-1 * var(--gutter));
  width: 70%;
  height: 112%;
  max-height: 48vw;
  object-fit: cover;
  object-position: center;
  mask-image: linear-gradient(to right, transparent, black 24%, black 92%, transparent),
    linear-gradient(transparent, black 23%, black 76%, transparent);
  mask-composite: intersect;
}
.headline {
  max-width: 48%;
  text-shadow: 0 2px 14px #030813;
}
.cover h1 {
  margin: 12px 0 26px;
  font-size: clamp(36px, 4.8vw, 64px);
  line-height: 1.14;
  text-wrap: balance;
}
.cover blockquote {
  margin: 0 0 26px;
  padding-left: 18px;
  border-left: 1px solid var(--brass);
  font: 600 clamp(19px, 1.9vw, 26px) / 1.65 var(--font-serif-cn);
  color: #efd5a9;
  letter-spacing: .06em;
}
.cover cite {
  display: block;
  margin-top: 6px;
  font: 14px/1.5 var(--font-sans);
  color: var(--muted);
}
.opening {
  font-size: clamp(16px, 1.5vw, 20px);
  color: #d4e3f2;
}
.choices {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin-top: 8px;
}
.choices button {
  background: none;
  color: var(--brass);
  cursor: pointer;
  border: 0;
  font-size: 15px;
  min-height: 44px;
  padding: 0;
}
.choices button::before {
  content: '';
  display: inline-block;
  width: 11px;
  height: 11px;
  border: 1px solid;
  border-radius: 50%;
  margin-right: 7px;
}
.choices button[aria-pressed="true"]::before {
  background: currentColor;
  box-shadow: inset 0 0 0 2px #060d17;
}
.choices button:hover { color: white; }
.reason {
  max-width: 29em;
  min-height: 3.2em;
  font-size: 14px;
  line-height: 1.6;
  color: #c5d6ed;
}
.return-sky {
  display: flex;
  position: relative;
  align-items: center;
  min-height: clamp(165px, 24vw, 290px);
  padding-left: 5%;
  background: #010305;
  margin-bottom: 24px;
  overflow: hidden;
}
.return-sky img {
  position: absolute;
  width: 78%;
  height: 100%;
  object-fit: cover;
  object-position: center 55%;
  right: -8%;
  mask-image: linear-gradient(90deg, transparent, black 32%);
}
.return-sky span {
  position: relative;
  max-width: 45%;
  font: 600 clamp(21px, 3vw, 36px)/1.35 var(--font-display);
}

.layout {
  display: grid;
  grid-template-columns: 180px minmax(0,1fr);
  align-items: start;
  gap: clamp(36px, 4vw, 56px);
  max-width: var(--maxw);
  margin: 20px auto 0;
  padding: 0 var(--gutter) 70px;
}
.index {
  position: sticky;
  top: calc(var(--header-height) + 20px);
  max-height: calc(100dvh - var(--header-height) - 40px);
  overflow-y: auto;
  scrollbar-width: thin;
  font-size: 14px;
}
.index strong {
  display: block;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  padding: 10px 0 12px;
  margin-bottom: 10px;
  font: 600 20px/1.4 var(--font-serif-cn);
}
.index a {
  display: grid;
  grid-template-columns: 34px 1fr;
  align-items: baseline;
  color: #b7c7da;
  border-left: 2px solid transparent;
  padding: 7px 6px 7px 10px;
  line-height: 1.5;
}
.index a span { color: #8498b1; font-variant-numeric: tabular-nums; font-size: 12px; }
.index a[aria-current], .index a:hover { color: var(--brass); text-decoration: none; }
.index a[aria-current] { border-color: var(--brass); background: linear-gradient(90deg,#ebc48912,transparent); }
.index a[aria-current] span { color: inherit; }
.toc-toggle { display: none; }
article { min-width: 0; }
section { display: flow-root; margin-bottom: 52px; }
h1,h2,h3 { color: #f8f4e9; }
h2 {
  display: flex;
  align-items: baseline;
  border-bottom: 1px solid var(--line);
  gap: 18px;
  padding-bottom: 10px;
  margin-bottom: 24px;
  font-size: clamp(28px,2.5vw,36px);
  line-height: 1.3;
}
h2 span {
  font: 500 italic .88em var(--font-display);
  color: var(--brass);
}
h3 { font-size: clamp(22px, 2vw, 28px); line-height: 1.4; margin: 20px 0 12px; }
p { margin: 0 0 14px; }
sup { font-size: .72em; line-height: 0; margin-left: 4px; white-space: nowrap; }
sup a + a { margin-left: 4px; }
figure { margin: 0; min-width: 0; }
figure button {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: zoom-in;
}
figure button:hover :deep(img) { outline: 1px solid var(--brass); outline-offset: 3px; }
figure img { width: 100%; height: auto; }
figcaption { color: var(--muted); font-size: 14px; line-height: 1.65; margin-top: 10px; }
figcaption strong { font-size: 17px; color: var(--ink); }
figcaption p { margin: 6px 0 0; color: #cbd9e9; font-size: 15px; }
figcaption label {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  color: var(--brass);
  cursor: pointer;
}
figcaption input { accent-color: var(--brass); margin: 0; }
.archive { text-align: center; margin-top: 22px; }
.archive :deep(img) {
  width: 100%;
  height: auto;
  max-height: 310px;
  object-fit: contain;
  aspect-ratio: 1.16;
}
.archive .compare { display: inline; width: auto; color: var(--brass); margin-left: 12px; min-height: 36px; }
.archive .compare:hover { text-decoration: underline; }
section :deep(.stage) { gap: clamp(24px,3vw,40px); }
.thumb { float: right; width: 46%; margin: 0 0 16px 30px; }
.mechanism[open], .pursuit { clear: both; }
.pursuit { padding-top: 20px; }
@media (min-width: 761px) {
  .mechanism:not([open]) { margin-right: calc(46% + 30px); }
}
.conclusion { margin: 20px 0 0; color: var(--brass); border-left: 2px solid var(--brass); padding-left: 18px; }
.note { margin-top: 8px; color: var(--muted); font-size: 14px; }
.plates, .options {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  gap: 28px;
  align-items: start;
  margin: 22px 0 36px;
}
.options { align-items: center; margin-bottom: 0; }
.options h3 { margin-top: 0; }
.plates button { height: clamp(200px, 23vw, 280px); }
.plates img { width: 100%; height: 100%; object-fit: contain; }
.plates .record { width: fit-content; max-width: 100%; margin-inline: auto; }
.record img { width: auto; }
.record svg, .mars-photo svg { position:absolute; inset:0; width:100%; height:100%; }
.record svg { stroke:#b22d18; stroke-width:.8; fill:none; filter:drop-shadow(0 0 2px white); }
.mars-photo svg { filter:drop-shadow(0 1px 2px black); }
ul,ol { padding-left: 1.6em; margin: 10px 0 16px; }
li { margin-bottom: 6px; }
.related { columns: 2; }
.related li { break-inside: avoid; }
#references { font-size: 14px; overflow-wrap: anywhere; }
#references li:target { background: #ebc48925; }
.top { display: inline-block; margin-top: 22px; }
details { border-top: 1px solid var(--rule); }
summary { cursor:pointer; padding: 13px 0; color: var(--brass); font-size: 15px; }
summary::marker { font-size: 12px; }
.lab { padding-block: 14px; }
.links { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
@media (max-width: 1000px) {
  .layout { display: block; margin-top: 12px; }
  .index { position: static; max-height: none; margin-bottom: 28px; }
  .index strong, .index nav { display: none; }
  .index nav.expanded { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); padding: 10px 0; }
  .index a { padding-left: 6px; grid-template-columns: 26px minmax(0,1fr); }
  .toc-toggle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    color: var(--brass);
    background: transparent;
    border: 0;
    border-block: 1px solid var(--line);
    min-height: 46px;
    padding: 0 6px;
    cursor: pointer;
  }
  .toc-toggle span { font-size: 20px; }
}
@media (max-width: 760px) {
  .cover {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-height: 0;
    padding-top: 12px;
  }
  .headline { display: contents; }
  .cover :deep(.sky) {
    position: static;
    max-width: none;
    width: calc(100% + 2 * var(--gutter));
    margin: -16px calc(-1 * var(--gutter)) 0;
    height: clamp(180px, 55vw, 330px);
    max-height: none;
    order: 2;
    mask-image: linear-gradient(transparent, black 20%, black 80%, transparent);
    mask-composite: add;
  }
  .cover h1 { font-size: clamp(32px, 8.4vw, 46px); margin: 10px 0; }
  .cover blockquote {
    font-size: 16px;
    padding-left: 10px;
    letter-spacing: .02em;
    margin: 0;
  }
  .cover blockquote br { display: none; }
  .opening { order: 3; }

  .cover blockquote { text-wrap: balance; }
  .choices, .reason { order: 4; }
  .choices { gap: 0 14px; }
  .choices button { font-size: 14px; }
  .reason:empty { min-height: 0; margin-bottom: 0; }
  .cover .opening { margin: 0; }
  .thumb { float: none; width: 100%; max-width: 510px; margin: 0 auto 18px; }
  .plates, .options { grid-template-columns: 1fr; gap: 22px; }
  .plates button { height: auto; }
  .plates .record { height: min(72vw, 310px); }
  section { margin-bottom: 36px; }
  h2 { margin-bottom: 16px; gap: 12px; }
  .related { columns: 1; }
  .archive { margin-top: 0; }
}
@media (max-width: 360px) {
  .cover blockquote br { display: initial; }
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
.image-window {
  overflow: auto;
  max-height: 74dvh;
}
dialog .zoom {
  display: block;
  padding: 0;
  width: 100%;
  cursor: zoom-in;
}
dialog .zoomed {
  width: 180%;
  cursor: zoom-out;
}
dialog .zoomed img {
  width: 100%;
  max-height: none;
}
dialog small {
  color: var(--muted);
}


</style>
