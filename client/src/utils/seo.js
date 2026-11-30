/**
 * 页面元信息：标题、描述、canonical 与 Open Graph。
 * SPA 没有服务端渲染，至少在路由切换时把当前页面的信息写回 <head>，
 * 让分享卡片、浏览器标签与爬虫拿到一致的结果。
 */
import { stripMathForMeta } from './meta-text';

const SITE = 'https://phyite.cn';
const DEFAULT_TITLE = 'PhyitE · Physics is too Easy';
const DEFAULT_DESCRIPTION =
  'PhyitE — 用交互式动画看懂数学、物理、化学与生物。覆盖初中、高中、大学，纯静态、无需登录。';

function upsertMeta(selector, attrs) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
}

export function applyMeta({ title, description, path = '/', noindex = false } = {}) {
  if (typeof document === 'undefined') return;

  const cleanTitle = title ? stripMathForMeta(title) : '';
  const cleanDesc = description ? stripMathForMeta(description) : DEFAULT_DESCRIPTION;
  const fullTitle = cleanTitle ? `${cleanTitle} · PhyitE` : DEFAULT_TITLE;
  const desc = cleanDesc || DEFAULT_DESCRIPTION;
  const url = `${SITE}${path}`;

  document.title = fullTitle;
  upsertMeta('meta[name="robots"]', { name: 'robots', content: noindex ? 'noindex,nofollow' : 'index,follow' });
  upsertMeta('meta[name="description"]', { name: 'description', content: desc });
  upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
  upsertMeta('meta[property="og:description"]', { property: 'og:description', content: desc });
  upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
  upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
  upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: desc });

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (noindex) {
    canonical?.remove();
    return;
  }
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

export function applyRouteMeta(meta, path, isEn) {
  if (!meta || meta.title === undefined) return;
  const title = isEn ? (meta.titleEn ?? meta.title) : meta.title;
  const description = isEn ? (meta.descriptionEn ?? meta.description) : meta.description;
  applyMeta({ title, description, path, noindex: Boolean(meta.noindex) });
}

export { SITE, DEFAULT_TITLE, DEFAULT_DESCRIPTION };
