/**
 * 过滤文本中的 LaTeX 标记，生成适合 document.title 和 meta description 的纯文本。
 * 不依赖 KaTeX，可放心进入首屏主包。
 */
export function stripMathForMeta(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/\$\$([\s\S]*?)\$\$/g, '$1')
    .replace(/\$([^$\n]+?)\$/g, '$1')
    .replace(/\\mathrm\{([^}]+)\}/g, '$1')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\sin\b/g, 'sin')
    .replace(/\\cos\b/g, 'cos')
    .replace(/\\cdot\b/g, '·')
    .replace(/\\times\b/g, '×')
    .replace(/\\rightarrow\b/g, '→')
    .replace(/\\to\b/g, '→')
    .replace(/\\pi\b/g, 'π')
    .replace(/\\theta\b/g, 'θ')
    .replace(/\\omega\b/g, 'ω')
    .replace(/\\varphi\b/g, 'φ')
    .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/[{}]/g, '')
    .trim();
}
