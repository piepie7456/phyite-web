#!/usr/bin/env node
/**
 * PhyitE 生产静态服务器（零依赖）。
 * Brotli/gzip + ETag/304 + 分级缓存 + CSP + SPA 回退（未知路由返回真正的 404）。
 * 用法：node scripts/serve.mjs [--port=3000] [--host=127.0.0.1]
 *
 * 默认只监听回环地址；容器/反向代理场景显式使用 --host=0.0.0.0。
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { brotliCompress, gzip, constants } from 'node:zlib';
import { promisify } from 'node:util';

const brotliAsync = promisify(brotliCompress);
const gzipAsync = promisify(gzip);

const ROOT = resolve(fileURLToPath(new URL('../client/dist/', import.meta.url)));
const INDEX = join(ROOT, 'index.html');

const arg = (name, fallback) => process.argv.find((item) => item.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const PORT = Number(arg('port', process.env.PORT || 3000));
const HOST = arg('host', process.env.HOST || '127.0.0.1');

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  console.error(`无效端口：${PORT}`);
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.glb': 'model/gltf-binary',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
};

const SECURITY = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
};

function contentSecurityPolicy(pathname) {
  if (pathname === '/simulations/solar-system.html') {
    return "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";
  }
  if (pathname.startsWith('/animations/')) {
    return "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; media-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";
  }
  return "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'self'; worker-src 'none'; manifest-src 'self'";
}

// 路由白名单：与 client/src/router/index.js 保持一致，避免把任意路径都当 SPA 返回 200。
const SUBJECTS = new Set(['math', 'physics', 'chemistry', 'biology']);
const STAGES = new Set(['junior', 'senior', 'university']);

// 可播放 id 从源目录读取；若部署时只带 dist（没有 src），退化为 slug 形状校验。
const playableIds = await import(new URL('../client/src/data/catalog.js', import.meta.url))
  .then(({ catalog }) => new Set(catalog.filter((item) => item.file).map((item) => item.id)))
  .catch(() => null);

function isSpaRoute(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return true;
  if (clean === '/explore') return true;
  if (/^\/discover\/(?:space|geography|geology|ocean|ecology)$/.test(clean)) return true;
  if (/^\/discover\/ecology\/(?:soil-island|habitats|field-notes)$/.test(clean)) return true;
  if (/^\/discover\/ocean\/(?:waves|tides|currents|zones|dive)$/.test(clean)) return true;
  if (/^\/discover\/geography\/(?:water-cycle|topics|lab|climate|river|earth|geology|atmosphere|resources|human)$/.test(clean)) return true;
  if (/^\/discover\/space\/(?:gallery|navigation|aviation|spaceflight|apollo-11|achievements)$/.test(clean)) return true;
  if (/^\/discover\/space\/solar-system(?:\/(?:viewer|planets|how-it-works(?:\/models)?))?$/.test(clean)) return true;
  const collection = clean.match(/^\/explore\/([^/]+)\/([^/]+)$/);
  if (collection) return SUBJECTS.has(collection[1]) && STAGES.has(collection[2]);
  const player = clean.match(/^\/a\/([^/]+)$/);
  if (player) return playableIds ? playableIds.has(player[1]) : /^[a-z0-9-]+$/.test(player[1]);
  return false;
}

const compressed = new Map();

function send(req, res, status, body, headers = {}) {
  for (const [key, value] of Object.entries({ ...SECURITY, ...headers })) {
    if (value === '') continue;
    res.setHeader(key, value);
  }
  if (status === 304) res.removeHeader('Content-Length');
  res.writeHead(status);
  res.end(req.method === 'HEAD' || status === 304 ? undefined : body);
  console.log(status, req.method, req.url);
}

const fail = (req, res, status, message) =>
  send(req, res, status, Buffer.from(`${message}\n`), {
    'Cache-Control': 'no-store',
    'Content-Type': 'text/plain; charset=utf-8',
  });

// 异步压缩：不阻塞事件循环；结果按 文件+mtime+编码 缓存，只压一次。
async function compress(file, encoding, key) {
  const cached = compressed.get(key);
  if (cached) return cached;
  const body = await readFile(file);
  const output =
    encoding === 'br'
      ? await brotliAsync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })
      : await gzipAsync(body);
  if (output.length >= body.length) return body;
  if (compressed.size >= 256) compressed.clear();
  compressed.set(key, output);
  return output;
}

/** 解析 Accept-Encoding 的 q 值，正确处理 `gzip;q=0` 这类显式拒绝。 */
function quality(header, coding) {
  let best = 0;
  for (const part of header.split(',')) {
    const [name, ...params] = part.trim().toLowerCase().split(';');
    if (name !== coding) continue;
    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split('=');
      if (key === 'q') q = Number(value);
    }
    if (Number.isFinite(q)) best = Math.max(best, Math.min(1, Math.max(0, q)));
  }
  return best;
}

function preferredEncoding(header, ext, size) {
  if (!/\.(?:html|js|mjs|css|svg|json|xml|txt|glb)$/.test(ext) || size <= 1024) return null;
  const br = quality(header, 'br');
  const gzip = quality(header, 'gzip');
  if (br > 0 && br >= gzip) return 'br';
  if (gzip > 0) return 'gzip';
  return null;
}

const normalizeTag = (value) => value.trim().replace(/^W\//, '');

async function handle(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return fail(req, res, 405, 'Method Not Allowed');
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return fail(req, res, 400, 'Bad Request');
  }
  if (pathname.length > 1024 || pathname.includes('\0')) return fail(req, res, 400, 'Bad Request');

  const rel = pathname.replace(/^\/+/, '');
  if (rel.includes('\\') || rel.split('/').some((part) => part.startsWith('.'))) {
    return fail(req, res, 404, 'Not Found');
  }

  // 带扩展名或位于静态资源目录时按文件处理；其余无扩展名路径交给 SPA 路由。
  const isAsset = /^(assets|fonts|logo|icons|images|models|animations|simulations)(?:\/|$)/.test(rel);
  const isNamed = /\.[a-z0-9]+$/i.test(rel);

  let file = INDEX;
  let status = 200;

  if (pathname !== '/' && (isAsset || isNamed)) {
    file = resolve(ROOT, rel);
    if (!file.startsWith(ROOT + sep)) return fail(req, res, 404, 'Not Found');
  } else if (!isSpaRoute(pathname)) {
    status = 404;
  }

  let info;
  try {
    info = await stat(file);
  } catch {
    return fail(req, res, 404, 'Not Found');
  }
  if (!info.isFile()) return fail(req, res, 404, 'Not Found');

  const ext = extname(file).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const encoding = preferredEncoding(req.headers['accept-encoding'] || '', ext, info.size);
  const tag = (coding) =>
    `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}${coding ? `-${coding}` : ''}"`;

  let cacheControl = 'no-cache';
  if (status === 404) {
    cacheControl = 'no-store';
  } else if (pathname.startsWith('/simulations/assets/')) {
    cacheControl = 'public, max-age=86400';
  } else if (pathname.startsWith('/assets/') || pathname.endsWith('.woff2')) {
    cacheControl = 'public, max-age=31536000, immutable';
  } else if (/^\/(images|icons|logo|models)\//.test(pathname)) {
    cacheControl = 'public, max-age=86400';
  }

  const headers = {
    'Content-Type': type,
    'Cache-Control': cacheControl,
    Vary: 'Accept-Encoding',
  };
  if (status === 404) headers['X-Robots-Tag'] = 'noindex';
  if (status === 200) {
    headers.ETag = tag(encoding);
    headers['Last-Modified'] = info.mtime.toUTCString();
  }
  if (type.startsWith('text/html')) headers['Content-Security-Policy'] = contentSecurityPolicy(pathname);

  if (status === 200) {
    const inm = req.headers['if-none-match'] || '';
    if (inm.split(',').some((value) => value.trim() === '*' || normalizeTag(value) === normalizeTag(headers.ETag))) {
      return send(req, res, 304, null, headers);
    }
  }

  const body = encoding
    ? await compress(file, encoding, `${file}|${info.mtimeMs}|${encoding}`)
    : await readFile(file);
  if (encoding) {
    if (body.length < info.size) {
      headers['Content-Encoding'] = encoding;
    } else if (status === 200) {
      headers.ETag = tag(null);
    }
  }
  headers['Content-Length'] = body.length;
  return send(req, res, status, body, headers);
}

try {
  if (!(await stat(INDEX)).isFile()) throw new Error();
} catch {
  console.error('未找到 client/dist/index.html，请先运行：npm run build');
  process.exit(1);
}

const server = createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error);
    if (!res.headersSent) fail(req, res, 500, 'Internal Server Error');
    else res.destroy();
  });
});
server.headersTimeout = 10_000;
server.requestTimeout = 15_000;
server.on('clientError', (error, socket) => {
  // 连接在请求解析阶段被破坏时直接关闭，避免 Node 默认堆栈输出。
  if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
});

const shutdown = () => {
  console.log('\n正在关闭服务器…');
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 3000).unref();
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

server.listen(PORT, HOST, () => {
  const shown = HOST === '0.0.0.0' ? '127.0.0.1' : HOST;
  console.log(`PhyitE 已启动：http://${shown}:${PORT}（监听 ${HOST}:${PORT}）`);
});
