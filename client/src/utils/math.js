/**
 * 数学公式转译工具（基于 KaTeX）。
 * 按需加载预排版公式和样式。新增的动态公式仍可使用 KaTeX。
 */
import { shallowRef } from 'vue';
import { stripMathForMeta } from './meta-text';
import { mathPattern, typeset } from './formula';

export { stripMathForMeta };

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (str) => str.replace(/[&<>"']/g, (c) => ESC[c]);

const formulas = shallowRef(null);
const katexRef = shallowRef(null);
const cache = new Map();
let loading = null;
let fallback = null;

function renderPart(katex, part) {
  try {
    return typeset(katex, part);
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

  if (!formulas.value) {
    loading ??= import('virtual:formulas').then(m => {
      formulas.value = m.default;
    }).catch(() => { loading = null; });
    return escapeHtml(stripMathForMeta(text));
  }

  let html = cache.get(text);
  if (html === undefined) {
    const parts = text.split(mathPattern);
    if (parts.some((p, i) => i % 2 && !formulas.value.has(p)) && !katexRef.value) {
      fallback ??= import('katex').then(m => {
        katexRef.value = m.default;
      }).catch(() => { fallback = null; });
      return escapeHtml(stripMathForMeta(text));
    }
    html = parts.map((p, i) => i % 2 ? formulas.value.get(p) ?? renderPart(katexRef.value, p) : escapeHtml(p)).join('');
    cache.set(text, html);
  }
  return html;
}
