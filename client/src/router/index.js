/**
 * 路由表。
 * - 首页同步导入（首屏），其余视图按路由代码分割、按需加载；
 * - collection / player 进入前校验参数，非法 subject/stage/id 重定向到 404；
 * - 筛选状态保存在 query 中（如 /explore?subject=physics），便于分享与返回；
 * - 标题/描述/canonical 由 utils/seo.js 统一写回 <head>。
 */
import { createRouter, createWebHistory } from 'vue-router';
import { subjectById, stageById } from '@/data/taxonomy';
import { findAnimation } from '@/data/catalog';
import { discoveryTopics } from '@/data/discovery';
import { useI18n } from '@/stores/i18n';
import { applyRouteMeta } from '@/utils/seo';
import HomeView from '@/views/HomeView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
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
      component: topic.id === 'cosmos'
        ? () => import('@/views/CosmosView.vue')
        : () => import('@/views/DiscoveryView.vue'),
      props: topic.id === 'cosmos' ? false : { topic },
      meta: {
        discovery: true,
        title: topic.name,
        titleEn: topic.en,
        description: topic.description,
        descriptionEn: topic.descriptionEn,
      },
    })),
    {
      path: '/discover/cosmos/solar-system',
      redirect: { name: 'discovery-cosmos', hash: '#cosmos-solar-system' },
    },
    {
      path: '/discover/cosmos/solar-system/viewer',
      name: 'cosmos-solar-viewer',
      component: () => import('@/views/SolarSystemViewer.vue'),
      meta: {
        discovery: true,
        title: '三维太阳系',
        titleEn: '3D Solar System',
        noindex: true,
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
  scrollBehavior: (to, _from, saved) => {
    if (saved) return saved;
    if (to.hash) {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      return { el: to.hash, behavior: reduce ? 'auto' : 'smooth' };
    }
    return { top: 0 };
  },
});

router.afterEach((to) => {
  applyRouteMeta(to.meta, to.path, useI18n().isEn);
});

export default router;
