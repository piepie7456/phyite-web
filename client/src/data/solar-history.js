export const diagramLabels = {
  fire: { zh: '中心火', en: 'Central fire' },
  counterEarth: { zh: '反地球', en: 'Counter-Earth' },
  earth: { zh: '地球', en: 'Earth' },
  moon: { zh: '月球', en: 'Moon' },
  sun: { zh: '太阳', en: 'Sun' },
  mars: { zh: '火星', en: 'Mars' },
  venus: { zh: '金星', en: 'Venus' },
  planet: { zh: '行星', en: 'Planet' },
  focus: { zh: '另一焦点', en: 'Other focus' },
  deferent: { zh: '均轮', en: 'Deferent' },
  epicycle: { zh: '本轮', en: 'Epicycle' },
  sight: { zh: '视线', en: 'Sight line' },
  near: { zh: '近太阳的扫过面积', en: 'Area swept near the Sun' },
  far: { zh: '远太阳的扫过面积', en: 'Area swept far from the Sun' },
  inner: { zh: '内轨道 · 1 年', en: 'Inner orbit · 1 year' },
  outer: { zh: '外轨道 · 约 2.83 年', en: 'Outer orbit · about 2.83 years' },
  force: { zh: '两物体受到的引力', en: 'Gravitational forces on the two bodies' },
  reference: { zh: '参考圆', en: 'Reference circle' },
  starBand: { zh: '恒星背景', en: 'Star background' },
  mountain: { zh: '炮口（山顶）', en: 'Cannon on the peak' },
  projectile: { zh: '炮弹', en: 'Projectile' },
  earthBody: { zh: '地球', en: 'Earth' },
};

export const historyDiagrams = {
  'central-fire': {
    legend: [],
    description: { zh: '反地球、地球、月球和太阳分别沿同心圆绕中心火运行。', en: 'Counter-Earth, Earth, the Moon and the Sun travel on concentric circles around the central fire.' },
  },
  ptolemy: {
    trail: 'mars',
    legend: [],
    description: { zh: '地球静止。火星绕本轮运动，本轮的圆心沿均轮移动。连接地球与火星的直线表示视线。', en: 'Earth stays still. Mars travels around the epicycle while its center moves along the deferent. The straight line from Earth to Mars is the sight line.' },
  },
  copernicus: {
    legend: [],
    description: { zh: '地球在内轨道上追过火星。连接地球与火星的直线表示视线。', en: 'Earth overtakes Mars on the inner orbit. The straight line from Earth to Mars is the sight line.' },
  },
  tycho: {
    trail: 'venus',
    legend: [],
    description: { zh: '地球静止，月球和太阳绕地球运动。金星的小轨道随太阳移动。', en: 'Earth stays still while the Moon and Sun orbit it. Venus’s small orbit travels with the Sun.' },
  },
  retrograde: {
    trail: 'mars',
    auto: 'retrograde',
    legend: ['starBand'],
    control: {
      key: 'scrub',
      label: { zh: '日期', en: 'Date' },
      min: 0, max: 1, step: 0.001, value: 0.46,
      decimals: 2,
    },
    description: {
      zh: '上半部分是日心视角：地球比火星绕得快，视线延伸到恒星背景。下半部分是地球上看到的天空：横向是天空方向，纵向是时间（越往下越新）。火星的轨迹先向前、再倒退、再向前。',
      en: 'The top half is the heliocentric view: Earth moves faster than Mars, and the sight line reaches the star background. The bottom half is the sky seen from Earth: horizontal is direction in the sky, vertical is time (newer is lower). Mars’s path moves forward, backward, then forward again.',
    },
  },
  ellipses: {
    legend: ['reference'],
    control: {
      key: 'e',
      label: { zh: '偏心率 e', en: 'Eccentricity e' },
      min: 0, max: 0.9, step: 0.001, value: 0.206,
      decimals: 3,
    },
    description: { zh: '行星沿椭圆运行，太阳位于左侧焦点，右侧焦点用灰点标出。灰色虚线为半长轴为半径的参考圆。', en: 'The planet moves around an ellipse. The Sun occupies the left focus, and a gray dot marks the other focus. The faint dashed circle has the semimajor axis as its radius.' },
  },
  areas: {
    legend: [],
    description: { zh: '橙色和蓝色区域对应两段相等的时间，扫过的面积相等。左上数值为行星与太阳的距离和相对速率。', en: 'The orange and blue regions trace equal areas over two equal time intervals. The readout shows the planet’s distance and speed relative to perihelion speed.' },
  },
  periods: {
    legend: [],
    description: { zh: '外轨道的半径是内轨道的两倍，公转一周用时约为内轨道的 2.83 倍。', en: 'The outer orbit has twice the inner orbit’s radius and takes about 2.83 times as long to complete.' },
  },
  cannon: {
    trail: 'trajectory',
    legend: [],
    control: {
      key: 'ratio',
      label: { zh: '发射速度 v / v₀', en: 'Launch speed v / v₀' },
      min: 0.4, max: 1.5, step: 0.01, value: 1,
      decimals: 2,
    },
    description: { zh: '从山顶水平发射的炮弹。速度越大，落点越远；足够快时，它会绕地球飞行，甚至逃离地球。', en: 'A projectile launched horizontally from a mountaintop. Higher speeds land farther away; at high enough speed, it orbits Earth or escapes.' },
  },
  gravity: {
    legend: [],
    description: { zh: '两物体相互吸引，箭头表示大小相等、方向相反的引力。距离增大时，箭头变短。', en: 'The two bodies attract each other with equal forces in opposite directions. The arrows shorten as the separation grows.' },
  },
};

export const hero = {
  dek: {
    zh: '两千年里，人们用眼睛、尺子和数学争论同一个问题：我们脚下的这颗行星，是宇宙的中心吗？',
    en: 'For two thousand years, people argued with their eyes, rulers and mathematics over one question: is the ground beneath our feet the center of everything?',
  },
};

export const planets = [
  { id: 'mercury', name: { zh: '水星', en: 'Mercury' }, a: 0.387, T: 0.241 },
  { id: 'venus', name: { zh: '金星', en: 'Venus' }, a: 0.723, T: 0.615 },
  { id: 'earth', name: { zh: '地球', en: 'Earth' }, a: 1, T: 1 },
  { id: 'mars', name: { zh: '火星', en: 'Mars' }, a: 1.524, T: 1.881 },
  { id: 'jupiter', name: { zh: '木星', en: 'Jupiter' }, a: 5.203, T: 11.86 },
  { id: 'saturn', name: { zh: '土星', en: 'Saturn' }, a: 9.537, T: 29.46 },
];

export const puzzle = {
  hook: {
    zh: '想象你站在公元 2 世纪亚历山大城的屋顶上，夜色刚刚落下。你没有望远镜，也没有星表。你能做的，只有看。',
    en: 'Imagine standing on a rooftop in second-century Alexandria as night falls. You have no telescope and no star catalogue. All you can do is watch.',
  },
  paragraphs: [
    {
      zh: '星空每夜绕着北天极缓缓旋转。同一颗星，每天都比前一天早大约四分钟升起。',
      en: 'The sky wheels slowly around the north celestial pole each night. Any given star rises about four minutes earlier every day.',
    },
    {
      zh: '太阳则一年一圈，沿黄道穿过十二星座。',
      en: 'The Sun, meanwhile, drifts once a year along the ecliptic through the twelve constellations of the zodiac.',
    },
    {
      zh: '还有五颗「漫游者」：水星、金星、火星、木星和土星。它们在恒星之间穿行，有时慢下来、停住，然后短暂地向后走，之后又恢复向前。这种现象叫逆行。',
      en: 'Then there are five “wanderers”: Mercury, Venus, Mars, Jupiter and Saturn. They thread through the stars, sometimes slowing, halting and drifting backward for a while before resuming forward motion. This is called retrograde motion.',
    },
  ],
  question: {
    zh: '那么，什么样的宇宙结构，能同时解释这一切？',
    en: 'So what kind of cosmic structure could explain all of this at once?',
  },
  caption: {
    zh: '行星并没有真的掉头。倒退是相对的：上方是日心视角，地球比火星绕得快，每隔约两年就超过它一次；下方是地球上看到的天空，火星的轨迹在恒星背景上先向前，再倒退，再向前。',
    en: 'Planets do not really turn around. Retrograde motion is relative. Above is the heliocentric view: Earth moves faster than Mars and overtakes it about every two years. Below is the sky as seen from Earth, where Mars’s path runs forward, backward and forward against the stars.',
  },
  afterCaption: {
    zh: '托勒密用本轮，哥白尼用地球的超车，都能画出这种倒退。问题不在于哪一种画法更漂亮，而在于哪一种能在两千年里经受住新的观测。',
    en: 'Ptolemy used epicycles and Copernicus used Earth’s overtaking, and both can draw this loop. The question is not which picture is prettier, but which one survives new observations over two thousand years.',
  },
};

export const aristarchus = {
  era: { zh: '约公元前 270 年', en: 'Around 270 BCE' },
  title: { zh: '萨摩斯的阿里斯塔克', en: 'Aristarchus of Samos' },
  text: {
    zh: '早在约公元前 270 年，萨摩斯的阿里斯塔克就提出：太阳居中，地球绕日运行。他的原著已经失传，我们只能从后人的转述中了解他。这个想法没有被广泛接受，因为地球在动，实在难以让人相信。',
    en: 'Around 270 BCE, Aristarchus of Samos proposed that the Sun sits at the center and Earth orbits it. His original work is lost, and we know him mainly through later accounts. The idea was not widely accepted, because a moving Earth was very hard to believe.',
  },
};

export const models = [
  {
    id: 'central-fire',
    era: { zh: '约公元前 5 世纪', en: 'Around the 5th century BCE' },
    title: { zh: '中心火', en: 'The Central Fire' },
    text: {
      zh: '毕达哥拉斯学派的斐洛劳斯想象，宇宙的心脏是一团看不见的火。地球不再居中，它和太阳、月亮、行星一起绕着这团火转。他还设想了一颗看不见的「反地球」。',
      en: 'Philolaus, a Pythagorean thinker, imagined the heart of the cosmos as an unseen fire. Earth was no longer central: it moved around the fire together with the Sun, the Moon and the planets. He also imagined an unseen “Counter-Earth”.',
    },
    explains: { zh: '地球不必待在中心', en: 'Earth does not have to sit at the center' },
    struggles: { zh: '没有给出可检验的行星位置预测', en: 'It gives no testable predictions of planetary positions' },
  },
  {
    id: 'ptolemy',
    era: { zh: '公元 2 世纪', en: '2nd century CE' },
    title: { zh: '托勒密：静止的地球', en: 'Ptolemy: a still Earth' },
    text: {
      zh: '在亚历山大，托勒密把地球放回中心并让它静止。行星沿一个小圆「本轮」运动，本轮的圆心又沿一个大圆「均轮」移动。两种圆周叠加，就能描出行星的逆行。',
      en: 'In Alexandria, Ptolemy placed Earth back at the center and kept it still. A planet moved on a small circle, the epicycle, whose center traveled around a larger circle, the deferent. Combining the two circular motions could trace out retrograde motion.',
    },
    explains: { zh: '逆行，以及一千多年可用的位置预测', en: 'Retrograde motion, and position predictions usable for over a thousand years' },
    struggles: { zh: '参数越来越多；金星始终在太阳附近，永远不会出现满月相', en: 'Ever more parameters; Venus stays near the Sun and never shows a full phase' },
  },
  {
    id: 'copernicus',
    era: { zh: '1543 年', en: '1543' },
    title: { zh: '哥白尼：地球成为行星', en: 'Copernicus: Earth becomes a planet' },
    text: {
      zh: '哥白尼在《天体运行论》里把地球放进行星的队列，并用地球自转解释每天的东升西落。当地球从内侧赶上并超过火星，火星就会显得倒退。可他仍然用圆来描述一切，精度也并不比托勒密更高。',
      en: 'In On the Revolutions, Copernicus placed Earth among the planets and used Earth’s rotation to explain the daily rising and setting of the stars. When Earth overtakes Mars on its inner orbit, Mars appears to drift backward. Yet he still described everything with circles, and his accuracy was not clearly better than Ptolemy’s.',
    },
    explains: { zh: '外行星的逆行；水星与金星总在太阳附近', en: 'Retrograde of outer planets; Mercury and Venus always stay near the Sun' },
    struggles: { zh: '仍依赖圆与本轮；若地球绕日，恒星视差本应存在，但 1838 年前测不到', en: 'Still relies on circles and epicycles; if Earth orbits the Sun, parallax should exist, but it was not measured until 1838' },
  },
  {
    id: 'tycho',
    era: { zh: '16 世纪末', en: 'Late 16th century' },
    title: { zh: '第谷：折中的体系', en: 'Tycho: a compromise' },
    text: {
      zh: '第谷·布拉赫让地球保持静止：太阳和月亮绕地球转，其余五颗行星绕太阳转。这个折中既保住了静止的地球，又解释了金星的相位。他的精密观测，后来成了开普勒的依据。',
      en: 'Tycho Brahe kept Earth stationary. The Sun and the Moon orbited Earth, while the other five known planets orbited the Sun. This compromise kept a still Earth and also explained the phases of Venus. His precise observations later became Kepler’s foundation.',
    },
    explains: { zh: '金星的相位；没有观测到恒星视差', en: 'The phases of Venus; no observed stellar parallax' },
    struggles: { zh: '太阳要带着行星绕静止的地球转，缺少统一的力学解释', en: 'The Sun must carry planets around a stationary Earth, with no unified physical cause' },
  },
];

export const modelsIntro = {
  zh: '每一个模型都在讲一个相似的故事：天空是怎样运转的，我们处在什么位置。下面四步，只改变一件事——谁待在中心。',
  en: 'Each model tells a similar story about how the sky moves and where we stand. The next four steps change just one thing: what sits at the center.',
};

export const kepler = {
  hook: {
    zh: '1600 年前后，开普勒来到布拉格，与第谷·布拉赫合作，得以研究第谷积累的火星观测记录。他面前的问题很简单，也很顽固：这些点，到底连成什么样的曲线？',
    en: 'Around 1600, Kepler went to Prague to work with Tycho Brahe and study his accumulated observations of Mars. The question in front of him was simple and stubborn: what curve do these points actually trace?',
  },
  mysterium: {
    zh: '在更早的 1596 年，年轻的开普勒曾在《宇宙的奥秘》里试图用嵌套的正多面体解释行星的距离。这个想法是错的，但它相信宇宙有数学的秩序，而这份信念支撑他走完了之后的路。',
    en: 'Earlier, in his 1596 book Mysterium Cosmographicum, the young Kepler tried to explain planetary distances with nested regular polyhedra. The idea was wrong, but it expressed a belief in mathematical order that carried him through the work that followed.',
  },
  steps: [
    {
      scene: 'ellipses',
      era: { zh: '1609 年', en: '1609' },
      title: { zh: '椭圆：火星不再画圆', en: 'Ellipses: Mars stops going in circles' },
      text: {
        zh: '开普勒用第谷的数据反复试算，圆总有难以消除的偏差。最终他写下：行星的轨道是椭圆，太阳位于它的一个焦点上。偏心率越大，椭圆越扁。',
        en: 'Kepler tested the circles against Tycho’s data again and again, and the discrepancy never went away. In the end he wrote that a planet’s orbit is an ellipse with the Sun at one focus. The larger the eccentricity, the flatter the ellipse.',
      },
    },
    {
      scene: 'areas',
      era: { zh: '1609 年', en: '1609' },
      title: { zh: '等面积：快与慢', en: 'Equal areas: fast and slow' },
      text: {
        zh: '同一时期，他还发现：行星与太阳的连线，在相等的时间里扫过相等的面积。离太阳近时，行星跑得快；离太阳远时，它慢下来。',
        en: 'In the same work he found that the line from the Sun to a planet sweeps equal areas in equal times. Near the Sun a planet moves quickly; far away, it slows down.',
      },
    },
    {
      scene: 'periods',
      era: { zh: '1619 年', en: '1619' },
      title: { zh: '周期：距离与时间', en: 'Periods: distance and time' },
      text: {
        zh: '十年后，开普勒给出第三条定律：公转周期的平方，与轨道半长轴的立方成正比。轨道宽一倍，周期就约长到 2.83 倍。',
        en: 'A decade later, Kepler gave his third law: the square of the orbital period is proportional to the cube of the semimajor axis. An orbit twice as wide takes about 2.83 times as long.',
      },
    },
  ],
  bigNumber: { value: '2.83', zh: '轨道两倍宽，周期约两点八三倍长（2^1.5 ≈ 2.83）', en: 'An orbit twice as wide takes about 2.83 times as long (2^1.5 ≈ 2.83)' },
};

export const mars = {
  hook: {
    zh: '想象一座海岛上的观测城堡。第谷·布拉赫在海文岛上建造了乌拉尼堡，用肉眼和大型仪器盯着星空近二十年。',
    en: 'Picture an observatory castle on an island. Tycho Brahe built Uraniborg on the island of Hven and spent close to two decades watching the sky with the naked eye and large instruments.',
  },
  paragraphs: [
    {
      zh: '他留下的行星位置，精度大约在一到两角分之间。角分（′）是度的六十分之一；月亮的视直径约 30′。',
      en: 'The planetary positions he recorded were accurate to roughly one to two arcminutes. An arcminute (′) is one sixtieth of a degree; the Moon’s apparent diameter is about 30′.',
    },
    {
      zh: '开普勒接手了这些记录，并把火星当作主要对象。火星的轨道有明显的偏心，用圆来描述，总是对不上。',
      en: 'Kepler took over these records and made Mars his main subject. Mars has a noticeably eccentric orbit, and circles never fit it neatly.',
    },
    {
      zh: '他用哥白尼式的圆轨道（加偏心圆和其他修正）反复计算。其中一次预测与观测相差约 8′。',
      en: 'He recalculated with Copernican circles, adding eccentric circles and other corrections. At one point his prediction was about 8′ away from the observation.',
    },
  ],
  bigNumber: { value: '8′', zh: '约为月亮视直径的四分之一', en: 'About a quarter of the Moon’s apparent diameter' },
  decision: [
    {
      zh: '那么，8′ 够不够推翻圆形？答案取决于误差从哪里来。第谷的精度约为一到两角分，8′ 是它的四倍以上。这个差距不能全都归于观测。',
      en: 'So is 8′ enough to overturn circles? The answer depends on where the error comes from. Tycho’s precision was about one to two arcminutes, so 8′ is more than four times that. The gap cannot be blamed on observation alone.',
    },
    {
      zh: '开普勒选择相信数据。他放弃了圆，转而尝试椭圆。',
      en: 'Kepler chose to trust the data. He gave up the circle and tried an ellipse.',
    },
  ],
  pull: { zh: '八角分，改变了天文学。', en: 'Eight arcminutes changed astronomy.' },
};

export const gravitation = {
  hook: {
    zh: '1687 年，牛顿出版《自然哲学的数学原理》。关于苹果落地的故事有许多版本，但真正的问题要大得多：让苹果落下的力，会不会也拉着月亮？',
    en: 'In 1687 Newton published the Principia. Many versions of the story about a falling apple circulate, but the real question was far larger: could the force that brings an apple down also pull on the Moon?',
  },
  history: {
    zh: '牛顿把地面的下落，与月亮和行星的绕转，归结为同一种相互作用。把引力定律和运动定律结合起来，就能推出开普勒定律的理想形式。',
    en: 'Newton linked the fall of objects on the ground with the orbits of the Moon and planets, treating them as one interaction. Combining the law of gravitation with the laws of motion yields the ideal form of Kepler’s laws.',
  },
  formula: '$F = G\\,\\dfrac{m_1 m_2}{r^2}$',
  meaning: {
    zh: 'F 是引力大小，G 是引力常数，m₁ 和 m₂ 是两物体的质量，r 是两物体质心间的距离。距离加倍，引力降为原来的四分之一。',
    en: 'F is the force, G is the gravitational constant, m₁ and m₂ are the two masses, and r is the distance between their centers of mass. Doubling the distance cuts the force to one quarter.',
  },
  cannon: {
    zh: '设想你站在一座高山上，把炮弹水平射出。速度越快，落点越远。足够快时，炮弹下落的弧线恰好与地球表面弯曲的程度一致，它就会一直绕地球飞行。第一宇宙速度约 7.9 km/s；超过约 11.2 km/s，炮弹就能逃离地球。',
    en: 'Imagine standing on a high mountain and firing a cannonball horizontally. Faster shots land farther away. Fast enough, the ball falls at the same rate as Earth’s surface curves away, so it keeps orbiting. The first cosmic velocity is about 7.9 km/s; above about 11.2 km/s, the ball escapes Earth.',
  },
  moon: [
    {
      zh: '如果引力真的随距离的平方减弱，月亮所处的位置，加速度应该是多少？',
      en: 'If gravity really weakens with the square of distance, what acceleration should the Moon experience?',
    },
    {
      zh: '月心离地心约为地球半径的 60 倍，因此引力是地面的 1/60² = 1/3600。地面的重力加速度约 9.8 m/s²，所以月亮处约为 9.8 ÷ 3600 ≈ 2.7×10⁻³ m/s²。',
      en: 'The Moon’s center is about 60 Earth radii away, so gravity there is 1/60² = 1/3600 of its surface value. With surface gravity near 9.8 m/s², that gives about 9.8 ÷ 3600 ≈ 2.7×10⁻³ m/s² at the Moon.',
    },
    {
      zh: '另一条路线完全独立：由月球的运动直接算出它的加速度。取轨道半径 r = 3.84×10⁸ m，周期 T ≈ 2.36×10⁶ s（27.3 天），由 a = 4π²r/T² 得到约 2.7×10⁻³ m/s²。',
      en: 'A completely independent route starts from the Moon’s motion. Using an orbital radius r = 3.84×10⁸ m and a period T ≈ 2.36×10⁶ s (27.3 days), a = 4π²r/T² gives about 2.7×10⁻³ m/s².',
    },
  ],
  pullNumbers: [
    { value: '1/3600', zh: '月球处引力相对地面的比例', en: 'Gravity at the Moon relative to the surface' },
    { value: '2.7×10⁻³', zh: 'm/s²，两种算法给出的同一个数字', en: 'm/s², the same number from two methods' },
  ],
  pull: { zh: '两个独立数字吻合，就是定律的证据。', en: 'Two independent numbers that agree are evidence for the law.' },
};

export const debate = {
  hook: {
    zh: '这场争论持续了近两千年。它的裁判从来不是权威，而是新的证据。在这个过程中，反对者们并不愚蠢。',
    en: 'This argument lasted nearly two thousand years. Its judge was never authority, but new evidence. Throughout that time, the skeptics were not foolish.',
  },
  objectionsTitle: { zh: '反对者并不愚蠢', en: 'The skeptics were not foolish' },
  objections: [
    {
      objection: { zh: '反对者说：我们感觉不到地球在动。如果它在自转、绕日，我们怎么一点也察觉不到？', en: 'The skeptic says: we feel no motion. If Earth spins and circles the Sun, why do we notice nothing at all?' },
      reply: { zh: '惯性。伽利略在《关于两大世界体系的对话》（1632）中，用一艘匀速行驶的船舱说明：舱内扔球、倒水，都与静止时一样。匀速的运动，就藏在我们自己身上。', en: 'Inertia. In his Dialogue Concerning the Two Chief World Systems (1632), Galileo used a ship moving at constant speed: inside the cabin, tossed balls and poured water behave just as they do at rest. Steady motion hides inside the moving frame.' },
    },
    {
      objection: { zh: '反对者说：若地球绕日，近处的恒星相对远处的背景，每年应有微小的位移（视差）。可谁也没有看见。', en: 'The skeptic says: if Earth orbits the Sun, nearby stars should shift against distant ones every year. Yet nobody sees it.' },
      reply: { zh: '恒星远得惊人，位移小到早期仪器测不出。1838 年，贝塞尔终于测得天鹅座 61 的视差，不到一角秒。', en: 'The stars are so far away that the shift is too small for early instruments. In 1838, Bessel finally measured the parallax of 61 Cygni, less than one arcsecond.' },
    },
    {
      objection: { zh: '反对者说：重物总是落向地心。地球若不在宇宙的中心，东西怎么还会落到地上？', en: 'The skeptic says: heavy things fall toward the center. If Earth is not the center of the universe, why do things fall to the ground?' },
      reply: { zh: '后来的回答分两步。伽利略看到木星的卫星绕木星转（1610），说明绕转的中心不止地球；牛顿进一步指出，引力把物体拉向所属天体的中心（1687）。', en: 'The later answer came in two steps. Galileo saw moons circling Jupiter (1610), showing that orbits can center on bodies other than Earth. Newton then showed that gravity pulls objects toward the center of the body they belong to (1687).' },
    },
  ],
  timelineTitle: { zh: '两千年的辩论', en: 'Two thousand years of argument' },
  events: [
    {
      year: 150, yearLabel: { zh: '约 150 年', en: 'c. 150' },
      title: { zh: '《天文学大成》', en: 'The Almagest' },
      text: { zh: '托勒密用本轮与均轮，把行星位置算得足够准确。这套体系被使用了一千多年，它是当时最可靠的工具。', en: 'Ptolemy used epicycles and deferents to predict planetary positions well enough. The system was used for more than a thousand years and was the most reliable tool of its time.' },
      supports: ['ptolemy'], rulesOut: [], challenges: [],
    },
    {
      year: 1543, yearLabel: { zh: '1543 年', en: '1543' },
      title: { zh: '《天体运行论》', en: 'On the Revolutions' },
      text: { zh: '哥白尼把地球放进行星的队列。逆行，以及水星、金星为何不远离太阳，都有了自然的解释。可他仍用圆，预测的精度并不比托勒密更好。', en: 'Copernicus placed Earth among the planets. Retrograde motion, and why Mercury and Venus stay near the Sun, now had natural explanations. But he still used circles, and his predictions were not clearly more accurate than Ptolemy’s.' },
      supports: ['copernicus'], rulesOut: [], challenges: [],
    },
    {
      year: 1577, yearLabel: { zh: '1572–1577 年', en: '1572–1577' },
      title: { zh: '一颗新星，一颗彗星', en: 'A new star and a comet' },
      text: { zh: '1572 年，第谷看到天上突然出现一颗新星。1577 年的彗星几乎没有视差，它远在月亮之外，穿过了人们想象中的固体水晶天球。天界并非一成不变。', en: 'In 1572 Tycho saw a new star suddenly appear in the sky. The comet of 1577 showed almost no parallax, placing it far beyond the Moon, and it passed through the crystalline spheres people had imagined as solid. The heavens were not unchanging.' },
      supports: [], rulesOut: [], challenges: ['ptolemy', 'copernicus'],
    },
    {
      year: 1588, yearLabel: { zh: '1588 年', en: '1588' },
      title: { zh: '第谷的折中', en: 'Tycho’s compromise' },
      text: { zh: '第谷发表自己的混合体系：地球静止，太阳绕地球，其余行星绕太阳。它保住了静止的地球，又吸收了日心的几何，还能解释金星的相位。', en: 'Tycho published his hybrid system: Earth stationary, the Sun orbiting Earth, the other planets orbiting the Sun. It kept a still Earth, adopted heliocentric geometry for the planets, and explained the phases of Venus.' },
      supports: ['tycho'], rulesOut: [], challenges: [],
    },
    {
      year: 1609, yearLabel: { zh: '1609 年', en: '1609' },
      title: { zh: '开普勒：火星是椭圆', en: 'Kepler: Mars moves on an ellipse' },
      text: { zh: '开普勒在《新天文学》中提出，火星轨道是椭圆，行星扫过的面积相等。圆形轨道由此被排除。但要注意：在第谷的体系里，火星同样绕太阳运行，椭圆本身并不直接否定它。', en: 'In the Astronomia nova, Kepler argued that Mars moves on an ellipse and that planets sweep equal areas. Circular orbits were ruled out. Note that in Tycho’s system Mars also orbits the Sun, so an ellipse alone does not refute it.' },
      supports: ['kepler'], rulesOut: ['copernicus'], challenges: [],
    },
    {
      year: 1610, yearLabel: { zh: '1610 年', en: '1610' },
      title: { zh: '伽利略的望远镜', en: 'Galileo’s telescope' },
      text: { zh: '伽利略看到木星的四颗卫星绕木星转，又看到金星从细弯月变成大半圆。纯粹的托勒密模型难以容纳这些发现；日心说与第谷的体系都能容纳它们。', en: 'Galileo saw four moons orbiting Jupiter and watched Venus change from a thin crescent to a gibbous disk. Pure Ptolemaic models struggled to accommodate these findings, while both heliocentrism and Tycho’s system could.' },
      supports: ['copernicus', 'tycho', 'kepler'], rulesOut: ['ptolemy'], challenges: [],
    },
    {
      year: 1687, yearLabel: { zh: '1687 年', en: '1687' },
      title: { zh: '牛顿的引力', en: 'Newton’s gravitation' },
      text: { zh: '太阳比地球重得多。若它们靠引力相互束缚，质量小得多的地球不可能让太阳绕它转。第谷的体系在牛顿的力学里站不住脚。', en: 'The Sun is far more massive than Earth. If the two are bound by gravity, a much lighter Earth could not keep the Sun in orbit around it. In Newton’s mechanics, Tycho’s arrangement falls apart.' },
      supports: ['kepler'], rulesOut: ['tycho'], challenges: [],
    },
    {
      year: 1728, yearLabel: { zh: '1720 年代', en: '1720s' },
      title: { zh: '光行差：地球在运动', en: 'Aberration: Earth is moving' },
      text: { zh: '布拉德利发现恒星的视位置有一年一度的微小变化，即光行差。这要求望远镜随地球的运动而微微改变指向，静止的地球无法产生这种效应。', en: 'Bradley found an annual shift in the apparent positions of stars, called aberration. It requires a telescope to tilt slightly as Earth moves, an effect a stationary Earth cannot produce.' },
      supports: ['copernicus', 'kepler'], rulesOut: ['tycho'], challenges: [],
    },
    {
      year: 1838, yearLabel: { zh: '1838 年', en: '1838' },
      title: { zh: '恒星视差', en: 'Stellar parallax' },
      text: { zh: '贝塞尔测得天鹅座 61 的年视差。地球绕日一周，这颗较近的恒星就会相对遥远的背景星来回微移。静止地球的模型预言不存在这种移动。', en: 'Bessel measured the annual parallax of 61 Cygni. As Earth circles the Sun, this nearby star shifts back and forth against distant background stars. A stationary Earth predicts no such shift.' },
      supports: ['copernicus', 'kepler'], rulesOut: [], challenges: [],
    },
    {
      year: 1851, yearLabel: { zh: '1851 年', en: '1851' },
      title: { zh: '傅科摆', en: 'The Foucault pendulum' },
      text: { zh: '傅科在巴黎先贤祠悬挂长摆，摆动平面随时间缓慢转动，直接展示了地球的自转。', en: 'Foucault hung a long pendulum in the Panthéon in Paris. Its plane of swing slowly turned, a direct demonstration of Earth’s rotation.' },
      supports: ['copernicus', 'kepler'], rulesOut: [], challenges: [],
    },
  ],
  models: [
    { id: 'ptolemy', title: { zh: '托勒密地心说', en: 'Ptolemy (geocentric)' }, year: 150 },
    { id: 'copernicus', title: { zh: '哥白尼的圆轨道', en: 'Copernicus (circles)' }, year: 1543 },
    { id: 'tycho', title: { zh: '第谷的混合体系', en: 'Tycho’s hybrid' }, year: 1588 },
    { id: 'kepler', title: { zh: '开普勒–牛顿', en: 'Kepler–Newton' }, year: 1609 },
  ],
  note: {
    zh: '诚实地说：第谷的混合体系并没有在伽利略的时代被推翻。金星的相位与木星的卫星排除的，是纯粹的托勒密模型。光行差、视差和傅科摆排除了静止的地球；牛顿的力学则说明，质量小得多的地球不可能让太阳绕行。被淘汰的，首先是托勒密的体系，以及哥白尼的圆轨道——而不是「日心」这个想法本身。',
    en: 'To be honest: Tycho’s hybrid system was not overturned in Galileo’s time. Venus’s phases and Jupiter’s moons ruled out pure Ptolemaic models. Aberration, parallax and the Foucault pendulum excluded a stationary Earth, and Newton’s mechanics showed that a far lighter Earth could not keep the Sun in orbit. What fell first were Ptolemy’s system and Copernicus’s circular orbits, not the idea of heliocentrism itself.',
  },
};

export const evidence = {
  hook: {
    zh: '一个好的模型不只能解释已经知道的事，还要敢于预言尚未见到的东西。',
    en: 'A good model does more than explain what we already know. It dares to predict what no one has yet seen.',
  },
  items: [
    {
      era: { zh: '1758 年', en: '1758' },
      title: { zh: '哈雷彗星：预言的回归', en: 'Halley’s Comet: a predicted return' },
      text: { zh: '1705 年，哈雷研究了历史上记录的几次彗星，断定其中若干次是同一颗彗星的回归，并预言它将在 1758 年前后再次出现。哈雷已于 1742 年去世。1758 年底，人们看到了它。', en: 'In 1705 Halley studied recorded comets and concluded that several sightings were returns of the same comet, predicting it would reappear around 1758. Halley had died in 1742. At the end of 1758 people saw it.' },
      big: { value: '1758', zh: '预言的兑现', en: 'a prediction kept' },
    },
    {
      era: { zh: '1846 年', en: '1846' },
      title: { zh: '海王星：用计算找到的行星', en: 'Neptune: a planet found by calculation' },
      text: { zh: '天王星的轨道总有些偏差，人们怀疑外面还有一颗行星。勒维耶和亚当斯各自算出了它可能的位置。1846 年，柏林天文台的伽勒在夜空中找到了它，离勒维耶的预测位置约一度。', en: 'Uranus’s orbit showed persistent deviations, suggesting an unseen planet beyond it. Le Verrier and Adams each calculated where it might be. In 1846, Galle at the Berlin Observatory found it within about a degree of Le Verrier’s predicted position.' },
    },
    {
      era: { zh: '1915 年', en: '1915' },
      title: { zh: '牛顿不是终点', en: 'Newton was not the last word' },
      text: { zh: '水星的近日点每世纪前进约 43 角秒，牛顿引力无法完全解释这一点。1915 年，爱因斯坦的广义相对论给出了解释。理论的预言，就是这样不断被新的观测检验。', en: 'Mercury’s perihelion advances by about 43 arcseconds per century, and Newtonian gravity cannot fully account for it. In 1915 Einstein’s general relativity explained it. Theories keep being tested this way, by new observations.' },
      big: { value: '43″', zh: '每世纪，水星近日点的额外进动', en: 'per century: Mercury’s extra perihelion advance' },
    },
  ],
};

export const conclusion = {
  zh: '回头看，日心说的胜出并不是一次灵光乍现，而是一种方法：仔细观察，提出模型，让模型做出能被检验的预测，再用新的证据淘汰或修正它。第谷的精度、开普勒的坚持、伽利略的望远镜、牛顿的引力，哈雷与海王星的预言，光行差、视差和傅科摆——每一步都是这样一次循环。今天，我们把太阳当作理解行星轨道的主要参照；精确计算时，还会考虑太阳与其他天体绕共同质心的运动。',
  en: 'Looking back, heliocentrism did not win in a single flash of insight. It won through a method: observe carefully, propose a model, let the model make predictions that can be tested, then discard or revise it when new evidence arrives. Tycho’s precision, Kepler’s persistence, Galileo’s telescope, Newton’s gravitation, the returns of Halley’s Comet and the discovery of Neptune, aberration, parallax and the Foucault pendulum: each step was one turn of that cycle. Today we treat the Sun as the main reference for planetary orbits, while precise calculations also account for the motion of the Sun and other bodies around their common center of mass.',
};

export const historyImages = {
  ptolemaic: {
    src: '/images/cosmos/history/ptolemaic-cellarius-1100.webp',
    width: 1100, height: 942,
    alt: {
      zh: '托勒密体系的版画：地球位于中心，行星沿本轮与均轮的组合轨道运动。',
      en: 'Engraving of the Ptolemaic system: Earth at the center, with planets moving on combinations of epicycles and deferents.',
    },
    caption: { zh: '托勒密体系：地球在中心', en: 'The Ptolemaic system: Earth at the center' },
    credit: { zh: '安德烈亚斯·塞拉留斯，《宇宙和谐》，1661', en: 'Andreas Cellarius, Harmonia Macrocosmica, 1661' },
  },
  copernican: {
    src: '/images/cosmos/history/copernican-cellarius-1100.webp',
    width: 1100, height: 927,
    alt: {
      zh: '哥白尼体系的版画：太阳居中，行星沿圆形轨道环绕。',
      en: 'Engraving of the Copernican system: the Sun at the center, with planets on circular orbits around it.',
    },
    caption: { zh: '哥白尼体系：太阳居中', en: 'The Copernican system: the Sun at the center' },
    credit: { zh: '安德烈亚斯·塞拉留斯，《宇宙和谐》，1661', en: 'Andreas Cellarius, Harmonia Macrocosmica, 1661' },
  },
  uraniborg: {
    src: '/images/cosmos/history/uraniborg-brahe-1100.webp',
    width: 805, height: 1100,
    alt: {
      zh: '乌拉尼堡的平面图：中央是观测用的主楼，外围是对称的方形布局。',
      en: 'Ground plan of Uraniborg: the main observatory building at the center within a symmetrical square layout.',
    },
    caption: { zh: '乌拉尼堡的平面图（1598）', en: 'Ground plan of Uraniborg (1598)' },
    credit: { zh: '第谷·布拉赫，《天文学复兴的机械》，1598', en: 'Tycho Brahe, Astronomiae instauratae mechanica, 1598' },
  },
  kepler: {
    src: '/images/cosmos/history/kepler-mysterium-1100.webp',
    width: 934, height: 1100,
    alt: {
      zh: '开普勒《宇宙的奥秘》中的行星模型：嵌套的球体与正多面体。',
      en: 'Model of the planets from Kepler’s Mysterium Cosmographicum: nested spheres and regular polyhedra.',
    },
    caption: { zh: '开普勒的正多面体行星模型', en: 'Kepler’s model of the planets with nested polyhedra' },
    credit: { zh: '约翰内斯·开普勒，《宇宙的奥秘》', en: 'Johannes Kepler, Mysterium Cosmographicum' },
  },
};

export const sources = [
  {
    label: { zh: '斯坦福哲学百科 · 斐洛劳斯的宇宙体系', en: 'Stanford Encyclopedia of Philosophy · Philolaus' },
    url: 'https://plato.stanford.edu/entries/philolaus/',
  },
  {
    label: { zh: 'NASA · 行星运动思想史', en: 'NASA · The History of Planetary Motion' },
    url: 'https://science.nasa.gov/earth/earth-observatory/planetary-motion/',
  },
  {
    label: { zh: 'NASA · 轨道与开普勒定律', en: 'NASA · Orbits and Kepler’s Laws' },
    url: 'https://science.nasa.gov/solar-system/orbits-and-keplers-laws/',
  },
  {
    label: { zh: '斯坦福哲学百科 · 牛顿的《原理》', en: 'Stanford Encyclopedia of Philosophy · Newton’s Principia' },
    url: 'https://plato.stanford.edu/entries/newton-principia/',
  },
  {
    label: { zh: '伽利略博物馆 · 金星相位', en: 'Museo Galileo · Phases of Venus' },
    url: 'https://catalogue.museogalileo.it/indepth/PhasesVenus.html',
  },
  {
    label: { zh: '得克萨斯大学奥斯汀分校 · 光行差与恒星视差', en: 'University of Texas at Austin · Aberration and Stellar Parallax' },
    url: 'https://farside.ph.utexas.edu/teaching/355/Surveyhtml/node123.html',
  },
  {
    label: { zh: '维基共享资源 · 安德烈亚斯·塞拉留斯《宇宙和谐》(1661)', en: 'Wikimedia Commons · Andreas Cellarius, Harmonia Macrocosmica (1661)' },
    url: 'https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Hypothesis_Ptolemaica.jpg',
  },
  {
    label: { zh: '维基共享资源 · 塞拉留斯《宇宙和谐》中的哥白尼体系 (1661)', en: 'Wikimedia Commons · Cellarius, Copernican system (1661)' },
    url: 'https://commons.wikimedia.org/wiki/File:Cellarius_Harmonia_Macrocosmica_-_Scenographia_Systematis_Copernicani.jpg',
  },
  {
    label: { zh: '维基共享资源 · 第谷·布拉赫《天文学复兴的机械》(1598)', en: 'Wikimedia Commons · Tycho Brahe, Astronomiae instauratae mechanica (1598)' },
    url: 'https://commons.wikimedia.org/wiki/File:Brahe_Uraniborg_1598.jpg',
  },
  {
    label: { zh: '维基共享资源 · 开普勒《宇宙的奥秘》', en: 'Wikimedia Commons · Kepler, Mysterium Cosmographicum' },
    url: 'https://commons.wikimedia.org/wiki/File:Mysterium_Cosmographicum_solar_system_model.jpg',
  },
];
