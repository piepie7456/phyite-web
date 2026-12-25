import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
import katex from 'katex';
import { catalog } from './src/data/catalog.js';
import { gravitation, kepler } from './src/data/solar-history.js';
import { messages } from './src/stores/i18n.js';
import { mathPattern, typeset } from './src/utils/formula.js';

// 只输出去重后的公式。中英文共用结果，普通文案仍由客户端转义。
function compileFormulas() {
  const texts = [
    ...catalog.flatMap(a => [a.title, a.summary, a.en.title, a.en.summary]),
    ...Object.values(messages).flatMap(m => [m.explore.axisX, m.explore.axisY, m.notfound.hand]),
    kepler.formula, gravitation.formula,
  ];
  const formulas = new Map();
  for (const text of texts) {
    text.split(mathPattern).forEach((part, index) => {
      if (index % 2 && !formulas.has(part)) formulas.set(part, typeset(katex, part));
    });
  }
  return "import 'katex/dist/katex.min.css'; export default new Map(" + JSON.stringify([...formulas]) + ');';
}

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'standalone-animation-fonts',
      apply: 'build',
      async generateBundle() {
        // 源文件可单独分发。网站里的沙箱页面使用系统字体，避免每个实验重复携带 Inter。
        for (const { file } of catalog) {
          if (!file?.startsWith('/animations/')) continue;
          const html = await readFile(new URL('./public' + file, import.meta.url), 'utf8');
          const source = html.replace(/\/\* BEGIN EMBEDDED INTER \*\/[\s\S]*?\/\* END EMBEDDED INTER \*\//, '');
          if (source !== html) this.emitFile({ type: 'asset', fileName: file.slice(1), source });
        }
      },
    },
    {
      name: 'static-formulas',
      resolveId(id) {
        if (id === 'virtual:formulas') return '\0virtual:formulas';
      },
      load(id) {
        if (id === '\0virtual:formulas') return compileFormulas();
      },
    },
    {
      name: 'katex-woff2',
      enforce: 'pre',
      transform(css, id) {
        if (!id.endsWith('/katex/dist/katex.min.css')) return;
        // Every supported browser handles WOFF2. Skip the older copies in KaTeX's font list.
        return css.replace(/(format\(["']woff2["']\))(?:,\s*url\([^)]*\)\s*format\(["'](?:woff|truetype)["']\))+/g, '$1');
      },
    },
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: {
    port: 5173,
  },
  build: {
    // 生产环境的字体策略只允许同源 URL，保留 KaTeX 小字体的独立文件。
    assetsInlineLimit: (path) => (/\.(woff2?|ttf)$/i.test(path) ? false : undefined),
    reportCompressedSize: false,
    target: 'es2020',
    cssMinify: 'esbuild',
    rollupOptions: {
      output: {
        // 依赖单独成块：业务代码改动时 vendor/katex 的哈希不变，长缓存不失效
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          katex: ['katex'],
        },
      },
    },
  },
});
