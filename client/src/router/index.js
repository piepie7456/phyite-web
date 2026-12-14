/**
 * 路由表。
 * - 所有视图按路由代码分割、按需加载；
 * - collection / player 进入前校验参数，非法 subject/stage/id 重定向到 404；
 * - 筛选状态保存在 query 中（如 /explore?subject=physics），便于分享与返回；
 * - 标题/描述/canonical 由 utils/seo.js 统一写回 <head>。
 */
import { createRouter, createWebHistory } from 'vue-router';
import { subjectById, stageById } from '@/data/taxonomy';
import { findAnimation } from '@/data/catalog';
import { earthset } from '@/data/cosmos-hero';
import { discoveryTopics } from '@/data/discovery';
import { useI18n } from '@/stores/i18n';
import { applyRouteMeta } from '@/utils/seo';

let earthsetPreload;

function preloadEarthset() {
  if (earthsetPreload) return;
  const link = document.createElement('link');
  if (!('imageSrcset' in link)) return;

  // 预加载 AVIF 候选：与 <picture> 实际选择的文件一致，避免同时下载 WebP 和 AVIF 两份。
  // 不支持 AVIF 的浏览器会忽略这条 type，不影响正常加载。
  link.rel = 'preload';
  link.as = 'image';
  link.type = 'image/avif';
  link.fetchPriority = 'high';
  link.imageSrcset = earthset.avifSrcset;
  link.imageSizes = earthset.sizes;
  document.head.append(link);
  earthsetPreload = link;
}

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
      meta: {
        title: '',
        titleEn: '',
        description: '用可以拖动的交互动画学习数学、物理、化学与生物，覆盖初中、高中、大学。纯静态、无需登录。',
        descriptionEn: 'Learn mathematics, physics, chemistry and biology through interactive animations — junior high to university. Static and login-free.',
      },
    },
    {
      path: '/explore',
      name: 'explore',
      component: () => import('@/views/ExploreView.vue'),
      meta: {
        title: '学科',
        titleEn: 'Subjects',
        description: '按学科、学段、关键词与标签查找交互动画。',
        descriptionEn: 'Explore interactive animations by subject, stage, keyword and tag.',
      },
    },
    {
      path: '/explore/:subject/:stage',
      name: 'collection',
      component: () => import('@/views/CollectionView.vue'),
      beforeEnter: (to) => (subjectById[to.params.subject] && stageById[to.params.stage] ? true : { name: 'not-found', params: { p: to.path.slice(1).split('/') } }),
    },
    ...discoveryTopics.map((topic) => ({
      path: `/discover/${topic.id}`,
      name: `discovery-${topic.id}`,
      component: topic.id === 'space'
        ? () => import('@/views/CosmosView.vue')
        : () => import('@/views/DiscoveryView.vue'),
      beforeEnter: topic.id === 'space' ? preloadEarthset : undefined,
      props: topic.id === 'space' ? false : { topic },
      meta: {
        discovery: true,
        title: topic.name,
        titleEn: topic.en,
        description: topic.description,
        descriptionEn: topic.descriptionEn,
      },
    })),
    {
      path: '/discover/space/solar-system',
      redirect: { name: 'discovery-space', hash: '#space-solar-system' },
    },
    {
      path: '/discover/space/solar-system/viewer',
      name: 'space-solar-viewer',
      component: () => import('@/views/SolarSystemViewer.vue'),
      meta: {
        discovery: true,
        title: '三维太阳系',
        titleEn: '3D Solar System',
        noindex: true,
      },
    },
    {
      path: '/discover/space/solar-system/planets',
      name: 'space-planets',
      component: () => import('@/views/SolarBodiesView.vue'),
      meta: {
        discovery: true,
        title: '太阳系中的星球',
        titleEn: 'Worlds of the Solar System',
        description: '认识太阳、八大行星和五颗矮行星，比较它们的大小与轨道位置。',
        descriptionEn: 'Meet the Sun, eight planets and five dwarf planets, and compare their sizes and distances.',
      },
    },
    {
      path: '/discover/space/solar-system/how-it-works',
      name: 'space-how-it-works',
      component: () => import('@/views/SolarHistoryView.vue'),
      meta: {
        discovery: true,
        title: '太阳系如何运作',
        titleEn: 'How the Solar System Works',
        description: '从屈原的《天问》出发，对照地心、日心与第谷体系，用火星逆行、金星相位和恒星视差检验地球是否在运动。',
        descriptionEn: 'Compare Ptolemy, Copernicus and Tycho using retrograde Mars, the phases of Venus and stellar parallax.',
      },
    },
    {
      path: '/discover/space/solar-system/how-it-works/models',
      name: 'space-models',
      component: () => import('@/views/CosmicModelsView.vue'),
      meta: {
        discovery: true,
        title: '古人怎样想象宇宙',
        titleEn: 'Eight Visions of the Cosmos',
        description: '比较中心火、同心天球、地球自转、卡佩拉体系、无限宇宙与中国古代的盖天、浑天、宣夜三说。',
        descriptionEn: 'Compare eight historical pictures of the universe, from the central fire to three early Chinese cosmologies.',
      },
    },
    {
      path: '/discover/space/aviation',
      name: 'space-aviation',
      component: () => import('@/views/AviationView.vue'),
      meta: {
        discovery: true,
        title: '航空技术进步',
        titleEn: 'Advances in Aviation',
        description: '从热气球、飞艇、螺旋桨飞机到喷气客机，通过风洞实验和中国商飞 C919 三维模型探索航空技术进步。',
        descriptionEn: 'From balloons and airships to propeller planes and jets, explore flight with a wind tunnel and a 3D COMAC C919.',
      },
    },
    {
      path: '/discover/space/spaceflight',
      name: 'space-spaceflight',
      component: () => import('@/views/SpaceflightView.vue'),
      meta: {
        discovery: true,
        title: '人类太空探索',
        titleEn: 'Human Space Exploration',
        description: '从 V-2 火箭与火箭方程出发，了解人造卫星、载人航天、登月、旅行者计划、国际空间站和星舰。',
        descriptionEn: 'Explore rocket physics, Sputnik, Gagarin, Apollo 11, Voyager, the International Space Station and Starship.',
      },
    },
    {
      path: '/discover/space/achievements',
      name: 'space-achievements',
      component: () => import('@/views/SpaceAchievementsView.vue'),
      meta: {
        discovery: true,
        title: '航天成就展：从天空到太空',
        titleEn: 'Spaceflight Achievements: From the Sky to Space',
        description: '从热气球、莱特飞行者到空间站与火星车，按时间讲述人类离开地面、进入太空的重要成就。',
        descriptionEn: 'From hot-air balloons and the Wright Flyer to space stations and Mars rovers, the milestones of humanity leaving the ground and entering space.',
      },
    },
    {
      path: '/discover/space/apollo-11',
      name: 'space-apollo-11',
      component: () => import('@/views/ApolloMissionView.vue'),
      meta: {
        discovery: true,
        title: '阿波罗 11 号：第一次踏上另一个世界',
        titleEn: 'Apollo 11: The First Step onto Another World',
        description: '1969 年 7 月，阿姆斯特朗与奥尔德林在月面留下脚印，柯林斯在轨道上等待。从发射、登月到返回，按时间线讲述阿波罗 11 号的八天。',
        descriptionEn: 'In July 1969, Armstrong and Aldrin left footprints on the Moon while Collins waited in lunar orbit. Follow Apollo 11 from launch and landing to the splashdown eight days later.',
      },
    },
    {
      path: '/discover/space/navigation',
      name: 'space-navigation',
      component: () => import('@/views/SpaceNavigationView.vue'),
      meta: {
        discovery: true,
        title: '宇宙航行如何导航',
        titleEn: 'How Spacecraft Navigate',
        description: '从无线电测距到恒星视差与脉冲星定位，了解飞船如何在太阳系内跟踪航线，以及星际航行可以采用哪些自主导航策略。',
        descriptionEn: 'Explore radio ranging, stellar parallax and pulsar navigation, from tracking spacecraft in the solar system to autonomous navigation between stars.',
      },
    },
    {
      path: '/discover/space/gallery',
      name: 'space-gallery',
      component: () => import('@/views/SpaceGalleryView.vue'),
      meta: {
        discovery: true,
        title: '星空画廊',
        titleEn: 'Space Gallery',
        description: '浏览哈勃拍摄的六座星系和 N44 超级气泡，并查看 NASA 原始图源。',
        descriptionEn: 'Browse Hubble’s images of six galaxies and the N44 superbubble with their original NASA sources.',
      },
    },
    {
      path: '/a/:id',
      name: 'player',
      component: () => import('@/views/PlayerView.vue'),
      beforeEnter: (to) => (findAnimation(to.params.id)?.file ? true : { name: 'not-found', params: { p: to.path.slice(1).split('/') } }),
    },
    {
      path: '/:p(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: {
        title: '页面不存在',
        titleEn: 'Page Not Found',
        description: '这个地址不在 PhyitE 的定义域内，回到探索页继续浏览。',
        descriptionEn: 'This address is outside PhyitE’s domain. Head back to Explore to keep browsing.',
        noindex: true,
      },
    },
  ],
  scrollBehavior: (to, from, saved) => {
    if (saved) return { ...saved, behavior: 'instant' };
    if (to.name === 'explore' && from.name === 'explore' && to.hash === from.hash) return false;
    if (to.hash) {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const el = document.getElementById(to.hash.slice(1));
      // 延伸阅读按需挂载，组件就绪后会定位到对应章节。
      if (!el && to.name === 'space-how-it-works') return false;
      const top = el ? Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
      return { el: el ?? to.hash, top, behavior: reduce || from.path !== to.path ? 'instant' : 'smooth' };
    }
    return { top: 0, behavior: 'instant' };
  },
});

router.afterEach((to) => {
  if (to.name !== 'discovery-space' && earthsetPreload) {
    earthsetPreload.remove();
    earthsetPreload = undefined;
  }
  applyRouteMeta(to.meta, to.path, useI18n().isEn);
});

export default router;
