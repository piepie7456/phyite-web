export const planetFactsSource = 'https://science.nasa.gov/solar-system/planets/planet-sizes-and-locations-in-our-solar-system/';
export const sunFactsSource = 'https://science.nasa.gov/sun/facts/';

export const sun = {
  id: 'sun', name: '太阳', en: 'The Sun', diameter: 1400000, coreTemperature: 15000000,
  description: '太阳是太阳系的中心恒星。它由炽热的等离子体构成，核心的核聚变释放能量。太阳的引力维系着行星、小行星和彗星的轨道。',
  descriptionEn: 'The Sun is the star at the center of our solar system. Nuclear fusion powers this sphere of hot plasma, and its gravity keeps the planets, asteroids and comets in orbit.',
  credit: 'NASA / GSFC / Solar Dynamics Observatory',
};

// 两组天体都按资料页给出的赤道直径从大到小排列。大小与平均距离单位为千米。
export const planets = [
  {
    id: 'jupiter', name: '木星', en: 'Jupiter', diameter: 142984, distance: 778000000, orbit: 5,
    description: '木星是最大的行星。它的彩色云带被强风分隔，大红斑是一场延续至今的巨大风暴。',
    descriptionEn: 'Jupiter is the largest planet. Strong winds divide its colorful cloud bands, and the Great Red Spot is an immense, long-lived storm.',
    credit: 'Kevin M. Gill (CC BY) / NASA / JPL-Caltech / SwRI / MSSS',
  },
  {
    id: 'saturn', name: '土星', en: 'Saturn', diameter: 120536, distance: 1400000000, orbit: 6,
    description: '土星是第二大的行星。一圈圈光环由大小不一的冰粒和岩石碎片组成。',
    descriptionEn: 'Saturn is the second-largest planet. Its rings are made of countless pieces of ice and rock of many sizes.',
    credit: 'NASA / JPL-Caltech / Space Science Institute',
  },
  {
    id: 'uranus', name: '天王星', en: 'Uranus', diameter: 51118, distance: 2900000000, orbit: 7,
    description: '天王星是第三大的行星。这颗蓝绿色的冰巨星自转轴倾斜很大，几乎是侧躺着绕太阳运行。',
    descriptionEn: 'Uranus ranks third in size. Its axis tilts so far that this blue-green ice giant circles the Sun nearly on its side.',
    credit: 'NASA / JPL-Caltech',
  },
  {
    id: 'neptune', name: '海王星', en: 'Neptune', diameter: 49528, distance: 4500000000, orbit: 8,
    description: '海王星是离太阳最远的行星，体积比天王星略小。它寒冷的大气中有高速风和明亮的云带。',
    descriptionEn: 'Neptune is the outermost planet and is slightly smaller than Uranus. Powerful winds move bright clouds through its cold atmosphere.',
    credit: 'NASA / JPL-Caltech',
  },
  {
    id: 'earth', name: '地球', en: 'Earth', diameter: 12756, distance: 149700000, orbit: 3,
    description: '地球是最大的岩石行星，海洋覆盖了大部分表面，也是目前唯一已知存在生命的天体。',
    descriptionEn: 'Earth is the largest rocky planet. Ocean covers most of its surface, and it is the only world known to support life.',
    credit: 'NASA / Apollo 17',
  },
  {
    id: 'venus', name: '金星', en: 'Venus', diameter: 12104, distance: 108000000, orbit: 2,
    description: '金星大小与地球接近。浓厚的二氧化碳大气困住热量，使它成为太阳系中表面最热的行星。',
    descriptionEn: 'Venus is close to Earth in size. Its thick carbon dioxide atmosphere traps enough heat to make its surface the hottest of any planet.',
    credit: 'NASA / JPL-Caltech',
  },
  {
    id: 'mars', name: '火星', en: 'Mars', diameter: 6792, distance: 227900000, orbit: 4,
    description: '火星的直径只有地球的一半多一点。表面的氧化铁使它泛红，照片中央横贯着水手号峡谷。',
    descriptionEn: 'Mars is a little over half as wide as Earth. Iron oxides redden its surface, and Valles Marineris cuts across the center of this view.',
    credit: 'NASA / Viking 1',
  },
  {
    id: 'mercury', name: '水星', en: 'Mercury', diameter: 4880, distance: 58000000, orbit: 1,
    description: '水星是最小、也最靠近太阳的行星。它几乎没有能保温的大气，遍布撞击坑的表面昼夜温差很大。',
    descriptionEn: 'Mercury is both the smallest planet and the closest to the Sun. Its cratered surface experiences large day-to-night temperature swings.',
    credit: 'NASA / Johns Hopkins APL / Carnegie Institution of Washington',
  },
];

export const dwarfPlanets = [
  {
    id: 'pluto', name: '冥王星', en: 'Pluto', diameter: 2377, distance: 5900000000,
    description: '冥王星位于柯伊伯带。新视野号拍到了它醒目的心形亮区，其中一部分是一片氮冰平原。',
    descriptionEn: 'Pluto lies in the Kuiper Belt. New Horizons photographed its distinctive bright heart, part of which is a plain of nitrogen ice.',
    credit: 'NASA / JHUAPL / SwRI',
  },
  {
    id: 'eris', name: '阋神星', en: 'Eris', diameter: 2326, distance: 10000000000,
    description: '阋神星的直径与冥王星相近，平均距离却远得多。图为它和卫星阋卫一的艺术示意。',
    descriptionEn: 'Eris is nearly the size of Pluto but orbits much farther from the Sun on average. This illustration shows Eris and its moon Dysnomia.',
    credit: 'NASA / JPL-Caltech',
  },
  {
    id: 'haumea', name: '妊神星', en: 'Haumea', diameter: 1740, distance: 6500000000,
    description: '妊神星自转很快，形状明显拉长。这张哈勃影像记录了中央的妊神星和两颗卫星。',
    descriptionEn: 'Haumea spins rapidly and has a markedly elongated shape. This Hubble image shows Haumea at the center with its two moons.',
    credit: 'NASA / ESA / D. Ragozzine; processing by Gladys Kober',
  },
  {
    id: 'makemake', name: '鸟神星', en: 'Makemake', diameter: 1434, distance: 6900000000,
    description: '鸟神星是柯伊伯带中一颗寒冷的矮行星。图为它和卫星 MK 2 的艺术示意。',
    descriptionEn: 'Makemake is a cold dwarf planet in the Kuiper Belt. The illustration shows it alongside its small moon, nicknamed MK 2.',
    credit: 'NASA',
  },
  {
    id: 'ceres', name: '谷神星', en: 'Ceres', diameter: 964, distance: 413000000,
    description: '谷神星位于火星和木星之间的主小行星带。黎明号在它的撞击坑中拍到了显眼的亮斑。',
    descriptionEn: 'Ceres orbits in the main asteroid belt between Mars and Jupiter. The Dawn spacecraft photographed conspicuous bright deposits in its craters.',
    credit: 'NASA / JPL-Caltech / UCLA / MPS / DLR / IDA',
  },
];
