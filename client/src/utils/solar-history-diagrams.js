export const diagramSize = { width: 640, height: 400 };

const TAU = Math.PI * 2;
const FONT = "'Inter', system-ui, sans-serif";
const INK = '#eef4ff';
const HALO = 'rgba(3, 7, 16, .92)';
export const C = {
  sun: '#ffc46b', earth: '#5aa8ff', mars: '#ea6a4c', venus: '#f3e4c4', moon: '#cdd3dc',
  fire: '#ff8a4c', ghost: '#b9a6f0', amber: '#ffb866', coral: '#ff5f6d', mint: '#7ee2c5',
  orbit: '#8fb4ea', sight: '#d6e6ff', epicycle: '#c9a8ff', focus: '#9aa6b8', reference: '#5a7090',
  star: '#dfe8f7', prograde: '#9fd0ff', white: '#ffffff', shadow: '#1a2233', rock: '#b7c2d2',
};

export const diagramColors = {
  track: C.orbit, fire: C.fire, counterEarth: C.ghost, earth: C.earth, moon: C.moon, sun: C.sun, mars: C.mars,
  venus: C.venus, planet: C.earth, focus: C.focus, deferent: C.orbit, epicycle: C.epicycle, sight: C.sight,
  near: C.amber, far: C.earth, inner: C.earth, outer: C.ghost, force: C.amber, reference: C.reference,
  starBand: C.star, mountain: C.rock, projectile: C.white, earthBody: C.earth, trajectory: C.amber,
};

const names = {
  sun: ['太阳', 'Sun'], earth: ['地球', 'Earth'], mars: ['火星', 'Mars'], venus: ['金星', 'Venus'], moon: ['月球', 'Moon'],
  fire: ['中心火', 'Central fire'], ghost: ['反地球', 'Counter-Earth'], deferent: ['均轮', 'Deferent'], epicycle: ['本轮', 'Epicycle'],
  sky: ['恒星背景', 'Star background'], retro: ['逆行 ←', 'Retrograde ←'], prograde: ['顺行 →', 'Prograde →'],
  sightCue: ['我们永远看不见中心火', 'we never see the central fire'], focusOne: ['F₁ 太阳', 'F₁ Sun'], focusTwo: ['F₂', 'F₂'],
  semiA: ['a 半长轴', 'a semimajor axis'], sumLabel: ['r₁ + r₂ = 2a 恒定', 'r₁ + r₂ = 2a, constant'],
  perihelion: ['近日点 · 宽而短', 'Perihelion · wide and short'], aphelion: ['远日点 · 窄而长', 'Aphelion · narrow and long'],
  equal: ['A₁ = A₂ 同样时间', 'A₁ = A₂ equal times'], speedRatio: ['速率 ÷ 近日点速率', 'Speed ÷ perihelion speed'],
  inner: ['内轨道 1 AU', 'Inner orbit 1 AU'], outer: ['外轨道 2 AU', 'Outer orbit 2 AU'],
  laps: ['已转', 'laps'], ratio: ['T外 ÷ T内 ≈ 2.83', 'T outer ÷ T inner ≈ 2.83'], waiting: ['等待第一圈', 'waiting for first lap'],
  r: ['r', 'r'], force: ['引力', 'Force'], field: ['F ∝ 1 / r²', 'F ∝ 1 / r²'], mountain: ['炮口（山顶）', 'Cannon on the peak'],
  fall: ['落回地面', 'Falls back'], orbit: ['绕地飞行', 'Orbits Earth'], escape: ['逃离地球', 'Escapes Earth'],
  speed: ['速度', 'Speed'], impact: ['撞击', 'Impact'], ringLabel: ['恒星背景', 'Star background'],
  phase: [['新相', 'New'], ['蛾眉', 'Crescent'], ['半相', 'Half'], ['凸相', 'Gibbous'], ['满相', 'Full']],
  gravityNote: ['距离越远，引力越弱', 'Farther apart, weaker pull'],
};

const word = (v, key) => names[key][v.en ? 1 : 0];

export const palettes = {
  earth: {
    light: '#d8f0ff', base: '#3f8fe6', dark: '#0a2a5e', glow: '#5aa8ff', rim: '#c4ecff',
    spots: [[-.28, .14, .34, '#4fb36b'], [.3, -.2, .26, '#58b874'], [.06, .42, .2, '#3f9a5c'], [-.44, -.36, .16, '#8fd39a']],
  },
  mars: {
    light: '#ffc3a4', base: '#d9562f', dark: '#4e170b', glow: '#ea6a4c', rim: '#ffb08a',
    spots: [[-.3, .2, .28, '#9c3a22'], [.3, -.1, .2, '#b84a2a'], [.08, -.42, .14, '#f0a07c']],
  },
  moon: {
    light: '#f5f7fb', base: '#b8bfcb', dark: '#353b47', glow: '#cdd3dc', rim: '#e6eaf1',
    spots: [[-.3, -.1, .2, '#8e96a3'], [.25, .3, .14, '#8e96a3'], [.1, -.35, .1, '#9aa2af']],
  },
  planet: {
    light: '#e6f4ff', base: '#7aa9e8', dark: '#1d3459', glow: '#7aa9e8', rim: '#c9e4ff',
    spots: [[-.2, .2, .26, '#94b9e6'], [.3, -.25, .18, '#5f88c4']],
  },
};

const cache = new Map();
const backgrounds = new Map();

export function rgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export function cached(key, size, dpr, draw) {
  let entry = cache.get(key);
  if (entry) return entry;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(size * dpr);
  canvas.height = Math.ceil(size * dpr);
  const x = canvas.getContext('2d');
  x.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw(x, size / 2, size / 2);
  if (cache.size > 60) cache.delete(cache.keys().next().value);
  cache.set(key, canvas);
  return canvas;
}

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function background(v) {
  const key = `${Math.round(v.w)}|${Math.round(v.h)}`;
  if (!backgrounds.has(key)) {
    const scale = Math.min(1, 800 / v.w, 560 / v.h);
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(v.w * scale);
    canvas.height = Math.ceil(v.h * scale);
    const x = canvas.getContext('2d', { alpha: false });
    x.setTransform(scale, 0, 0, scale, 0, 0);
    const sky = x.createLinearGradient(0, 0, 0, v.h);
    sky.addColorStop(0, '#0a1326');
    sky.addColorStop(.6, '#050913');
    sky.addColorStop(1, '#02040a');
    x.fillStyle = sky;
    x.fillRect(0, 0, v.w, v.h);
    const nebulaA = x.createRadialGradient(v.w * .78, v.h * .24, 0, v.w * .78, v.h * .24, v.s * .9);
    nebulaA.addColorStop(0, 'rgba(140, 96, 220, .16)');
    nebulaA.addColorStop(1, 'rgba(140, 96, 220, 0)');
    x.fillStyle = nebulaA;
    x.fillRect(0, 0, v.w, v.h);
    const nebulaB = x.createRadialGradient(v.w * .18, v.h * .85, 0, v.w * .18, v.h * .85, v.s * .8);
    nebulaB.addColorStop(0, 'rgba(60, 130, 230, .13)');
    nebulaB.addColorStop(1, 'rgba(60, 130, 230, 0)');
    x.fillStyle = nebulaB;
    x.fillRect(0, 0, v.w, v.h);
    const rnd = seeded(Math.round(v.w) * 73 + Math.round(v.h) * 151 + 7);
    const count = Math.round(v.w * v.h / 640);
    for (let i = 0; i < count; i++) {
      const star = { x: rnd() * v.w, y: rnd() * v.h, r: .35 + rnd() * rnd() * 1.3, a: .25 + rnd() * .7 };
      x.globalAlpha = star.a;
      x.fillStyle = C.star;
      x.beginPath();
      x.arc(star.x, star.y, star.r, 0, TAU);
      x.fill();
      if (star.r > 1.1) {
        x.globalAlpha = .18;
        x.beginPath();
        x.arc(star.x, star.y, star.r * 3.4, 0, TAU);
        x.fill();
      }
    }
    if (backgrounds.size >= 6) backgrounds.delete(backgrounds.keys().next().value);
    backgrounds.set(key, canvas);
  }
  v.g.drawImage(backgrounds.get(key), 0, 0, v.w, v.h);
}

export function view(g, o) {
  const s = Math.min(o.w, o.h);
  return {
    g, w: o.w, h: o.h, s, cx: o.w / 2, cy: o.h / 2, dpr: o.dpr || 1, en: !!o.isEn,
    font: Math.min(14, Math.max(10, s / 25)), narrow: o.w < 480,
  };
}

export function text(v, str, x, y, o = {}) {
  const g = v.g;
  const size = o.size || v.font;
  g.save();
  g.font = `${o.weight || 600} ${size}px ${FONT}`;
  g.textAlign = o.align || 'left';
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  g.lineWidth = Math.max(3, size * .32);
  g.strokeStyle = HALO;
  g.globalAlpha = o.alpha ?? 1;
  g.strokeText(str, x, y);
  g.fillStyle = o.color || INK;
  g.fillText(str, x, y);
  g.restore();
}

export function roundPath(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function pill(v, str, x, y, color, strength = 0) {
  const g = v.g;
  g.save();
  g.font = `700 ${v.font}px ${FONT}`;
  const w = g.measureText(str).width + v.font * 1.3;
  const h = v.font * 1.9;
  g.globalAlpha = .82;
  g.fillStyle = 'rgba(4, 8, 18, .9)';
  roundPath(g, x, y, w, h, h / 2);
  g.fill();
  g.globalAlpha = .55 + .45 * strength;
  g.strokeStyle = color;
  g.lineWidth = 1 + strength * 1.2;
  roundPath(g, x, y, w, h, h / 2);
  g.stroke();
  g.globalAlpha = 1;
  g.fillStyle = color;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.fillText(str, x + v.font * .65, y + h / 2);
  g.restore();
  return w;
}

export function glow(v, x, y, r, color, alpha = .6) {
  const g = v.g;
  const gradient = g.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, rgba(color, alpha));
  gradient.addColorStop(1, rgba(color, 0));
  g.fillStyle = gradient;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
}

export function orbitRing(v, x, y, rx, ry, color = C.orbit, alpha = .42) {
  const g = v.g;
  g.save();
  g.lineCap = 'round';
  g.strokeStyle = color;
  g.globalAlpha = alpha * .35;
  g.lineWidth = 5;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, TAU);
  g.stroke();
  g.globalAlpha = alpha;
  g.lineWidth = 1.1;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, TAU);
  g.stroke();
  g.restore();
}

export function dashedRing(v, x, y, r, color, alpha) {
  const g = v.g;
  g.save();
  g.setLineDash([3, 6]);
  g.globalAlpha = alpha;
  g.strokeStyle = color;
  g.lineWidth = 1;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.stroke();
  g.restore();
}

export function trail(v, pts, color, width = 2.6, flags) {
  const g = v.g;
  const segments = pts.length - 1;
  if (segments < 1) return;
  g.save();
  g.lineCap = 'round';
  // Stroke contiguous runs together while preserving the fade and retrograde colors.
  const band = (i) => Math.floor((i - 1) * 8 / segments);
  for (let i = 1; i <= segments;) {
    const start = i;
    const retrograde = Boolean(flags?.[i]);
    g.beginPath();
    g.moveTo(pts[i - 1].x, pts[i - 1].y);
    do {
      g.lineTo(pts[i].x, pts[i].y);
      i++;
    } while (i <= segments && band(i) === band(start) && Boolean(flags?.[i]) === retrograde);
    const f = (start + i - 1) / (2 * segments);
    g.globalAlpha = f * f * .95;
    g.lineWidth = width * (.2 + .8 * f);
    g.strokeStyle = retrograde ? C.coral : color;
    g.stroke();
  }
  g.restore();
}

export function arrow(v, x, y, dx, dy, len, color, width = 2) {
  const g = v.g;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const tx = x + ux * len;
  const ty = y + uy * len;
  const hs = width * 3.6;
  g.save();
  g.lineCap = 'round';
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = width;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(tx - ux * hs * .6, ty - uy * hs * .6);
  g.stroke();
  g.beginPath();
  g.moveTo(tx, ty);
  g.lineTo(tx - ux * hs - uy * hs * .55, ty - uy * hs + ux * hs * .55);
  g.lineTo(tx - ux * hs + uy * hs * .55, ty - uy * hs - ux * hs * .55);
  g.closePath();
  g.fill();
  g.restore();
}

export function dimension(v, x1, y1, x2, y2, str, color = C.sight) {
  const g = v.g;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const px = -(y2 - y1) / len * 4;
  const py = (x2 - x1) / len * 4;
  g.save();
  g.strokeStyle = color;
  g.globalAlpha = .75;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(x1, y1);
  g.lineTo(x2, y2);
  g.moveTo(x1 + px, y1 + py);
  g.lineTo(x1 - px, y1 - py);
  g.moveTo(x2 + px, y2 + py);
  g.lineTo(x2 - px, y2 - py);
  g.stroke();
  g.restore();
  if (str) text(v, str, (x1 + x2) / 2, (y1 + y2) / 2 - v.font * .9, { align: 'center', color, size: v.font * .95, weight: 600 });
}

export function sun(v, x, y, r, time) {
  const pulse = 1 + .04 * Math.sin(time * 1.6);
  const size = r * 6.4;
  const canvas = cached(`sun|${Math.round(r * 4)}|${v.dpr}`, size, v.dpr, (p, cx, cy) => {
    const corona = p.createRadialGradient(cx, cy, r * .8, cx, cy, size / 2);
    corona.addColorStop(0, 'rgba(255, 190, 90, .55)');
    corona.addColorStop(.35, 'rgba(255, 150, 60, .18)');
    corona.addColorStop(1, 'rgba(255, 150, 60, 0)');
    p.fillStyle = corona;
    p.beginPath();
    p.arc(cx, cy, size / 2, 0, TAU);
    p.fill();
    const disc = p.createRadialGradient(cx - r * .25, cy - r * .25, r * .1, cx, cy, r);
    disc.addColorStop(0, '#fffaf0');
    disc.addColorStop(.45, '#ffd27a');
    disc.addColorStop(1, '#ff9e3d');
    p.fillStyle = disc;
    p.beginPath();
    p.arc(cx, cy, r, 0, TAU);
    p.fill();
  });
  const d = size * pulse;
  v.g.drawImage(canvas, x - d / 2, y - d / 2, d, d);
}

export function planet(v, x, y, r, kind) {
  const pal = palettes[kind];
  const size = r * 3.8 + 10;
  const canvas = cached(`pl|${kind}|${Math.round(r * 4)}|${v.dpr}`, size, v.dpr, (p, cx, cy) => {
    const halo = p.createRadialGradient(cx, cy, r * .9, cx, cy, r * 1.9);
    halo.addColorStop(0, rgba(pal.glow, .32));
    halo.addColorStop(1, rgba(pal.glow, 0));
    p.fillStyle = halo;
    p.beginPath();
    p.arc(cx, cy, r * 1.9, 0, TAU);
    p.fill();
    const body = p.createRadialGradient(cx - r * .38, cy - r * .42, r * .06, cx, cy, r);
    body.addColorStop(0, pal.light);
    body.addColorStop(.5, pal.base);
    body.addColorStop(1, pal.dark);
    p.fillStyle = body;
    p.beginPath();
    p.arc(cx, cy, r, 0, TAU);
    p.fill();
    p.save();
    p.beginPath();
    p.arc(cx, cy, r, 0, TAU);
    p.clip();
    for (const [dx, dy, rr, col] of pal.spots) {
      p.fillStyle = rgba(col, .6);
      p.beginPath();
      p.ellipse(cx + dx * r, cy + dy * r, rr * r, rr * r * .8, 0, 0, TAU);
      p.fill();
    }
    const shade = p.createLinearGradient(cx - r * .3, cy - r * .3, cx + r, cy + r);
    shade.addColorStop(0, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(0, 8, 22, .6)');
    p.fillStyle = shade;
    p.fillRect(cx - r, cy - r, r * 2, r * 2);
    p.restore();
    const rim = p.createRadialGradient(cx, cy, r * .9, cx, cy, r * 1.08);
    rim.addColorStop(0, rgba(pal.rim, 0));
    rim.addColorStop(1, rgba(pal.rim, .6));
    p.fillStyle = rim;
    p.beginPath();
    p.arc(cx, cy, r * 1.08, 0, TAU);
    p.fill();
  });
  v.g.drawImage(canvas, x - size / 2, y - size / 2, size, size);
}

export function phaseBody(v, x, y, r, sunDir, cosI, color) {
  const g = v.g;
  const ang = Math.atan2(sunDir.y, sunDir.x);
  g.save();
  g.fillStyle = C.shadow;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.clip();
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r * 1.2, ang - Math.PI / 2, ang + Math.PI / 2);
  g.closePath();
  g.fill();
  g.translate(x, y);
  g.rotate(ang);
  g.beginPath();
  g.ellipse(0, 0, Math.max(Math.abs(cosI) * r, .01), r * 1.2, 0, 0, TAU);
  g.fillStyle = cosI >= 0 ? color : C.shadow;
  g.fill();
  g.restore();
  g.save();
  g.strokeStyle = rgba(color, .35);
  g.lineWidth = 1;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.stroke();
  g.restore();
}

function phaseName(v, cosI) {
  const f = (1 + cosI) / 2;
  const index = f < .06 ? 0 : f < .36 ? 1 : f < .64 ? 2 : f < .94 ? 3 : 4;
  return names.phase[index][v.en ? 1 : 0];
}

export function unit(dx, dy) {
  const d = Math.hypot(dx, dy) || 1;
  return { x: dx / d, y: dy / d };
}

export function polar(c, r, a) {
  return { x: c.x + r * Math.cos(a), y: c.y + r * Math.sin(a) };
}

export function wrap(a) {
  return ((a + Math.PI) % TAU + TAU) % TAU - Math.PI;
}

export function starRing(v, cx, cy, radius, alpha = .75) {
  const rnd = seeded(91);
  const g = v.g;
  for (let i = 0; i < 90; i++) {
    const lon = rnd() * TAU;
    const p = polar({ x: cx, y: cy }, radius, lon);
    g.globalAlpha = alpha * (.35 + rnd() * .65);
    g.fillStyle = C.star;
    g.beginPath();
    g.arc(p.x, p.y, .5 + rnd() * .9, 0, TAU);
    g.fill();
  }
  g.globalAlpha = 1;
}

const SYNODIC = 1 / (1 - 1 / 1.88);

function skyLon(y) {
  const e = TAU * y;
  const m = TAU * y / 1.88;
  return Math.atan2(Math.sin(m) - .656 * Math.sin(e), Math.cos(m) - .656 * Math.cos(e));
}

function skyRate(y) {
  return wrap(skyLon(y + .002) - skyLon(y - .002));
}

const isRetro = (y) => skyRate(y) < 0;

function retrograde(v, time, value) {
  const g = v.g;
  const y = (value - .5) * SYNODIC;
  const retro = isRetro(y);
  const topY = v.h * .33;
  const rM = v.h * .2;
  const rE = .656 * rM;
  const ring = rM * 1.34;
  const C0 = { x: v.cx, y: topY };
  starRing(v, C0.x, C0.y, ring, .8);
  dashedRing(v, C0.x, C0.y, ring, C.star, .3);
  orbitRing(v, C0.x, C0.y, rE, rE, C.orbit, .5);
  orbitRing(v, C0.x, C0.y, rM, rM, C.orbit, .5);
  const marsPts = [];
  const marsFlags = [];
  for (let k = 0; k <= 48; k++) {
    const yy = y - 1.3 * (1 - k / 48);
    marsPts.push(polar(C0, rM, TAU * yy / 1.88));
    marsFlags.push(isRetro(yy));
  }
  trail(v, marsPts, C.mars, 2.8, marsFlags);
  const earth = polar(C0, rE, TAU * y);
  const mars = polar(C0, rM, TAU * y / 1.88);
  const dir = unit(mars.x - earth.x, mars.y - earth.y);
  const f = { x: earth.x - C0.x, y: earth.y - C0.y };
  const b = 2 * (f.x * dir.x + f.y * dir.y);
  const c = f.x * f.x + f.y * f.y - ring * ring;
  const s = (-b + Math.sqrt(b * b - 4 * c)) / 2;
  const spot = { x: earth.x + dir.x * s, y: earth.y + dir.y * s };
  const sightColor = retro ? C.coral : C.amber;
  g.save();
  g.globalAlpha = .8;
  g.strokeStyle = C.sight;
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(earth.x, earth.y);
  g.lineTo(spot.x, spot.y);
  g.stroke();
  g.restore();
  glow(v, spot.x, spot.y, 16, sightColor, .9);
  g.fillStyle = sightColor;
  g.beginPath();
  g.arc(spot.x, spot.y, 3.2, 0, TAU);
  g.fill();
  const speedE = .656;
  const speedM = .532;
  const arrowLen = rM * .26;
  const tangE = unit(-Math.sin(TAU * y), Math.cos(TAU * y));
  const tangM = unit(-Math.sin(TAU * y / 1.88), Math.cos(TAU * y / 1.88));
  arrow(v, earth.x, earth.y, tangE.x, tangE.y, arrowLen * speedE / speedE, C.earth, 2);
  arrow(v, mars.x, mars.y, tangM.x, tangM.y, arrowLen * speedM / speedE, C.mars, 2);
  sun(v, C0.x, C0.y, Math.max(8, rM * .14), time);
  planet(v, earth.x, earth.y, Math.max(4.5, rM * .11), 'earth');
  planet(v, mars.x, mars.y, Math.max(4, rM * .1), 'mars');
  if (!v.narrow) text(v, word(v, 'sun'), C0.x, C0.y + Math.max(8, rM * .14) + v.font, { align: 'center', size: v.font * .9 });
  text(v, word(v, 'earth'), earth.x + (earth.x > C0.x ? 10 : -10), earth.y - 9, { align: earth.x > C0.x ? 'left' : 'right', size: v.font * .9, color: C.earth });
  text(v, word(v, 'mars'), mars.x + (mars.x > C0.x ? 10 : -10), mars.y + 10, { align: mars.x > C0.x ? 'left' : 'right', size: v.font * .9, color: C.mars });
  if (!v.narrow) text(v, word(v, 'ringLabel'), C0.x, C0.y - ring - v.font * .7, { align: 'center', size: v.font * .85, color: C.sight, alpha: .85 });

  const sx0 = v.w * .04;
  const sx1 = v.w * .96;
  const sy0 = v.h * .66;
  const sy1 = v.h * .9;
  const half = Math.PI * .5;
  const mapLon = (lon) => (sx0 + sx1) / 2 + wrap(lon) * (sx1 - sx0) / 2 / half;
  g.save();
  g.fillStyle = 'rgba(4, 8, 18, .55)';
  roundPath(g, sx0, sy0, sx1 - sx0, sy1 - sy0, 6);
  g.fill();
  g.strokeStyle = 'rgba(143, 180, 234, .28)';
  g.lineWidth = 1;
  g.stroke();
  g.beginPath();
  g.rect(sx0, sy0, sx1 - sx0, sy1 - sy0);
  g.clip();
  for (let deg = -72; deg <= 72; deg += 3) {
    const x = mapLon(deg * Math.PI / 180);
    const major = deg % 15 === 0;
    g.globalAlpha = major ? .6 : .28;
    g.strokeStyle = C.sight;
    g.beginPath();
    g.moveTo(x, sy1);
    g.lineTo(x, sy1 - (major ? 9 : 4));
    g.stroke();
  }
  g.globalAlpha = 1;
  const rnd = seeded(333);
  for (let i = 0; i < 120; i++) {
    const lon = rnd() * TAU - Math.PI;
    const yy = sy0 + 4 + rnd() * (sy1 - sy0 - 16);
    if (Math.abs(wrap(lon)) > half) continue;
    g.globalAlpha = .3 + rnd() * .6;
    g.fillStyle = C.star;
    g.beginPath();
    g.arc(mapLon(lon), yy, .5 + rnd() * .9, 0, TAU);
    g.fill();
  }
  g.globalAlpha = 1;
  const stripPts = [];
  const stripFlags = [];
  for (let k = 0; k <= 60; k++) {
    const yy = y - 1.0 * (1 - k / 60);
    stripPts.push({ x: mapLon(skyLon(yy)), y: sy1 - 6 - (sy1 - sy0 - 14) * (1 - k / 60) });
    stripFlags.push(isRetro(yy));
  }
  trail(v, stripPts, C.prograde, 2.4, stripFlags);
  const nowX = mapLon(skyLon(y));
  glow(v, nowX, sy1 - 6, 14, C.mars, .8);
  g.fillStyle = C.mars;
  g.beginPath();
  g.arc(nowX, sy1 - 6, 4.2, 0, TAU);
  g.fill();
  g.restore();
  if (!v.narrow) text(v, word(v, 'sky'), sx0 + 10, sy0 + v.font * .95, { size: v.font * .85, color: C.sight, alpha: .9 });
  pill(v, retro ? word(v, 'retro') : word(v, 'prograde'), v.w - v.font * 7.2 - 16, 16, retro ? C.coral : C.prograde, retro ? 1 + .5 * Math.sin(time * 5) : 0);
}

function centralFire(v, time) {
  const g = v.g;
  const R = v.s * .42;
  const c = { x: v.cx, y: v.cy };
  const orbits = [
    [.26 * R, 1.4, .45, 'counterEarth', 6],
    [.48 * R, 1.4, .45, 'earth', 8],
    [.73 * R, .58, 2.5, 'moon', 5],
    [R, .27, -.85, 'sun', 12],
  ];
  for (const [radius] of orbits) orbitRing(v, c.x, c.y, radius, radius, C.orbit, .35);
  const flicker = 1 + .06 * Math.sin(time * 7.3) + .04 * Math.sin(time * 13.1 + 1);
  glow(v, c.x, c.y, R * .3 * flicker, C.fire, .55);
  glow(v, c.x, c.y, R * .12, '#ffd6a8', .9);
  g.save();
  g.fillStyle = C.fire;
  g.beginPath();
  g.arc(c.x, c.y, v.s * .035 * flicker, 0, TAU);
  g.fill();
  g.restore();
  const earthPos = polar(c, orbits[1][0], time * orbits[1][1] + orbits[1][2]);
  const cueEnd = polar(c, R * 1.22, Math.atan2(earthPos.y - c.y, earthPos.x - c.x));
  g.save();
  g.globalAlpha = .35;
  g.strokeStyle = C.fire;
  g.setLineDash([2, 5]);
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(c.x, c.y);
  g.lineTo(cueEnd.x, cueEnd.y);
  g.stroke();
  g.restore();
  for (const [radius, speed, phase, key, size] of orbits) {
    const p = polar(c, radius, time * speed + phase);
    if (key === 'counterEarth') {
      g.save();
      g.globalAlpha = .38;
      planet(v, p.x, p.y, size, 'planet');
      g.restore();
      text(v, word(v, 'ghost'), p.x + size + 6, p.y - 10, { size: v.font * .85, color: C.ghost, alpha: .85 });
    } else if (key === 'earth') {
      planet(v, p.x, p.y, size, 'earth');
      text(v, word(v, 'earth'), p.x + size + 6, p.y + 10, { size: v.font * .9, color: C.earth });
    } else if (key === 'moon') {
      planet(v, p.x, p.y, size, 'moon');
    } else {
      sun(v, p.x, p.y, size, time);
      text(v, word(v, 'sun'), p.x, p.y - size - 12, { align: 'center', size: v.font * .9, color: C.sun });
    }
  }
  text(v, word(v, 'fire'), c.x, c.y + v.s * .05 + v.font, { align: 'center', size: v.font * .95, color: C.fire });
  if (!v.narrow) text(v, word(v, 'sightCue'), cueEnd.x + 4, cueEnd.y, { size: v.font * .8, color: C.fire, alpha: .8, align: cueEnd.x > c.x ? 'left' : 'right' });
}

function ptolemy(v, time) {
  const C0 = { x: v.cx, y: v.cy };
  const Rd = v.s * .36;
  const Re = v.s * .15;
  const angleAt = (t) => t * .62 - .6;
  const epicycleAt = (t) => polar(C0, Rd, angleAt(t));
  const marsAt = (t) => polar(epicycleAt(t), Re, angleAt(t) * 3.1 + Math.PI);
  const lambda = (t) => Math.atan2(marsAt(t).y - C0.y, marsAt(t).x - C0.x);
  const retroAt = (t) => wrap(lambda(t + .02) - lambda(t - .02)) < 0;
  const center = epicycleAt(time);
  const mars = marsAt(time);
  orbitRing(v, C0.x, C0.y, Rd, Rd, C.orbit, .5);
  orbitRing(v, center.x, center.y, Re, Re, C.epicycle, .55);
  const pts = [];
  const flags = [];
  for (let k = 0; k <= 60; k++) {
    const t = time - 2.4 * (1 - k / 60);
    pts.push(marsAt(t));
    flags.push(retroAt(t));
  }
  trail(v, pts, C.mars, 2.8, flags);
  const retro = retroAt(time);
  const sightColor = retro ? C.coral : C.sight;
  v.g.save();
  v.g.globalAlpha = .75;
  v.g.strokeStyle = sightColor;
  v.g.lineWidth = 1.2;
  v.g.beginPath();
  v.g.moveTo(C0.x, C0.y);
  v.g.lineTo(mars.x, mars.y);
  v.g.stroke();
  v.g.restore();
  glow(v, center.x, center.y, 6, C.epicycle, .8);
  planet(v, C0.x, C0.y, Math.max(9, v.s * .055), 'earth');
  planet(v, mars.x, mars.y, Math.max(5, v.s * .03), 'mars');
  const dl = polar(C0, Rd, -Math.PI / 2 + .25);
  text(v, word(v, 'deferent'), dl.x + 6, dl.y - v.font * .4, { size: v.font * .9, color: C.orbit });
  const el = polar(center, Re, -Math.PI / 2 - .35);
  text(v, word(v, 'epicycle'), el.x, el.y - v.font * .6, { size: v.font * .9, color: C.epicycle, align: 'center' });
  text(v, word(v, 'earth'), C0.x, C0.y + Math.max(9, v.s * .055) + v.font, { size: v.font * .9, color: C.earth, align: 'center' });
  text(v, word(v, 'mars'), mars.x + 10, mars.y + 8, { size: v.font * .9, color: C.mars });
  pill(v, retro ? word(v, 'retro') : word(v, 'prograde'), v.w - v.font * 7.2 - 16, 16, retro ? C.coral : C.prograde, retro ? 1 + .5 * Math.sin(time * 5) : 0);
}

function copernicus(v, time) {
  const C0 = { x: v.cx, y: v.cy };
  const rM = v.s * .3;
  const rE = rM * .656;
  const ring = rM * 1.3;
  const theta = (t) => t * 1.1;
  const lambdaAt = (t) => {
    const e = polar(C0, rE, theta(t));
    const m = polar(C0, rM, theta(t) / 1.88);
    return Math.atan2(m.y - e.y, m.x - e.x);
  };
  const retroAt = (t) => wrap(lambdaAt(t + .02) - lambdaAt(t - .02)) < 0;
  starRing(v, C0.x, C0.y, ring, .8);
  dashedRing(v, C0.x, C0.y, ring, C.star, .3);
  orbitRing(v, C0.x, C0.y, rE, rE, C.earth, .5);
  orbitRing(v, C0.x, C0.y, rM, rM, C.mars, .5);
  const marsPts = [];
  const marsFlags = [];
  const ringPts = [];
  const ringFlags = [];
  for (let k = 0; k <= 60; k++) {
    const t = time - 3 * (1 - k / 60);
    marsPts.push(polar(C0, rM, theta(t) / 1.88));
    marsFlags.push(retroAt(t));
    ringPts.push(polar(C0, ring * .995, lambdaAt(t)));
    ringFlags.push(retroAt(t));
  }
  trail(v, marsPts, C.mars, 2.6, marsFlags);
  trail(v, ringPts, C.sight, 2.2, ringFlags);
  const earth = polar(C0, rE, theta(time));
  const mars = polar(C0, rM, theta(time) / 1.88);
  const dir = unit(mars.x - earth.x, mars.y - earth.y);
  const f = { x: earth.x - C0.x, y: earth.y - C0.y };
  const b = 2 * (f.x * dir.x + f.y * dir.y);
  const c = f.x * f.x + f.y * f.y - ring * ring;
  const s = (-b + Math.sqrt(b * b - 4 * c)) / 2;
  const spot = { x: earth.x + dir.x * s, y: earth.y + dir.y * s };
  const retro = retroAt(time);
  v.g.save();
  v.g.globalAlpha = .8;
  v.g.strokeStyle = retro ? C.coral : C.sight;
  v.g.lineWidth = 1.2;
  v.g.beginPath();
  v.g.moveTo(earth.x, earth.y);
  v.g.lineTo(spot.x, spot.y);
  v.g.stroke();
  v.g.restore();
  glow(v, spot.x, spot.y, 14, retro ? C.coral : C.amber, .9);
  sun(v, C0.x, C0.y, Math.max(11, v.s * .05), time);
  planet(v, earth.x, earth.y, Math.max(7, v.s * .03), 'earth');
  planet(v, mars.x, mars.y, Math.max(5.5, v.s * .024), 'mars');
  text(v, word(v, 'sun'), C0.x, C0.y + Math.max(11, v.s * .05) + v.font * .9, { align: 'center', size: v.font * .9, color: C.sun });
  text(v, word(v, 'earth'), earth.x + (earth.x > C0.x ? 10 : -10), earth.y - 10, { align: earth.x > C0.x ? 'left' : 'right', size: v.font * .9, color: C.earth });
  text(v, word(v, 'mars'), mars.x + (mars.x > C0.x ? 10 : -10), mars.y + 10, { align: mars.x > C0.x ? 'left' : 'right', size: v.font * .9, color: C.mars });
  text(v, word(v, 'ringLabel'), C0.x, C0.y - ring - v.font * .7, { align: 'center', size: v.font * .85, color: C.sight, alpha: .85 });
  pill(v, retro ? word(v, 'retro') : word(v, 'prograde'), v.w - v.font * 7.2 - 16, 16, retro ? C.coral : C.prograde, retro ? 1 + .5 * Math.sin(time * 5) : 0);
}

function tycho(v, time) {
  const g = v.g;
  const C0 = { x: v.cx, y: v.cy };
  const rS = v.s * .2;
  const sunAt = (t) => polar(C0, rS, t * .62 - .4);
  const venusAt = (t) => polar(sunAt(t), rS * .72, t * 1 + .5);
  const marsAt = (t) => polar(sunAt(t), rS * 1.52, t * .33 + 1.2);
  const moonAt = (t) => polar(C0, v.s * .09, t * 2.2 + 1);
  const S = sunAt(time);
  const Vn = venusAt(time);
  const M = marsAt(time);
  const Mo = moonAt(time);
  orbitRing(v, C0.x, C0.y, rS, rS, C.sun, .3);
  orbitRing(v, S.x, S.y, rS * .72, rS * .72, C.venus, .45);
  orbitRing(v, S.x, S.y, rS * 1.52, rS * 1.52, C.mars, .35);
  const vPts = [];
  const mPts = [];
  for (let k = 0; k <= 50; k++) {
    const t = time - 3 * (1 - k / 50);
    vPts.push(venusAt(t));
    mPts.push(marsAt(t));
  }
  trail(v, mPts, C.mars, 2, null);
  trail(v, vPts, C.venus, 2.4, null);
  const sunDirVenus = unit(S.x - Vn.x, S.y - Vn.y);
  const cosVenus = sunDirVenus.x * unit(C0.x - Vn.x, C0.y - Vn.y).x + sunDirVenus.y * unit(C0.x - Vn.x, C0.y - Vn.y).y;
  const sunDirMoon = unit(S.x - Mo.x, S.y - Mo.y);
  const earthFromMoon = unit(C0.x - Mo.x, C0.y - Mo.y);
  const cosMoon = sunDirMoon.x * earthFromMoon.x + sunDirMoon.y * earthFromMoon.y;
  const sunR = Math.max(10, v.s * .04);
  sun(v, S.x, S.y, sunR, time);
  planet(v, C0.x, C0.y, Math.max(8, v.s * .036), 'earth');
  phaseBody(v, Mo.x, Mo.y, Math.max(4.5, v.s * .016), sunDirMoon, cosMoon, C.moon);
  phaseBody(v, Vn.x, Vn.y, Math.max(6, v.s * .026), sunDirVenus, cosVenus, C.venus);
  planet(v, M.x, M.y, Math.max(5, v.s * .022), 'mars');
  text(v, word(v, 'earth'), C0.x - Math.max(8, v.s * .036) - 8, C0.y + v.font * .6, { align: 'right', size: v.font * .9, color: C.earth });
  text(v, word(v, 'sun'), S.x + sunR + 8, S.y - sunR - 4, { size: v.font * .9, color: C.sun });
  text(v, word(v, 'venus'), Vn.x - 10, Vn.y + 12, { align: 'right', size: v.font * .9, color: C.venus });
  text(v, word(v, 'mars'), M.x + 10, M.y + 8, { size: v.font * .9, color: C.mars });
  text(v, word(v, 'moon'), Mo.x + 7, Mo.y + 7, { size: v.font * .8, color: C.moon, alpha: .9 });
  const inset = { x: v.font * 2.6 + 12, y: v.h - v.font * 2.6 - 14 };
  const insetR = v.font * 2.1;
  glow(v, inset.x, inset.y, insetR * 1.6, C.venus, .14);
  phaseBody(v, inset.x, inset.y, insetR, sunDirVenus, cosVenus, C.venus);
  text(v, `${word(v, 'venus')} · ${phaseName(v, cosVenus)}`, inset.x + insetR + 10, inset.y, { size: v.font * .95, color: C.venus });
}

const ellipseOrbit = (v, e, a) => {
  const c = { x: v.cx, y: v.cy };
  const b = a * Math.sqrt(1 - e * e);
  const f1 = { x: c.x - a * e, y: c.y };
  const f2 = { x: c.x + a * e, y: c.y };
  return { c, a, b, e, f1, f2 };
};

function ellipsePoint(o, meanAnomaly) {
  const mean = meanAnomaly % TAU;
  let anomaly = mean;
  for (let i = 0; i < 7; i++) {
    anomaly -= (anomaly - o.e * Math.sin(anomaly) - mean) / (1 - o.e * Math.cos(anomaly));
  }
  return { x: o.c.x - o.a * Math.cos(anomaly), y: o.c.y + o.b * Math.sin(anomaly) };
}

function ellipses(v, time, e) {
  const g = v.g;
  const a = Math.max(1, Math.min(v.w * .4, v.h * .42, v.h / 2 - v.font * 2.9));
  const o = ellipseOrbit(v, e, a);
  dashedRing(v, o.c.x, o.c.y, a, C.reference, .7);
  orbitRing(v, o.c.x, o.c.y, o.a, o.b, C.orbit, .9);
  const tr = [];
  for (let k = 0; k <= 50; k++) tr.push(ellipsePoint(o, time * .73 + .45 - 1.6 * (1 - k / 50)));
  trail(v, tr, C.earth, 2.4);
  const p = ellipsePoint(o, time * .73 + .45);
  g.save();
  g.lineCap = 'round';
  g.strokeStyle = C.amber;
  g.globalAlpha = .9;
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(o.f1.x, o.f1.y);
  g.lineTo(p.x, p.y);
  g.stroke();
  g.strokeStyle = C.sight;
  g.globalAlpha = .75;
  g.beginPath();
  g.moveTo(o.f2.x, o.f2.y);
  g.lineTo(p.x, p.y);
  g.stroke();
  g.restore();
  glow(v, o.f1.x, o.f1.y, v.s * .14, C.sun, .45);
  sun(v, o.f1.x, o.f1.y, Math.max(7, v.s * .04), time);
  g.save();
  g.fillStyle = C.shadow;
  g.strokeStyle = C.focus;
  g.lineWidth = 1.4;
  g.beginPath();
  g.arc(o.f2.x, o.f2.y, 4.5, 0, TAU);
  g.fill();
  g.stroke();
  g.restore();
  planet(v, p.x, p.y, Math.max(6.5, v.s * .034), 'planet');
  const r1 = Math.hypot(p.x - o.f1.x, p.y - o.f1.y) / a;
  const r2 = Math.hypot(p.x - o.f2.x, p.y - o.f2.y) / a;
  dimension(v, o.c.x, o.c.y + o.b + v.font * 1.6, o.c.x + a, o.c.y + o.b + v.font * 1.6, word(v, 'semiA'), C.sight);
  text(v, word(v, 'focusOne'), o.f1.x - 2, o.f1.y - v.font * 1.5, { align: 'center', size: v.font * .9, color: C.sun });
  text(v, word(v, 'focusTwo'), o.f2.x, o.f2.y + v.font * 1.3, { align: 'center', size: v.font * .9, color: C.focus });
  text(v, `e = ${e.toFixed(2)}`, 12, 16, { size: v.font, color: C.amber });
  text(v, word(v, 'sumLabel'), 12, v.h - v.font * 2.6, { size: v.font * .9, color: C.sight });
  text(v, `r₁ = ${r1.toFixed(2)}a   r₂ = ${r2.toFixed(2)}a   Σ = ${(r1 + r2).toFixed(2)}a`, 12, v.h - v.font * 1.2, { size: v.font * .9, color: C.sight, alpha: .9 });
}

function wedge(v, o, from, to, color, alpha) {
  const g = v.g;
  const steps = 28;
  const grad = g.createLinearGradient(o.f1.x, o.f1.y, o.c.x + o.a, o.c.y);
  grad.addColorStop(0, rgba(color, alpha * .45));
  grad.addColorStop(1, rgba(color, alpha));
  g.save();
  g.fillStyle = grad;
  g.beginPath();
  g.moveTo(o.f1.x, o.f1.y);
  for (let i = 0; i <= steps; i++) {
    const p = ellipsePoint(o, from + (to - from) * i / steps);
    g.lineTo(p.x, p.y);
  }
  g.closePath();
  g.fill();
  g.strokeStyle = rgba(color, .8);
  g.lineWidth = 1;
  g.stroke();
  g.restore();
}

function areas(v, time) {
  const e = .5;
  const a = Math.max(1, Math.min(v.w * .4, v.h * .42, v.h / 2 - v.font * 2.9));
  const o = ellipseOrbit(v, e, a);
  const delta = .84;
  const mean = time * .73 + .45;
  orbitRing(v, o.c.x, o.c.y, o.a, o.b, C.orbit, .9);
  wedge(v, o, -delta / 2, delta / 2, C.amber, .32);
  wedge(v, o, Math.PI - delta / 2, Math.PI + delta / 2, C.earth, .32);
  wedge(v, o, mean - delta, mean, C.amber, .18);
  const p = ellipsePoint(o, mean);
  const q1 = ellipsePoint(o, mean + .01);
  const q0 = ellipsePoint(o, mean - .01);
  const dir = unit(q1.x - q0.x, q1.y - q0.y);
  const rHat = Math.hypot(p.x - o.f1.x, p.y - o.f1.y) / a;
  const vp = Math.sqrt((1 + e) / (1 - e));
  const speed = Math.sqrt(Math.max(0, 2 / rHat - 1)) / vp;
  glow(v, o.f1.x, o.f1.y, v.s * .14, C.sun, .4);
  sun(v, o.f1.x, o.f1.y, Math.max(7, v.s * .04), time);
  planet(v, p.x, p.y, Math.max(6.5, v.s * .034), 'planet');
  arrow(v, p.x, p.y, dir.x, dir.y, 16 + 26 * speed, C.amber, 2.2);
  const peri = ellipsePoint(o, 0);
  const aph = ellipsePoint(o, Math.PI);
  text(v, v.narrow && v.en ? 'Perihelion' : word(v, 'perihelion'), peri.x - v.font * .4, peri.y - v.font * 2.2, { align: 'left', size: v.font * .85, color: C.amber });
  text(v, v.narrow && v.en ? 'Aphelion' : word(v, 'aphelion'), aph.x + v.font * .4, aph.y - v.font * 2.2, { align: 'right', size: v.font * .85, color: C.earth });
  text(v, word(v, 'equal'), o.c.x, Math.min(v.h - v.font * 1.2, o.c.y + o.b + v.font * 2.7), { align: 'center', size: v.font * .95, color: C.sight });
  text(v, `${word(v, 'speedRatio')}  ${speed.toFixed(2)}`, 12, 16, { size: v.font * .95, color: C.sight });
}

function periodsScene(v, time) {
  const au = v.s * .2;
  const c = { x: v.cx, y: v.cy };
  orbitRing(v, c.x, c.y, au, au, C.earth, .6);
  orbitRing(v, c.x, c.y, 2 * au, 2 * au, C.ghost, .55);
  const inner = (t) => polar(c, au, -Math.PI / 2 + t * TAU / 6);
  const outer = (t) => polar(c, 2 * au, -Math.PI / 2 + t * TAU / (6 * 2.83));
  const trIn = [];
  const trOut = [];
  for (let k = 0; k <= 40; k++) {
    const t = time - 2.2 * (1 - k / 40);
    trIn.push(inner(t));
    trOut.push(outer(t));
  }
  trail(v, trIn, C.earth, 2.4);
  trail(v, trOut, C.ghost, 2.4);
  sun(v, c.x, c.y, Math.max(9, v.s * .05), time);
  planet(v, inner(time).x, inner(time).y, Math.max(6, v.s * .03), 'earth');
  planet(v, outer(time).x, outer(time).y, Math.max(6, v.s * .03), 'mars');
  dimension(v, c.x, c.y + v.font * 1.1, c.x + au, c.y + v.font * 1.1, word(v, 'inner'), C.earth);
  dimension(v, c.x, c.y - v.font * 1.1, c.x + 2 * au, c.y - v.font * 1.1, word(v, 'outer'), C.ghost);
  const lapsIn = time / 6;
  const lapsOut = time / (6 * 2.83);
  const lap = (n) => n.toFixed(1);
  text(v, `${word(v, 'inner')}  ${lap(lapsIn)} ${word(v, 'laps')}`, 12, 16, { size: v.font * .95, color: C.earth });
  text(v, `${word(v, 'outer')}  ${lap(lapsOut)} ${word(v, 'laps')}`, 12, 16 + v.font * 1.6, { size: v.font * .95, color: C.ghost });
  const ratioText = lapsOut >= 1 ? word(v, 'ratio') : word(v, 'waiting');
  text(v, ratioText, 12, v.h - v.font * 1.4, { size: v.font * .95, color: C.sight });
}

function cannonRadius() {
  return 1.1;
}

const CANNON_STEP = .01;
const trajectories = new Map();

function integrateCannon(ratio) {
  const r0 = cannonRadius();
  const acceleration = (x, y) => {
    const r3 = Math.hypot(x, y) ** 3;
    return [-x / r3, -y / r3];
  };
  const energy = ratio ** 2 / 2 - 1 / r0;
  const escapes = energy >= 0;
  const period = escapes ? Infinity : TAU * (-1 / (2 * energy)) ** 1.5;
  let state = [0, r0, ratio, 0];
  let t = 0;
  let outcome = escapes ? 'escapes' : 'orbits';
  let rmax = r0;
  const points = [{ x: state[0], y: state[1] }];
  while (t < period) {
    const [x, y, vx, vy] = state;
    const k1 = [vx, vy, ...acceleration(x, y)];
    const s2 = state.map((q, i) => q + k1[i] * CANNON_STEP / 2);
    const k2 = [s2[2], s2[3], ...acceleration(s2[0], s2[1])];
    const s3 = state.map((q, i) => q + k2[i] * CANNON_STEP / 2);
    const k3 = [s3[2], s3[3], ...acceleration(s3[0], s3[1])];
    const s4 = state.map((q, i) => q + k3[i] * CANNON_STEP);
    const k4 = [s4[2], s4[3], ...acceleration(s4[0], s4[1])];
    state = state.map((q, i) => q + (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) * CANNON_STEP / 6);
    t += CANNON_STEP;
    points.push({ x: state[0], y: state[1] });
    const r = Math.hypot(state[0], state[1]);
    rmax = Math.max(rmax, Math.min(r, 6));
    if (r < 1) {
      outcome = 'hits';
      break;
    }
    if (escapes && r > 8) break;
    if (t > 60) break;
  }
  return { points, outcome, duration: t, rmax };
}

function trajectory(ratio) {
  const key = ratio.toFixed(2);
  if (!trajectories.has(key)) trajectories.set(key, integrateCannon(Number(key)));
  return trajectories.get(key);
}

export function cannonOutcome(ratio) {
  return trajectory(ratio).outcome;
}

const ghostSpeeds = [[.6, C.coral], [1, C.mint], [1.45, C.amber]];

function cannon(v, time, ratio) {
  const g = v.g;
  const current = trajectory(ratio);
  const base = v.s * .2;
  const scale = Math.min(base, (v.h * .46) / current.rmax);
  const origin = { x: v.cx, y: v.h * .66 };
  const toScreen = ({ x, y }) => ({ x: origin.x + scale * x, y: origin.y - scale * y });
  const earthR = scale;
  const top = toScreen({ x: 0, y: 1 });

  glow(v, origin.x, origin.y, earthR * 1.5, C.earth, .18);
  body(v, origin, earthR);
  const apex = toScreen({ x: 0, y: cannonRadius() });
  g.save();
  g.fillStyle = C.rock;
  g.beginPath();
  g.moveTo(apex.x - scale * .12, top.y + scale * .02);
  g.lineTo(apex.x, apex.y);
  g.lineTo(apex.x + scale * .12, top.y + scale * .02);
  g.closePath();
  g.fill();
  g.fillStyle = '#eef4ff';
  g.beginPath();
  g.moveTo(apex.x - scale * .03, apex.y + scale * .01);
  g.lineTo(apex.x, apex.y);
  g.lineTo(apex.x + scale * .03, apex.y + scale * .01);
  g.closePath();
  g.fill();
  g.restore();
  g.save();
  g.fillStyle = C.shadow;
  g.fillRect(apex.x - 1, apex.y - 6, 14, 4);
  g.restore();

  for (const [ratioRef, color] of ghostSpeeds) {
    const tr = trajectory(ratioRef);
    const pts = tr.points.map(toScreen);
    g.save();
    g.globalAlpha = .28;
    g.setLineDash([3, 5]);
    g.strokeStyle = color;
    g.lineWidth = 1.2;
    g.beginPath();
    pts.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
    g.stroke();
    g.restore();
  }

  const simTime = time * .8;
  const duration = current.duration;
  const sim = simTime % duration;
  const index = Math.min(current.points.length - 1, Math.floor(sim / CANNON_STEP));
  const drawn = current.points.slice(0, index + 1).map(toScreen);
  trail(v, drawn, C.amber, 2.6);
  const shot = toScreen(current.points[index]);
  const next = toScreen(current.points[Math.min(index + 1, current.points.length - 1)]);
  const vdir = unit(next.x - shot.x, next.y - shot.y);
  const rNow = Math.hypot(current.points[index].x, current.points[index].y);
  const gdir = unit(origin.x - shot.x, origin.y - shot.y);
  glow(v, shot.x, shot.y, 12, C.white, .8);
  g.fillStyle = C.white;
  g.beginPath();
  g.arc(shot.x, shot.y, 3.4, 0, TAU);
  g.fill();
  arrow(v, shot.x, shot.y, vdir.x, vdir.y, 26, C.amber, 2);
  arrow(v, shot.x, shot.y, gdir.x, gdir.y, Math.min(34, 14 / Math.max(rNow * rNow, .2)), C.earth, 2);

  if (current.outcome === 'hits') {
    const impact = toScreen(current.points[current.points.length - 1]);
    const left = duration - sim;
    if (left < .8) {
      const f = 1 - left / .8;
      g.save();
      g.globalAlpha = (1 - f) * .9;
      g.strokeStyle = C.coral;
      g.lineWidth = 2;
      g.beginPath();
      g.arc(impact.x, impact.y, 4 + f * 26, 0, TAU);
      g.stroke();
      g.restore();
      glow(v, impact.x, impact.y, 22 * (1 - f) + 6, C.coral, .7 * (1 - f));
    }
  }

  const speed = (7.9 * ratio).toFixed(1);
  const colour = current.outcome === 'hits' ? C.coral : current.outcome === 'orbits' ? C.mint : C.amber;
  text(v, `${word(v, 'speed')} ≈ ${speed} km/s`, 12, 16, { size: v.font, color: C.sight });
  pill(v, word(v, current.outcome === 'hits' ? 'fall' : current.outcome === 'orbits' ? 'orbit' : 'escape'), 12, 16 + v.font * 1.9, colour, 0);
}

function body(v, c, r) {
  const canvas = cachedEarth(Math.round(r), v.dpr);
  v.g.drawImage(canvas, c.x - r * 1.2, c.y - r * 1.2, r * 2.4, r * 2.4);
}

function cachedEarth(r, dpr) {
  const size = r * 2.4;
  return cached(`earth-cannon|${r}|${dpr}`, size, dpr, (p, cx, cy) => {
    const ocean = p.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r);
    ocean.addColorStop(0, '#6fb6ff');
    ocean.addColorStop(.6, '#2a6fc4');
    ocean.addColorStop(1, '#0b2a5c');
    p.fillStyle = ocean;
    p.beginPath();
    p.arc(cx, cy, r, 0, TAU);
    p.fill();
    p.save();
    p.beginPath();
    p.arc(cx, cy, r, 0, TAU);
    p.clip();
    const blobs = [[-.3, -.1, .32, .22, -.4], [.25, .15, .28, .18, .3], [-.05, .45, .22, .12, .1], [.35, -.35, .2, .12, .7], [-.5, .3, .14, .1, .2]];
    for (const [dx, dy, rx, ry, rot] of blobs) {
      p.fillStyle = 'rgba(96, 170, 96, .85)';
      p.beginPath();
      p.ellipse(cx + dx * r, cy + dy * r, rx * r, ry * r, rot, 0, TAU);
      p.fill();
    }
    const night = p.createLinearGradient(cx - r, cy, cx + r, cy);
    night.addColorStop(0, 'rgba(0,0,0,0)');
    night.addColorStop(1, 'rgba(0, 6, 18, .55)');
    p.fillStyle = night;
    p.fillRect(cx - r, cy - r, r * 2, r * 2);
    p.restore();
    const atmos = p.createRadialGradient(cx, cy, r * .96, cx, cy, r * 1.14);
    atmos.addColorStop(0, 'rgba(160, 220, 255, .75)');
    atmos.addColorStop(1, 'rgba(160, 220, 255, 0)');
    p.fillStyle = atmos;
    p.beginPath();
    p.arc(cx, cy, r * 1.14, 0, TAU);
    p.fill();
  });
}

function gravity(v, time, distance) {
  const g = v.g;
  const gap = v.w * .1 * distance;
  const lx = v.cx - gap;
  const rx = v.cx + gap;
  const y = v.cy - v.h * .04;
  const left = { x: lx, y };
  const right = { x: rx, y };
  const r1 = v.s * .075;
  const r2 = v.s * .09;
  const length = v.s * .11 / (distance * distance);
  glow(v, left.x, left.y, r1 * 3.2, C.earth, .18);
  glow(v, right.x, right.y, r2 * 3.2, C.mars, .16);
  planet(v, left.x, left.y, r1, 'earth');
  planet(v, right.x, right.y, r2, 'mars');
  arrow(v, left.x + r1 + 6, y, 1, 0, length, C.amber, 3);
  arrow(v, right.x - r2 - 6, y, -1, 0, length, C.amber, 3);
  const rulerY = y + v.s * .25;
  g.save();
  g.strokeStyle = C.sight;
  g.globalAlpha = .6;
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(left.x, rulerY);
  g.lineTo(right.x, rulerY);
  g.moveTo(left.x, rulerY - 6);
  g.lineTo(left.x, rulerY + 6);
  g.moveTo(right.x, rulerY - 6);
  g.lineTo(right.x, rulerY + 6);
  g.stroke();
  g.restore();
  text(v, word(v, 'r'), (left.x + right.x) / 2, rulerY + v.font * 1.1, { align: 'center', size: v.font * 1.1, color: C.sight });
  text(v, word(v, 'field'), 12, 16, { size: v.font * .95, color: C.amber });
  text(v, word(v, 'gravityNote'), 12, 16 + v.font * 1.6, { size: v.font * .85, color: C.sight, alpha: .85 });
  text(v, word(v, 'force'), (left.x + right.x) / 2, y - v.s * .15, { align: 'center', size: v.font * .9, color: C.amber, alpha: .85 });
}

const scenes = {
  'central-fire': centralFire,
  ptolemy,
  copernicus,
  tycho,
  retrograde,
  ellipses,
  areas,
  periods: periodsScene,
  cannon,
  gravity,
};

export function drawSolarDiagram(ctx, scene, time, value, options = {}) {
  const w = options.w || diagramSize.width;
  const h = options.h || diagramSize.height;
  const v = view(ctx, { w, h, dpr: options.dpr, isEn: options.isEn });
  ctx.save();
  background(v);
  ctx.lineWidth = 1.3;
  scenes[scene](v, time, value);
  ctx.restore();
}
