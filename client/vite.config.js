import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  plugins: [
    vue(),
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
