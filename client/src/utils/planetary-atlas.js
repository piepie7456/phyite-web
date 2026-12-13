import { TAU, equantPoint, positions, station, span, marsRadius } from './mars-motion';
import spriteUrl from '@/assets/orbital-bodies.webp';

const gold = '#ecc587',
  blue = '#84ccff',
  coral = '#ff8e6c',
  ice = '#d8e6f7',
  mint = '#87e2cb';
const faint = 'rgba(167,196,231,.28)';
export const bodies = {
  earth: ['地球', 'Earth', blue, 1],
  sun: ['太阳', 'Sun', gold, 1],
  mercury: ['水星', 'Mercury', '#d6c3b0', 0.31],
  venus: ['金星', 'Venus', '#ffe0ab', 0.45],
  moon: ['月球', 'Moon', '#d4dde9', 0.32],
  mars: ['火星', 'Mars', coral, 0.42],
  jupiter: ['木星', 'Jupiter', '#efc69d', 0.7],
  saturn: ['土星', 'Saturn', '#ebd598', 0.52],
  stars: ['恒星天', 'Fixed stars', gold],
};
export const orders = {
  geo: ['earth', 'moon', 'mercury', 'venus', 'sun', 'mars', 'jupiter', 'saturn', 'stars'],
  tycho: ['earth', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'],
  helio: ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'stars'],
};
const sprite = new Image();
sprite.src = spriteUrl;
export const imageReady = sprite.decode().catch(() => {});
const point = (o, r, a) => ({ x: o.x + r * Math.cos(a), y: o.y - r * Math.sin(a) });
const xy = (x, y) => ({ x, y });
const rad = (g, p, r, color, strength) => {
  const fill = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
  fill.addColorStop(0, color + strength);
  fill.addColorStop(1, color + '00');
  g.fillStyle = fill;
  g.fillRect(p.x - r, p.y - r, 2 * r, 2 * r);
};

function ring(g, p, r, color, fill, width = 1) {
  g.beginPath();
  g.arc(p.x, p.y, r, 0, TAU);
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
  if (color) {
    g.strokeStyle = color;
    g.lineWidth = width;
    g.stroke();
  }
}
function line(g, a, b, color, width = 1, dashed = false) {
  if (dashed) g.setLineDash([4, 5]);
  g.lineWidth = width;
  g.strokeStyle = color;
  g.beginPath();
  g.moveTo(a.x, a.y);
  g.lineTo(b.x, b.y);
  g.stroke();
  if (dashed) g.setLineDash([]);
}
function label(g, str, p, color = ice, size = 13, align = 'center') {
  g.font = '500 ' + size + 'px "Inter", system-ui, sans-serif';
  g.textAlign = align;
  g.textBaseline = 'middle';
  g.strokeStyle = '#060d17';
  g.lineJoin = 'round';
  g.lineWidth = 4;
  g.strokeText(str, p.x, p.y);
  g.fillStyle = color;
  g.fillText(str, p.x, p.y);
}
function star(g, p, r, color) {
  g.beginPath();
  for (let i = 0; i < 8; i++) {
    const q = point(p, i % 2 ? r * 0.22 : r, (TAU * i) / 8);
    g.lineTo(q.x, q.y);
  }
  g.closePath();
  g.fillStyle = color;
  g.fill();
}

function globe(g, p, r, name) {
  const color = bodies[name][2];
  const idx = ['earth', 'sun', 'mars'].indexOf(name);
  rad(g, p, r * (name === 'sun' ? 3.8 : 2.2), color, name === 'sun' ? 'b0' : '55');
  if (idx >= 0 && sprite.naturalWidth) {
    g.save();
    ring(g, p, r);
    g.clip();
    g.drawImage(sprite, idx * 128, 0, 128, 128, p.x - r, p.y - r, r * 2, r * 2);
    if (name === 'mars') ring(g, p, r, null, '#e6532444');
    g.restore();
  } else {
    const fill = g.createRadialGradient(p.x - r * 0.4, p.y - r * 0.4, 0, p.x, p.y, r);
    fill.addColorStop(0, '#fffbe9');
    fill.addColorStop(0.55, color);
    fill.addColorStop(1, '#443b39');
    ring(g, p, r, null, fill);
    if (name === 'jupiter') {
      g.save();
      g.clip();
      for (const n of [-0.62, -0.28, 0.12, 0.47]) {
        line(g, xy(p.x - r, p.y + r * n), xy(p.x + r, p.y + r * (n + 0.18)), '#884f39aa', r * 0.19);
      }
      g.restore();
    }
    if (name === 'saturn') {
      g.beginPath();
      g.ellipse(p.x, p.y, 1.8 * r, 0.4 * r, -0.38, 0, TAU);
      g.strokeStyle = gold;
      g.lineWidth = r * 0.23;
      g.stroke();
    }
  }
  ring(g, p, r, color + '99', null, 0.75);
}

// 为每块画布缓存其静态星空和刻度，尺寸变化时才重建。
const layers = new WeakMap();
function backdrop(g, { w, h }, dial = false) {
  let layer = layers.get(g);
  if (!layer || layer.width !== g.canvas.width || layer.height !== g.canvas.height) {
    layer = document.createElement('canvas');
    layer.width = g.canvas.width;
    layer.height = g.canvas.height;
    const c = layer.getContext('2d');
    c.scale(layer.width / w, layer.height / h);
    c.fillStyle = '#060d17';
    c.fillRect(0, 0, w, h);
    let seed = 37;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const o = xy(w / 2, h / 2);
    const r = 0.46 * Math.min(w, h);
    rad(c, o, r * 1.25, '#264466', '80');
    for (let i = 0; i < (w * h) / 550; i++) {
      const p = xy(random() * w, random() * h);
      if (i % 35 === 0) star(c, p, 3.2, '#e7e2cbb0');
      else ring(c, p, 0.25 + random() ** 3, null, 'rgba(205,224,255,' + (0.18 + random() * 0.58) + ')');
    }
    if (dial) {
      for (const n of [0.912, 0.97, 1]) ring(c, o, r * n, '#ceb47d88');
      for (let i = 0; i < 360; i++) {
        const a = (i * TAU) / 360;
        line(c, point(o, r * 0.97, a), point(o, r * (i % 5 ? 0.981 : 1), a), gold + (i % 5 ? '66' : 'bb'));
        if (!(i % 5)) star(c, point(o, r * 0.941, a), i % 30 ? 1.8 : 5, gold);
        if (!(i % 90)) star(c, point(o, r, a), 10, '#ffe3af');
      }
      line(c, point(o, r, 0), point(o, r, Math.PI), '#d2bd8b40', 1, true);
      line(c, point(o, r, Math.PI / 2), point(o, r, -Math.PI / 2), '#d2bd8b40', 1, true);
    }
    layers.set(g, layer);
  }
  g.drawImage(layer, 0, 0, w, h);
}

// 优先把名称放在天体旁，避开其他行星和已排好的标签。
function captions(g, list, w, h, en) {
  const boxes = list.map(({ p, r }) => [p.x, p.y, r + 2, r + 2]);
  const font = w < 440 ? 11 : 14;
  for (const { p, r, name, title, color } of list) {
    const str = title || bodies[name][+en];
    const half = en ? str.length * font * 0.31 + 3 : (str.length * font) / 2 + 2;
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, -1],
      [1, -1],
      [-1, 1],
    ]) {
      const x = p.x + dx * (r + half + 4);
      const y = p.y + dy * (r + 11);
      if (x < half || x > w - half || y < 10 || y > h - 10) continue;
      if (boxes.some(([a, b, c, d]) => Math.abs(a - x) < c + half && Math.abs(b - y) < d + 9)) continue;
      label(g, str, xy(x, y), color || ice, font);
      boxes.push([x, y, half, 9]);
      break;
    }
  }
}

export function drawWorld(g, size, scene, t, focus, en) {
  backdrop(g, size, true);
  const { w, h } = size;
  const o = xy(w / 2, h / 2);
  const scale = 0.46 * Math.min(w, h);
  const helio = scene === 'helio';
  const order = orders[scene];
  const phases = helio ? [0, 2.3, -0.7, 1.1, 3.7, 0.2, 2.6] : [0, 0.72, 3.34, 4.32, 3.72, 0.2, 2.6, 5.1];
  const speeds = helio ? [0, 0.51, 0.32, 0.21, 0.14, 0.065, 0.04] : [0, 0.48, 0.17, 0.17, 0.17, 0.095, 0.055, 0.035];
  const items = [];
  for (let i = 0; i < order.length - 1; i++) {
    const name = order[i];
    const active = name === focus;
    const orbit = i ? scale * (0.19 + (i - 1) * 0.107 * (helio ? 1.18 : 1)) : 0;
    const p = point(o, orbit, phases[i] + t * speeds[i]);
    const r = scale * (i === 0 ? 0.107 : bodies[name][3] * 0.073);
    if (orbit) ring(g, o, orbit, active ? gold : '#acbdda65', null, active ? 1.8 : 1);
    items.push({ p, r, name, color: active ? gold : ice });
    if (name === 'earth' && helio) {
      ring(g, p, scale * 0.085, '#dce7ffaa');
      items.push({ p: point(p, scale * 0.085, 1 + t * 0.76), r: scale * 0.017, name: 'moon' });
    }
  }
  if (focus === 'stars') ring(g, o, scale * 0.941, gold + 'aa', null, 3);
  for (const { p, r, name } of items) {
    globe(g, p, r, name);
    if (focus === name) ring(g, p, r + 4, gold, null, 1.6);
  }
  captions(g, items, w, h, en);
  label(g, en ? 'Fixed stars' : '恒 星 天', xy(o.x, o.y - 0.938 * scale), gold, 12);
}

// 同一组位置只改变坐标原点。视线与地火相对距离在切换时保持不变。
export function drawTycho(g, size, t, focus, en, followSun) {
  backdrop(g, size, true);
  const { w, h } = size;
  const unit = Math.min(w, h) * 0.46;
  const center = xy(w / 2, h / 2);
  const angle = 0.25 * t + 0.8;
  const sun = followSun ? center : point(center, 0.245 * unit, angle);
  const earth = followSun ? point(sun, 0.245 * unit, angle + Math.PI) : center;
  const orbit = (origin, r, name) => {
    const active = focus === name;
    ring(g, origin, r * unit, active ? gold : bodies[name][2] + '85', null, active ? 2 : 1);
  };
  orbit(followSun ? sun : earth, 0.245, followSun ? 'earth' : 'sun');
  orbit(earth, 0.092, 'moon');
  const items = [
    { p: sun, r: 0.062 * unit, name: 'sun' },
    { p: earth, r: 0.045 * unit, name: 'earth' },
    { p: point(earth, 0.092 * unit, 1 + t * 1.1), r: 0.018 * unit, name: 'moon' },
  ];
  for (const [name, r, speed, phase] of [
    ['mercury', 0.105, 0.78, 2.2],
    ['venus', 0.175, 0.4, -0.52],
    ['mars', 0.35, 0.133, 3.15],
    ['jupiter', 0.47, 0.055, -1.8],
    ['saturn', 0.595, 0.033, 0.9],
  ]) {
    orbit(sun, r, name);
    const p = point(sun, r * unit, phase + speed * t);
    items.push({ p, r: unit * bodies[name][3] * 0.063, name });
    if (name === 'mars') line(g, earth, p, ice, 1.4, true);
  }
  for (const { p, r, name } of items) {
    globe(g, p, r, name);
    if (name === focus) ring(g, p, r + 4, gold, null, 1.5);
  }
  captions(g, items, w, h, en);
}

export function drawMechanism(g, size, scene, phase, value, en) {
  backdrop(g, size);
  const { w, h } = size;
  const o = xy(w / 2, h / 2);
  const s = Math.min(w, h);
  const epi = scene === 'epicycle';
  const r = s * (epi ? 0.235 : 0.385);
  const earth = xy(o.x - (epi ? 0 : value * r), o.y);
  const items = [];
  ring(g, o, r, gold, null, 1.6);
  if (epi) {
    items.push({ p: earth, r: s * 0.042, name: 'earth', color: blue });
    // 教具采用整数转速比，一圈均轮恰好画出三瓣，拖动到终点可看完整轨迹。
    const center = (a) => point(o, r, a);
    const planet = (a) => point(center(a), value * r, 4 * a + Math.PI);
    const c = center(phase),
      m = planet(phase);
    for (const [end, stroke] of [
      [TAU, coral + '45'],
      [phase, coral],
    ]) {
      g.beginPath();
      for (let i = 0; i <= 280; i++) {
        const p = planet((end * i) / 280);
        g.lineTo(p.x, p.y);
      }
      g.strokeStyle = stroke;
      g.lineWidth = 2;
      g.stroke();
    }
    line(g, o, c, gold);
    if (value > 0) {
      ring(g, c, value * r, mint, null, 1.6);
      line(g, c, m, mint);
      line(g, o, m, blue, 1.3, true);
      ring(g, c, 4, mint, '#092430', 2);
      items.push({ p: c, r: 5, title: 'P', color: mint });
    }
    items.push({ p: m, r: 0.032 * s, name: 'mars', color: coral });
    globe(g, m, s * 0.032, 'mars');
  } else {
    const q = xy(o.x + value * r, o.y);
    const onCircle = (a) => {
      const p = equantPoint(a, value);
      return xy(o.x + r * p.x, o.y - r * p.y);
    };
    line(g, xy(o.x - r, o.y), xy(o.x + r, o.y), '#f0debc88', 1, true);
    for (let i = 0; i < 12; i++) {
      const p = onCircle((i * TAU) / 12);
      line(g, q, p, '#84e8dd44');
      ring(g, p, 3, null, gold);
    }
    const p = onCircle(phase);
    const next = onCircle(phase + TAU / 12);
    // 同一段时间分别从 Q 和 E 量角，颜色与两条视线对应。
    for (const [origin, color] of [
      [q, mint],
      [earth, blue],
    ]) {
      const angle = (a) => Math.atan2(a.y - origin.y, a.x - origin.x);
      const radius = r * 0.4;
      line(g, origin, next, color + '99', 1, true);
      g.beginPath();
      g.moveTo(origin.x, origin.y);
      g.arc(origin.x, origin.y, radius, angle(p), angle(next), true);
      g.fillStyle = color + '36';
      g.fill();
      g.beginPath();
      g.arc(origin.x, origin.y, radius, angle(p), angle(next), true);
      g.strokeStyle = color;
      g.stroke();
    }
    ring(g, next, 5, mint, '#060d17', 1.3);
    line(g, q, p, mint, 2);
    line(g, earth, p, blue, 1.6, true);
    ring(g, p, 6, ice, mint, 1.5);
    items.push({ p, r: 6, title: 'P', color: mint });
    ring(g, o, 3, null, gold);
    star(g, q, 9, mint);
    label(g, 'O', xy(o.x, o.y + 19), gold);
    label(g, 'Q', xy(q.x, q.y + 19), mint);
    label(g, 'E', xy(earth.x, earth.y + 0.042 * s + 12), blue);
  }
  globe(g, earth, 0.042 * s, 'earth');
  captions(g, items, w, h, en);
}

const samples = Array.from({ length: 2 * span + 1 }, (_, i) => positions(i - span));

export function drawComparison(g, size, day, en, trace) {
  backdrop(g, size);
  const { w, h } = size;
  const half = w / 2;
  const compact = w < 620;
  const divider = h * (compact ? 0.54 : 0.61);
  const unit = Math.min(half, divider - 42);
  const font = compact ? 12 : 15;
  const current = positions(day);
  line(g, xy(half, 0), xy(half, divider), faint);
  line(g, xy(0, divider), xy(w, divider), faint);

  // 两图都从黄道北面俯视，冲日的方向向上，东向左。均轮和火星轨道为同一圆的俯视投影。
  for (const geo of [true, false]) {
    const x = half * (geo ? 0.5 : 1.5);
    const o = xy(x, (divider + 34) / 2 + (geo ? unit * 0.127 : 0.025 * unit));
    const scale = unit * (geo ? 0.205 : 0.261);
    const project = (v) => xy(o.x - scale * v.y, o.y - scale * v.x);
    const earth = geo ? o : project(current.earth);
    const mars = project(geo ? current.relative : current.mars);
    const p = project(current.mars);
    const r = Math.max(5, 0.033 * unit);
    label(
      g,
      geo ? (en ? 'Geocentric' : '地心说 · 本轮') : en ? 'Heliocentric' : '日心说 · 超越',
      xy(x, 19),
      gold,
      font,
    );
    ring(g, o, scale * marsRadius, gold + 'b0', null, 1.2);
    ring(g, geo ? p : o, scale, geo ? mint : blue, null, 1.25);
    if (geo) {
      line(g, o, p, gold + '99');
      line(g, p, mars, mint);
      ring(g, p, 3, null, mint);
      label(g, 'P', xy(p.x + (p.x > x ? -12 : 12), p.y - 6), mint, 11);
    } else globe(g, o, r * 1.28, 'sun');
    // 同一地火视线，延伸至恒星方向。
    const a = Math.atan2(earth.y - mars.y, mars.x - earth.x);
    line(g, earth, mars, ice, 1.8);
    const tip = point(mars, unit * 0.087, a);
    line(g, mars, tip, ice, 1.2, true);
    for (const side of [-1, 1]) line(g, tip, point(tip, 6, a + Math.PI + side * 0.55), ice, 1.4);
    if (trace) {
      for (let n = 0; n < day + span; n += 5) {
        const pos = samples[n];
        ring(g, project(geo ? pos.relative : pos.mars), 1.35, null, coral);
        if (!geo) ring(g, project(pos.earth), 1.2, null, blue);
      }
    }
    globe(g, earth, r, 'earth');
    globe(g, mars, r * 0.86, 'mars');
    if (w >= 760) {
      const labels = [
        { p: earth, r, name: 'earth', color: blue },
        { p: mars, r, name: 'mars', color: coral },
      ];
      if (!geo) labels.push({ p: o, r: r * 1.28, name: 'sun', color: gold });
      captions(g, labels, w, divider, en);
    }
  }

  const top = divider + 38;
  const mid = (top + h - 22) / 2;
  const dx = w / 44;
  const dy = (h - 22 - top) / 5.3;
  const sky = (pos) => xy(half - pos.lon * dx, mid - pos.lat * dy);
  const live = sky(current);
  label(g, en ? 'Sky from Earth' : '从地球看火星', xy(half, divider + 21), ice, font);
  label(g, en ? '← E' : '← 东', xy(14, divider + 21), blue, font, 'left');
  label(g, en ? 'W →' : '西 →', xy(w - 14, divider + 21), blue, font, 'right');
  for (let d = -15; d <= 15; d += 5) {
    const x = half - d * dx;
    line(g, xy(x, top), xy(x, h - 21), '#acc9eb26', 1, true);
    label(g, (d > 0 ? '+' : '') + d + '°', xy(x, h - 12), '#a1b8d2', 11);
  }
  line(g, xy(0, mid), xy(w, mid), faint, 1, true);
  if (trace) {
    for (let i = 1; i < samples.length; i++) {
      const past = i <= day + span;
      const color = Math.abs(i - span - 0.5) < station ? coral : blue;
      line(g, sky(samples[i - 1]), sky(samples[i]), past ? color : color + '55', past ? 2.4 : 1.5);
      if (i % 10 === 0) ring(g, sky(samples[i]), 2.4, null, past ? ice : '#75899d');
    }
    for (const d of [-station, station]) {
      const p = sky(positions(d));
      ring(g, p, 4, gold, '#162238', 1.5);
      label(g, en ? 'Station' : '留', xy(p.x + (d < 0 ? -1 : 1) * (en ? 31 : 15), p.y), gold, 12);
    }
  }
  rad(g, live, 25, coral, 'b0');
  ring(g, live, 9, coral);
  ring(g, live, 4, null, '#ffd0aa');
}
