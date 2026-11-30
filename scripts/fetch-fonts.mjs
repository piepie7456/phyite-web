/**
 * 字体自托管脚本：从 fonts.font.im（Google Fonts 镜像）拉取全站所需字体的
 * CSS 与 woff2 分片，落到 client/public/fonts/，并生成 fonts.css。
 *
 * 之后 index.html 不再引用 fonts.googleapis.com；新增字重时在 FAMILIES
 * 里加一项并重新运行：node scripts/fetch-fonts.mjs
 *
 * CJK 字体按 unicode-range 分片（每字重约 101 个文件），浏览器只会下载
 * 页面实际用到的分片；拉丁字体为单文件。
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const CSS_BASE = 'https://fonts.font.im/css2?family=';
const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'client', 'public', 'fonts');

// 与原 index.html 中 Google Fonts 链接的字族/字重保持一致
const FAMILIES = [
  'Caveat:wght@500',
  'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600',
  'Noto+Sans+SC:wght@400;500;700',
  'Noto+Serif+SC:wght@500;700;900',
];

const slug = (url) => createHash('sha1').update(url).digest('hex').slice(0, 10);

async function fetchWithRetry(url, asJsonUa = false, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: asJsonUa ? { 'User-Agent': UA } : {}, signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      if (i === tries - 1) throw err;
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
}

const cssUrls = FAMILIES.map((f) => CSS_BASE + f + '&display=swap');
const cssParts = [];
const downloads = new Map(); // url -> local filename

for (const url of cssUrls) {
  const css = (await fetchWithRetry(url, true)).toString('utf8');
  const rewritten = css.replace(/url\((https:[^)]+)\)/g, (_, fileUrl) => {
    const name = `${slug(fileUrl)}.woff2`;
    downloads.set(fileUrl, name);
    return `url(./${name})`;
  });
  if (!rewritten.includes('font-display')) {
    // 兜底：镜像若丢失 font-display，则强制 swap，避免文字长时间不可见
    cssParts.push(rewritten.replace(/@font-face\s*{/g, '@font-face{font-display:swap;'));
  } else {
    cssParts.push(rewritten);
  }
}

console.log(`需要下载 ${downloads.size} 个字体文件…`);
await mkdir(OUT_DIR, { recursive: true });

const list = [...downloads];
let done = 0;
let failed = [];
const CONCURRENCY = 24;

async function worker() {
  while (list.length) {
    const [fileUrl, name] = list.shift();
    try {
      const buf = await fetchWithRetry(fileUrl);
      await writeFile(join(OUT_DIR, name), buf);
    } catch (err) {
      failed.push(`${fileUrl}: ${err.message}`);
    }
    if (++done % 100 === 0) console.log(`  ${done} 完成`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

if (failed.length) {
  console.error(`${failed.length} 个文件下载失败：`);
  for (const f of failed) console.error('  ' + f);
  process.exit(1);
}

await writeFile(join(OUT_DIR, 'fonts.css'), cssParts.join('\n'));
console.log(`完成：${downloads.size} 个文件 + fonts.css 已写入 client/public/fonts/`);
