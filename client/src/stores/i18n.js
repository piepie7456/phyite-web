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
      earthset: '阿耳忒弥斯 II 号拍摄的地落',
      earthsetAlt: '一弯蓝白色的地球正落向布满陨石坑的月面边缘',
      photoSource: '影像来源',
      solarTitle: '太阳系',
      solarIntro: '拖动三维场景，观察行星公转，按真实比例比较太阳和八大行星的大小。',
      solar: {
        saturnAlt: '土星斜向展开的明亮光环与带状云层',
        entry: '探索三维太阳系',
        backToCosmos: '返回宇宙专题',
        viewerTitle: '三维太阳系',
      },
      skyTitle: '天文观测',
      sky: {
        moon: {
          title: '看见月面起伏',
          description: '在上弦或下弦附近，用双筒望远镜沿月面的明暗交界线观察。斜射的阳光会让环形山的影子更明显。',
          alt: '阿耳忒弥斯 II 号拍摄的月面明暗交界线，环形山投下长长的影子',
          link: '月球观测指南',
        },
        stars: {
          title: '沿星座辨认夜空',
          description: '选一个晴朗的夜晚，找一处远离路灯的开阔地。先让眼睛适应黑暗，再用星图辨认地平线上方的亮星。',
          alt: '从国际空间站望去，银河横过地球边缘上方的夜空',
          link: '查找当月观测目标',
        },
        nebula: {
          title: '寻访猎户座星云',
          description: '找到猎户座腰带上排成一线的三颗星，再往猎户座的剑寻找。黑暗天空下，双筒望远镜能看到一团朦胧的光。',
          alt: '哈勃望远镜拍摄的猎户座星云，彩色云气中散布着恒星',
          link: '认识猎户座星云',
        },
      },
      flightTitle: '人类太空探索',
      mission: {
        quote: '我的一小步，人类一大步',
        quoteOriginal: 'That’s one small step for a\u00a0man, one giant leap for mankind.',
        quoteCredit: '—— 尼尔·阿姆斯特朗',
        link: '查看阿波罗 11 号任务',
        alt: '巴兹·奥尔德林站在布满脚印的月面，头盔面罩映出拍摄照片的阿姆斯特朗',
        photoCredit: '巴兹·奥尔德林在月面 · NASA / 尼尔·阿姆斯特朗',
        apollo: '首次载人登月',
      },
      achievements: {
        title: '航天成就展',
        alt: '一枚中国火箭冲向蓝天，发射台周围腾起大片烟云',
      },
      closing: {
        title: '下次，抬头看。',
        top: '返回页首',
        nav: '宇宙专题导航',
        eclipse: '猎户座飞船拍摄的日食 · NASA',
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
      kicker: 'Explore the Universe',
      observe: 'Start exploring',
      earthset: 'Earthset as seen by Artemis II',
      earthsetAlt: 'A blue and white crescent Earth setting behind the cratered lunar limb',
      photoSource: 'Image source',
      solarTitle: 'The Solar System',
      solarIntro: 'Drag to rotate the 3D scene, watch the planets orbit, and compare the Sun and all eight planets on a common scale.',
      solar: {
        saturnAlt: 'Saturn’s bright diagonal rings and bands of clouds',
        entry: 'Explore the 3D Solar System',
        backToCosmos: 'Back to Cosmos',
        viewerTitle: '3D Solar System',
      },
      skyTitle: 'Observing the Sky',
      sky: {
        moon: {
          title: 'See the Moon’s relief',
          description: 'Near first or last quarter, use binoculars to trace the line between lunar day and night. Low-angle sunlight makes crater shadows easier to see.',
          alt: 'Artemis II’s view of long crater shadows along the boundary between lunar day and night',
          link: 'Moon viewing tips',
        },
        stars: {
          title: 'Find your way by the stars',
          description: 'On a clear night, find an open spot away from streetlights. Let your eyes adjust to the dark, then use a star chart to identify the bright stars above the horizon.',
          alt: 'The Milky Way above Earth’s horizon, photographed from the International Space Station',
          link: 'Find this month’s targets',
        },
        nebula: {
          title: 'Find the Orion Nebula',
          description: 'Find the three stars in Orion’s Belt, then look toward his sword. Under a dark sky, binoculars reveal the nebula as a hazy patch of light.',
          alt: 'Hubble’s view of the Orion Nebula, with stars scattered through colorful clouds of gas',
          link: 'Explore the Orion Nebula',
        },
      },
      flightTitle: 'Human Space Exploration',
      mission: {
        quoteCredit: '— Neil Armstrong',
        link: 'Explore the Apollo 11 mission',
        alt: 'Buzz Aldrin on the Moon, surrounded by footprints, with Armstrong reflected in his visor',
        photoCredit: 'Buzz Aldrin on the Moon · NASA / Neil Armstrong',
        apollo: 'First crewed Moon landing',
      },
      achievements: {
        title: 'Spaceflight Achievements',
        alt: 'A Chinese rocket lifts off through clouds of exhaust beneath a blue sky',
      },
      closing: {
        title: 'Next time, look up.',
        top: 'Back to top',
        nav: 'Cosmos section navigation',
        eclipse: 'A solar eclipse seen from Orion · NASA',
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
