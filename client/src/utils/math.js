/**
 * 数学公式转译工具（基于 KaTeX）。
 * KaTeX 及其样式按需异步加载，不进入首屏主包；加载完成前先输出纯文本，完成后响应式刷新。
 */
import { shallowRef } from 'vue';
import { stripMathForMeta } from './meta-text';

export { stripMathForMeta };

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (str) => str.replace(/[&<>"']/g, (c) => ESC[c]);

const MATH_RE = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/;
const katexRef = shallowRef(null);
const cache = new Map();
let loading = null;

function loadKatex() {
  loading ??= Promise.all([import('katex'), import('katex/dist/katex.min.css')]).then(([m]) => {
    katexRef.value = m.default;
  });
  return loading;
}

function renderPart(katex, part) {
  const display = part.startsWith('$$') && part.length >= 4;
  const tex = part.slice(display ? 2 : 1, display ? -2 : -1).trim();
  try {
    return katex.renderToString(tex, { displayMode: display, throwOnError: false });
  } catch {
    return escapeHtml(part);
  }
}

/**
 * 将包含 $...$ 或 $$...$$ 的文本转换为 HTML 字符串，普通文本自动转义。
 * 在 computed/渲染函数中调用即可在 KaTeX 就绪后自动更新。
 */
export function renderMathToHtml(text) {
  if (!text || typeof text !== 'string') return '';
  if (!text.includes('$')) return escapeHtml(text);

  const katex = katexRef.value;
  if (!katex) {
    loadKatex();
    return escapeHtml(stripMathForMeta(text));
  }

  let html = cache.get(text);
  if (html === undefined) {
    html = text.split(MATH_RE).map((p, i) => (!p ? '' : i % 2 ? renderPart(katex, p) : escapeHtml(p))).join('');
    cache.set(text, html);
  }
  return html;
}
