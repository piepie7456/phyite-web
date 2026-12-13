// 构建期与运行时共用相同的公式边界和渲染选项。
export const mathPattern = /(\$\$[\s\S]*?\$\$|\$[^$\n]+?\$)/;

export function typeset(katex, part) {
  const displayMode = part.startsWith('$$') && part.length >= 4;
  const n = displayMode ? 2 : 1;
  return katex.renderToString(part.slice(n, -n).trim(), { displayMode, throwOnError: false });
}
