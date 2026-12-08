/**
 * 界面语言状态（zh / en）。
 * 文案集中在下方 messages；学科/学段名称在 data/taxonomy.js，动画文案内联在 data/catalog.js 的 en 字段。
 * 选择持久化到 localStorage（不可用时静默降级），切换时同步 <html lang>。
 */
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

const STORAGE_KEY = 'phyite_locale';

const messages = {
  zh: {
    a11y: {
      skip: '跳到主要内容',
      menu: '菜单',
      mainNav: '主导航',
      switchLang: '切换语言',
      breadcrumb: '面包屑',
      github: '访问 GitHub 开源项目',
      gitee: '访问 Gitee 开源项目',
      external: '在新窗口打开',
    },
    lang: {
      zh: '简体中文',
      en: 'English',
    },
    nav: {
      home: '主页',
      explore: '探索',
      subjects: '学科',
    },
    discovery: {
      category: '课外探索',
      observations: '观察问题',
    },
    cosmos: {
      kicker: '探索宇宙',
      quote: '宇之表无极，宙之端无穷。',
      quoteTranslation: 'Space knows no bounds; time knows no end.',
      quoteAttribution: '—— 张衡《灵宪》',
      observe: '开始探索',
      earthset: '地落',
      earthsetCredit: '阿耳忒弥斯 II 号 · NASA · 2026.04.06',
      earthsetAlt: '一弯蓝白色的地球正落向布满陨石坑的月面边缘',
      photoAttribution: '图片署名',
      solarTitle: '太阳系',
      solarIntro: '拖动三维场景，观察行星公转，按真实比例比较太阳和八大行星的大小。',
      solar: {
        saturnAlt: '土星斜向展开的明亮光环与带状云层',
        entry: '探索三维太阳系',
        bodies: '太阳系中的星球',
        backToSpace: '返回宇宙专题',
        viewerTitle: '三维太阳系',
      },
      skyTitle: '天文观测',
      sky: {
        solarSystem: {
          title: '太阳系如何运作',
          description: '从中心火和地心说，到日心说与万有引力。看看人们如何用观测和定律解释行星的运动。',
          alt: '太阳、八大行星和轨道的示意图',
          link: '阅读太阳系专题',
        },
        navigation: {
          title: '宇宙航行如何导航',
          description: '飞船怎样知道自己在哪里、正朝哪儿飞？看看无线电测量和光学观测如何帮助飞船修正航线。',
          alt: '哈勃望远镜拍摄的 M66 星系，明亮核心周围可见不对称的旋臂',
          photoCaption: 'M66',
          link: '阅读航天导航专题',
        },
        gallery: {
          title: '星空画廊',
          description: '看哈勃拍摄的棒旋星系、侧视旋涡星系，以及大麦哲伦云中的 N44 超级气泡。',
          alt: '韦布望远镜拍摄的狼蛛星云，橙褐色云气包围着蓝白色星团',
          photoCaption: '狼蛛星云',
          link: '打开星空画廊',
        },
      },
      history: {
        heroKicker: '探索宇宙 · 天文观测',
        speed: '播放速度',
        timeLabel: '日期',
        fromOpposition: '距冲日',
        days: '天',
        contents: '页内目录',
        readTime: '约 12 分钟阅读',
        scrollCue: '向下阅读',
        imageCredit: '公有领域 · 维基共享资源',
        chapter: {
          puzzle: { title: '你是一位古代观星者', kicker: '谜题' },
          models: { title: '四种宇宙模型', kicker: '从中心火到日心说' },
          debate: { title: '两千年的辩论', kicker: '反对者与证据' },
          mars: { title: '火星的 8 角分', kicker: '一个决定' },
          kepler: { title: '开普勒三大定律', kicker: '从圆到椭圆' },
          gravity: { title: '牛顿：把苹果和月亮连起来', kicker: '看不见的拉力' },
          evidence: { title: '理论的预言与胜利', kicker: '证据' },
        },
        playDiagram: '播放',
        pauseDiagram: '暂停',
        orbitLine: '轨道',
        motionTrail: '运动路径',
        orbitLineDescription: '实线表示轨道，虚线表示天体刚经过的路径。',
        distance: '距离',
        relativeForce: '相对引力',
        tryGravity: '拖一拖，看引力如何随距离衰减。',
        tryCannon: '牛顿大炮：把速度调快一点。',
        tryPeriods: '拖一拖，亲手验证开普勒第三定律。',
        moonTitle: '月亮的验算',
        objection: '反对',
        reply: '回应',
        warBoard: '战况',
        status: { alive: '仍可存活', excluded: '已被排除', challenged: '被重大挑战', notYet: '尚未提出' },
        explains: '它能解释',
        struggles: '它的难题',
        sources: '参考资料',
        cannon: {
          launch: '发射速度 v / v₀',
          cosmic: '第一宇宙速度 ≈ 7.9 km/s',
          escape: '第二宇宙速度 ≈ 11.2 km/s',
          hits: '落回地面',
          orbits: '绕地飞行',
          escapes: '逃离地球',
        },
        periods: {
          planet: '选择一颗行星',
          axisA: '半长轴 a（天文单位）',
          periodT: '周期 T（年）',
          slider: '假想的半长轴 a',
          law: '定律 T = a^(3/2)',
          ratio: 'T² ÷ a³',
          measured: '实测',
          hint: '点击行星，查看它的实测数值',
          unitYear: '年',
        },
        marsNote: {
          unitNote: '角分（′）是 1 度的 1/60。月亮的视直径约 30′。',
          moonBar: '月亮的视直径 ≈ 30′',
          errorBar: '误差 8′',
        },
      },
      apollo: {
        back: '返回太空探索',
        hero: '1969 年 7 月',
        meta: '1969.7.16 – 7.24 · 8 天 3 小时',
        readTime: '分钟阅读',
        chapterLabel: '章节',
        play: '播放',
        pause: '暂停',
        speed: '播放速度',
        scrubLabel: '任务时间',
        schematic: '示意图，未按比例',
        credit: '图片来源',
        hopLabel: '起跳速度',
        earthLabel: '地球',
        moonLabel: '月球',
        jumpNote: '相同的起跳速度，月球上的重力只有地球上的约六分之一。',
        sourcesTitle: '参考资料',
        readingCredit: '本文依据 NASA 的阿波罗 11 号任务报告、飞行日志与月面日志撰写。',
      },
      flightTitle: '人类太空探索',
      mission: {
        quote: '我的一小步，人类一大步',
        quoteOriginal: 'That’s one small step for a\u00a0man, one giant leap for mankind.',
        quoteCredit: '—— 尼尔·阿姆斯特朗',
        link: '走进阿波罗 11 号任务',
        alt: '巴兹·奥尔德林站在布满脚印的月面，头盔面罩映出拍摄照片的阿姆斯特朗',
        photoCaption: '奥尔德林在月面',
        photoCredit: '巴兹·奥尔德林在月面 · NASA / 尼尔·阿姆斯特朗',
        apollo: '首次载人登月',
      },
      achievements: {
        title: '航天成就展',
        alt: '一枚中国火箭冲向蓝天，发射台周围腾起大片烟云',
      },
      closing: {
        top: '返回页首',
        art: '韦布望远镜拍摄的船底座星云，蓝色星空下方是橙褐色的宇宙悬崖',
        photoCaption: '宇宙悬崖',
        credit: 'NASA / ESA / CSA / STScI',
      },
      gallery: {
        original: '查看图源',
      },
      bodies: {
        intro: '从太阳出发，按赤道直径由大到小认识八大行星和五颗矮行星，再比较它们离太阳有多远。',
        contents: '页面目录',
        sun: '太阳',
        star: '恒星',
        planets: '八大行星',
        dwarfs: '矮行星',
        order: '距太阳由近到远',
        diameter: '赤道直径',
        solarDiameter: '直径',
        distance: '距太阳的平均距离',
        position: '绕日顺序',
        body: '天体',
        km: '千米',
        temperature: '核心温度',
        sources: '资料来源',
        nasaPlanets: 'NASA · 行星与矮行星的大小和位置',
        nasaSun: 'NASA · 太阳概况',
      },
    },
    home: {
      kicker: 'PhyitE · 理科交互可视化图书馆',
      note: '真的吗？',
      lede1: '当公式能被拖动，定律就不再遥远。',
      lede2: '数学、物理、化学、生物 —— 从初中到大学，用交互动画看懂每一个概念。',
      ctaExplore: '开始探索',
      ctaSubjects: '浏览学科',
      scrollHint: '下拉探索',
      scrollHintAria: '向下滚动查看学科',
      s1: '四门学科，一种看世界的方式',
      s2: '精选动画 · 现在就能玩',
      aboutTitle: '关于我们',
      aboutLead1: '网站由个人开发者制作，我们致力于让每个人体验数字化赋能教育。',
      aboutLead2: '你无需注册账号，即可完全浏览所有内容。',
      aboutOpenSource: '网站完全开源，你可以找到开源项目：',
      countSuffix: '个主题 →',
      quoteCn: '如果说我看得比别人更远，那是因为我站在巨人的肩膀上',
      quoteEn: 'If I have seen further, it is by standing on the shoulders of giants',
      quoteAuthor: '—— 艾萨克·牛顿',
      quoteAuthorEn: '（Isaac Newton）',
    },
    explore: {
      h1a: '选择你的',
      h1b: '坐标',
      axisX: '$x$ · 学科',
      axisY: '$y$ · 学段',
      reset: '清除筛选 ×',
    },
    collection: {
      explore: '探索',
      searchPlaceholder: '搜索主题、关键词…',
      filters: '更多筛选',
      tags: '标签',
      all: '全部',
      onlyReady: '只看可交互的',
      clear: '清除筛选',
      countPre: '共',
      countPost: '个主题',
      emptyHand: '∅ —— 这里暂时是空集。',
      emptyHint: '换个关键词，或者清除筛选试试。',
    },
    player: {
      explore: '探索',
      newWindow: '新窗口打开 ↗',
      fullscreen: '全屏 ⤢',
      loading: '正在铺开草稿纸…',
      loadError: '动画没有加载成功，可能是网络或文件问题。',
      retry: '重新加载',
      about: '说明',
      related: '继续探索',
    },
    catalog: {
      soon: '筹备中',
    },
    notfound: {
      h1: '这个坐标不在定义域内',
      hand: '$f(x)$ is undefined here.',
      back: '回到探索页 →',
    },
    footer: {
      tagline: '交互可视化图书馆',
    },
  },
  en: {
    a11y: {
      skip: 'Skip to content',
      menu: 'Menu',
      mainNav: 'Main navigation',
      switchLang: 'Switch language',
      breadcrumb: 'Breadcrumb',
      github: 'Open the GitHub repository',
      gitee: 'Open the Gitee repository',
      external: 'Opens in a new tab',
    },
    lang: {
      zh: '简体中文',
      en: 'English',
    },
    nav: {
      home: 'Home',
      explore: 'Explore',
      subjects: 'Subjects',
    },
    discovery: {
      category: 'Beyond the Classroom',
      observations: 'Questions to Explore',
    },
    cosmos: {
      kicker: 'Explore Space',
      observe: 'Start exploring',
      earthset: 'Earthset',
      earthsetCredit: 'Artemis II · NASA · 2026.04.06',
      earthsetAlt: 'A blue and white crescent Earth setting behind the cratered lunar limb',
      photoAttribution: 'Image credit',
      solarTitle: 'The Solar System',
      solarIntro: 'Drag to rotate the 3D scene, watch the planets orbit, and compare the Sun and all eight planets on a common scale.',
      solar: {
        saturnAlt: 'Saturn’s bright diagonal rings and bands of clouds',
        entry: 'Explore the 3D Solar System',
        bodies: 'Worlds of the Solar System',
        backToSpace: 'Back to Space',
        viewerTitle: '3D Solar System',
      },
      skyTitle: 'Observing the Sky',
      sky: {
        solarSystem: {
          title: 'How the Solar System Works',
          description: 'From the central fire and geocentrism to heliocentrism and gravity, follow the observations and laws that explain planetary motion.',
          alt: 'Illustration of the Sun, eight planets and their orbits',
          link: 'Read the solar system guide',
        },
        navigation: {
          title: 'How Spacecraft Navigate',
          description: 'How does a spacecraft know where it is and where it is headed? See how radio tracking and optical observations help it correct its course.',
          alt: 'Hubble’s view of galaxy M66, with uneven spiral arms around its bright core',
          photoCaption: 'M66',
          link: 'Explore spacecraft navigation',
        },
        gallery: {
          title: 'Space Gallery',
          description: 'See Hubble’s views of barred spirals, an edge-on galaxy and the N44 superbubble in the Large Magellanic Cloud.',
          alt: 'The Webb telescope’s view of the Tarantula Nebula, with orange-brown clouds surrounding a blue-white star cluster',
          photoCaption: 'Tarantula Nebula',
          link: 'Open the Space Gallery',
        },
      },
      history: {
        heroKicker: 'Exploring the Universe · Astronomy',
        speed: 'Playback speed',
        timeLabel: 'Date',
        fromOpposition: 'from opposition',
        days: 'days',
        contents: 'On this page',
        readTime: '~12 min read',
        scrollCue: 'Scroll to read',
        imageCredit: 'Public domain · Wikimedia Commons',
        chapter: {
          puzzle: { title: 'You Are an Ancient Stargazer', kicker: 'The puzzle' },
          models: { title: 'Four Cosmic Models', kicker: 'From the Central Fire to the Sun at the center' },
          debate: { title: 'Two Thousand Years of Argument', kicker: 'Skeptics and evidence' },
          mars: { title: 'Mars and the Eight Arcminutes', kicker: 'A decision' },
          kepler: { title: 'Kepler’s Three Laws', kicker: 'From circles to ellipses' },
          gravity: { title: 'Newton: Connecting the Apple and the Moon', kicker: 'An invisible pull' },
          evidence: { title: 'Predictions and Victories', kicker: 'Evidence' },
        },
        playDiagram: 'Play',
        pauseDiagram: 'Pause',
        orbitLine: 'Orbit',
        motionTrail: 'Motion trail',
        orbitLineDescription: 'Solid lines mark orbits. Dashed lines trace the bodies’ recent motion.',
        distance: 'Distance',
        relativeForce: 'Relative force',
        tryGravity: 'Drag to see how gravity weakens with distance.',
        tryCannon: 'Newton’s cannon: try a faster launch.',
        tryPeriods: 'Drag to check Kepler’s third law yourself.',
        moonTitle: 'The Moon check',
        objection: 'Objection',
        reply: 'Reply',
        warBoard: 'Scoreboard',
        status: { alive: 'Still viable', excluded: 'Ruled out', challenged: 'Seriously challenged', notYet: 'Not yet proposed' },
        explains: 'What it explains',
        struggles: 'Where it struggles',
        sources: 'References',
        cannon: {
          launch: 'Launch speed v / v₀',
          cosmic: 'First cosmic velocity ≈ 7.9 km/s',
          escape: 'Escape velocity ≈ 11.2 km/s',
          hits: 'Falls back to the ground',
          orbits: 'Orbits Earth',
          escapes: 'Escapes Earth',
        },
        periods: {
          planet: 'Choose a planet',
          axisA: 'Semimajor axis a (AU)',
          periodT: 'Period T (years)',
          slider: 'Imagined semimajor axis a',
          law: 'Law T = a^(3/2)',
          ratio: 'T² ÷ a³',
          measured: 'Measured',
          hint: 'Click a planet to see its measured values',
          unitYear: 'yr',
        },
        marsNote: {
          unitNote: 'An arcminute (′) is 1/60 of a degree. The Moon’s apparent diameter is about 30′.',
          moonBar: 'Moon’s apparent diameter ≈ 30′',
          errorBar: 'Error 8′',
        },
      },
      apollo: {
        back: 'Back to Space Exploration',
        hero: 'July 1969',
        meta: 'July 16–24, 1969 · 8 days 3 hours',
        readTime: 'min read',
        chapterLabel: 'Chapter',
        play: 'Play',
        pause: 'Pause',
        speed: 'Playback speed',
        scrubLabel: 'Mission time',
        schematic: 'Schematic, not to scale',
        credit: 'Image credit',
        hopLabel: 'Take-off speed',
        earthLabel: 'Earth',
        moonLabel: 'Moon',
        jumpNote: 'At the same take-off speed, lunar gravity is about one sixth of Earth’s.',
        sourcesTitle: 'References',
        readingCredit: 'Based on NASA’s Apollo 11 Mission Report, the Apollo 11 Flight Journal and the Apollo Lunar Surface Journal.',
      },
      flightTitle: 'Human Space Exploration',
      mission: {
        quoteCredit: '— Neil Armstrong',
        link: 'Explore the Apollo 11 mission',
        alt: 'Buzz Aldrin on the Moon, surrounded by footprints, with Armstrong reflected in his visor',
        photoCaption: 'Aldrin on the Moon',
        photoCredit: 'Buzz Aldrin on the Moon · NASA / Neil Armstrong',
        apollo: 'First crewed Moon landing',
      },
      achievements: {
        title: 'Spaceflight Achievements',
        alt: 'A Chinese rocket lifts off through clouds of exhaust beneath a blue sky',
      },
      closing: {
        top: 'Back to top',
        art: 'Webb’s Cosmic Cliffs in the Carina Nebula, with orange-brown clouds beneath a blue star field',
        photoCaption: 'Cosmic Cliffs',
        credit: 'NASA / ESA / CSA / STScI',
      },
      gallery: {
        original: 'Image source',
      },
      bodies: {
        intro: 'Start with the Sun, then meet the eight planets and five dwarf planets by equatorial diameter, largest first. Compare their distances from the Sun at the end.',
        contents: 'On this page',
        sun: 'The Sun',
        star: 'Star',
        planets: 'The Eight Planets',
        dwarfs: 'Dwarf Planets',
        order: 'Order from the Sun',
        diameter: 'Equatorial diameter',
        solarDiameter: 'Diameter',
        distance: 'Average distance from the Sun',
        position: 'Order from Sun',
        body: 'World',
        km: 'km',
        temperature: 'Core temperature',
        sources: 'Sources',
        nasaPlanets: 'NASA · Sizes and locations of planets and dwarf planets',
        nasaSun: 'NASA · Sun facts',
      },
    },
    home: {
      kicker: 'PhyitE · Interactive Science Visualization Library',
      note: 'Really?',
      lede1: 'When formulas can be dragged, laws are no longer distant.',
      lede2: 'Mathematics, physics, chemistry and biology — from junior high to university, understand every concept through interactive animations.',
      ctaExplore: 'Start Exploring',
      ctaSubjects: 'Browse Subjects',
      scrollHint: 'Scroll to explore',
      scrollHintAria: 'Scroll down to browse subjects',
      s1: 'Four subjects, one way of seeing the world',
      s2: 'Featured animations · playable right now',
      aboutTitle: 'About Us',
      aboutLead1: 'Built by an individual developer, PhyitE is dedicated to making interactive digital education accessible to everyone.',
      aboutLead2: 'You can freely explore all content without creating an account.',
      aboutOpenSource: 'The site is completely open source — find the repositories here:',
      countSuffix: 'topics →',
      quoteCn: '如果说我看得比别人更远，那是因为我站在巨人的肩膀上',
      quoteEn: 'If I have seen further, it is by standing on the shoulders of giants',
      quoteAuthor: '—— Isaac Newton',
      quoteAuthorEn: '（艾萨克·牛顿）',
    },
    explore: {
      h1a: 'Pick your',
      h1b: 'coordinates',
      axisX: '$x$ · Subject',
      axisY: '$y$ · Stage',
      reset: 'Clear filters ×',
    },
    collection: {
      explore: 'Explore',
      searchPlaceholder: 'Search topics, keywords…',
      filters: 'More filters',
      tags: 'Tags',
      all: 'All',
      onlyReady: 'Interactive only',
      clear: 'Clear filters',
      countPre: '',
      countPost: 'topics in total',
      emptyHand: '∅ — this cell is empty for now.',
      emptyHint: 'Try another keyword, or clear the filters.',
    },
    player: {
      explore: 'Explore',
      newWindow: 'Open in New Tab ↗',
      fullscreen: 'Fullscreen ⤢',
      loading: 'Spreading out the scratch paper…',
      loadError: 'The animation did not load. This may be a network or file problem.',
      retry: 'Try again',
      about: 'About',
      related: 'Keep Exploring',
    },
    catalog: {
      soon: 'Coming soon',
    },
    notfound: {
      h1: 'This coordinate is outside the domain',
      hand: '$f(x)$ is undefined here.',
      back: 'Back to Explore →',
    },
    footer: {
      tagline: 'Interactive Visualization Library',
    },
  },
};

function lookup(dict, path) {
  let cur = dict;
  for (const k of path.split('.')) cur = cur?.[k];
  return typeof cur === 'string' ? cur : null;
}

function readStoredLocale() {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
  } catch {
    return null;
  }
}

function persistLocale(lang) {
  try {
    localStorage?.setItem(STORAGE_KEY, lang);
  } catch {
    // 隐私模式 / 存储被禁用：仅本次会话生效。
  }
}

function applyHtmlLang(lang) {
  if (typeof document !== 'undefined') document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
}

export const useI18n = defineStore('i18n', () => {
  const saved = readStoredLocale();
  const locale = ref(saved === 'en' ? 'en' : 'zh');
  applyHtmlLang(locale.value);

  const isEn = computed(() => locale.value === 'en');

  function setLocale(lang) {
    if (lang !== 'zh' && lang !== 'en') return;
    locale.value = lang;
    persistLocale(lang);
    applyHtmlLang(lang);
  }

  function t(path) {
    return lookup(messages[locale.value], path) ?? lookup(messages.zh, path) ?? path;
  }

  return {
    locale,
    isEn,
    setLocale,
    t,
  };
});
