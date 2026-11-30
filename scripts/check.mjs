#!/usr/bin/env node
/**
 * 内容完整性检查（构建前自动执行）。
 * 验证 catalog/taxonomy 与磁盘上的动画文件一致，并检查动画的基本质量约束。
 * 只依赖 Node 内置模块，任何失败都会阻止构建。
 */
import { access, readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog } from '../client/src/data/catalog.js';
import { subjects, stages } from '../client/src/data/taxonomy.js';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PUBLIC = join(ROOT, 'client', 'public');
const errors = [];
const warnings = [];

const subjectIds = new Set(subjects.map((item) => item.id));
const stageIds = new Set(stages.map((item) => item.id));
const ids = new Set();
const registered = new Set();

for (const item of catalog) {
  const where = item.id || '(缺少 id)';

  if (!item.id || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id)) errors.push(`${where}: id 必须是 kebab-case`);
  if (ids.has(item.id)) errors.push(`${where}: id 重复`);
  ids.add(item.id);

  if (!subjectIds.has(item.subject)) errors.push(`${where}: subject “${item.subject}” 非法`);
  if (!stageIds.has(item.stage)) errors.push(`${where}: stage “${item.stage}” 非法`);

  for (const key of ['title', 'summary']) {
    if (typeof item[key] !== 'string' || !item[key].trim()) errors.push(`${where}: ${key} 缺失`);
  }
  if (!Array.isArray(item.tags) || item.tags.length < 2) warnings.push(`${where}: 建议 2–3 个标签`);
  if (!item.en?.title || !item.en?.summary || !Array.isArray(item.en?.tags)) {
    errors.push(`${where}: en 文案不完整（title / summary / tags）`);
  }
  if (item.featured && !item.file) warnings.push(`${where}: 精选条目尚未完成动画`);

  if (!item.file) continue;
  const relative = item.file.replace(/^\//, '');
  registered.add(relative);
  const expectedDir = `animations/${item.subject}/${item.stage}/`;
  if (!relative.startsWith(expectedDir)) errors.push(`${where}: file 路径应位于 ${expectedDir}`);

  const absolute = join(PUBLIC, relative);
  try {
    await access(absolute);
  } catch {
    errors.push(`${where}: 文件不存在 ${item.file}`);
    continue;
  }

  const html = await readFile(absolute, 'utf8');
  if (/\b(?:src|href)=["']https?:/i.test(html)) errors.push(`${where}: 动画引用了外部资源`);
  if (!/prefers-reduced-motion/.test(html)) warnings.push(`${where}: 未处理 prefers-reduced-motion`);
  if (!/visibilitychange/.test(html)) warnings.push(`${where}: 未在页面不可见时暂停`);

  const labelled = new Set([...html.matchAll(/<label[^>]*\bfor="([^"]+)"/g)].map((match) => match[1]));
  for (const input of html.matchAll(/<input\b[^>]*>/g)) {
    if (!/\btype="range"/.test(input[0])) continue;
    const id = input[0].match(/\bid="([^"]+)"/)?.[1];
    if (!id || !labelled.has(id)) warnings.push(`${where}: 滑块 ${id ? `#${id}` : '(缺少 id)'} 没有关联的 <label for>`);
  }
}

// 写在 public 里但没有登记到 catalog 的动画，通常是遗漏。
try {
  const files = await readdir(join(PUBLIC, 'animations'), { recursive: true });
  for (const file of files) {
    const relative = String(file).replace(/\\/g, '/');
    if (relative.endsWith('.html') && !registered.has(`animations/${relative}`)) {
      warnings.push(`未登记的动画文件：animations/${relative}`);
    }
  }
} catch {
  warnings.push('client/public/animations 目录不存在');
}

// 站点地图与可播放动画双向核对：遗漏可播放、混入筹备中（上线即 404）都提醒。
try {
  const sitemap = await readFile(join(PUBLIC, 'sitemap.xml'), 'utf8');
  for (const item of catalog.filter((entry) => entry.file)) {
    if (!sitemap.includes(`https://phyite.cn/a/${item.id}`)) warnings.push(`sitemap.xml 缺少 /a/${item.id}`);
  }
  for (const item of catalog.filter((entry) => !entry.file)) {
    if (sitemap.includes(`https://phyite.cn/a/${item.id}`)) warnings.push(`sitemap.xml 不应包含筹备中的 /a/${item.id}（会返回 404）`);
  }
} catch {
  warnings.push('client/public/sitemap.xml 缺失');
}

const playable = catalog.filter((item) => item.file).length;
const bySubject = subjects.map((subject) => `${subject.name} ${catalog.filter((item) => item.subject === subject.id).length}`).join(' / ');

if (warnings.length) {
  console.warn(`内容检查警告 ${warnings.length} 条：`);
  for (const warning of warnings) console.warn(`  · ${warning}`);
}

if (errors.length) {
  console.error(`内容检查失败 ${errors.length} 条：`);
  for (const error of errors) console.error(`  × ${error}`);
  process.exit(1);
}

console.log(`内容检查通过：${catalog.length} 个主题（${playable} 个可播放）· ${bySubject}`);
