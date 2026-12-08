import { background, glow, rgba, text, trail, view } from '@/utils/solar-history-diagrams';

export const achievementsSize = { width: 640, height: 400 };

const TAU = Math.PI * 2;
const GOLD = '#f2c265';
const WHITE = '#eef4ff';
const DIM = '#9fb0c8';
const MINT = '#7ee2c5';
const CORAL = '#ff5f6d';
const SKY = '#8fb4ea';

const altitudes = [
  { h: 3, zh: '莱特飞行者首飞（约 3 米）', en: 'Wright Flyer first flight (about 3 m)' },
  { h: 11000, zh: '客机巡航（约 10–12 公里）', en: 'Airliner cruise (about 10–12 km)' },
  { h: 100000, zh: '卡门线（100 公里）', en: 'Kármán line (100 km)' },
  { h: 400000, zh: '国际空间站（约 400 公里）', en: 'ISS (about 400 km)' },
  { h: 35786000, zh: '地球同步轨道（35,786 公里）', en: 'Geostationary orbit (35,786 km)' },
  { h: 384400000, zh: '月球（约 384,400 公里）', en: 'The Moon (about 384,400 km)' },
];

const speeds = [
  { v: .0444, zh: '林德伯格巡航（约 160 公里/时）', en: 'Lindbergh cruise (about 160 km/h)', short: { zh: '林德伯格', en: 'Lindbergh' } },
  { v: .343, zh: '海平面声速', en: 'Sea-level speed of sound', short: { zh: '声速', en: 'Sound' } },
  { v: .313, zh: '贝尔 X-1（马赫 1.06，高空）', en: 'Bell X-1 (Mach 1.06, high altitude)', short: { zh: 'X-1', en: 'X-1' }, tone: 'gold' },
  { v: .605, zh: '协和号巡航（马赫 2.04）', en: 'Concorde cruise (Mach 2.04)', short: { zh: '协和号', en: 'Concorde' } },
  { v: 7.7, zh: '国际空间站轨道速度（约 7.7 公里/秒）', en: 'ISS orbital speed (about 7.7 km/s)', short: { zh: '空间站', en: 'ISS' } },
  { v: 11, zh: '阿波罗返回再入（约 11 公里/秒）', en: 'Apollo re-entry (about 11 km/s)', short: { zh: '阿波罗', en: 'Apollo' } },
  { v: 17, zh: '旅行者 1 号相对太阳（约 17 公里/秒）', en: 'Voyager 1 relative to the Sun (about 17 km/s)', short: { zh: '旅行者 1 号', en: 'Voyager 1' } },
  { v: 192.22, zh: '帕克太阳探测器（192.22 公里/秒）', en: 'Parker Solar Probe (192.22 km/s)', short: { zh: '帕克', en: 'Parker' }, tone: 'coral' },
];

function formatHeight(h, en) {
  if (h < 1000) return `${Math.round(h)} m`;
  return `${Math.round(h / 1000).toLocaleString('en-US')} km`;
}

function drawAltitude(v, value, time) {
  const g = v.g;
  const axisX = v.w * .22;
  const top = v.h * .1;
  const bottom = v.h * .9;
  const logMax = Math.log10(4e8);
  const yOf = (h) => bottom - (Math.log10(Math.max(1, h)) / logMax) * (bottom - top);
  g.save();
  g.strokeStyle = rgba(SKY, .45);
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(axisX, top);
  g.lineTo(axisX, bottom);
  g.stroke();
  g.restore();
  const probeH = Math.pow(10, value * logMax);
  const probeY = yOf(probeH);
  altitudes.forEach((m) => {
    const y = yOf(m.h);
    const reached = probeH >= m.h;
    g.save();
    g.strokeStyle = rgba(reached ? GOLD : SKY, reached ? .9 : .35);
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(axisX - 8, y);
    g.lineTo(axisX + 8, y);
    g.stroke();
    g.restore();
    text(v, v.en ? m.en : m.zh, axisX + 16, y, { size: v.font * .9, color: reached ? GOLD : DIM, alpha: reached ? 1 : .8 });
  });
  const trailPts = [];
  for (let k = 0; k <= 40; k++) {
    const hh = Math.pow(10, (value * k / 40) * logMax);
    trailPts.push({ x: axisX, y: yOf(hh) });
  }
  trail(v, trailPts, MINT, 2.4);
  glow(v, axisX, probeY, 14, MINT, .8);
  g.save();
  g.fillStyle = WHITE;
  g.beginPath();
  g.arc(axisX, probeY, 3.5, 0, TAU);
  g.fill();
  g.restore();
  text(v, `${v.en ? 'Altitude' : '高度'} ${formatHeight(probeH, v.en)}`, 12, v.h - v.font * 2.6, { size: v.font * 1.05, color: GOLD, weight: 700 });
  text(v, v.en ? 'Logarithmic scale, schematic, not to scale' : '对数刻度，示意图，未按比例', v.w - 12, v.h - 14, { align: 'right', size: v.font * .85, color: DIM });
  void time;
}

function drawSpeed(v, value, time) {
  const g = v.g;
  const left = v.w * .4;
  const maxLen = v.w * .5;
  const lo = Math.log10(.1);
  const hi = Math.log10(200);
  const rows = speeds.length;
  const rowH = (v.h * .72) / rows;
  const top = v.h * .16;
  speeds.forEach((s, i) => {
    const y = top + i * rowH + rowH * .5;
    const frac = (Math.log10(s.v) - lo) / (hi - lo);
    const grow = Math.min(1, Math.max(0, value * rows - i));
    const len = maxLen * frac * grow;
    const color = s.tone === 'coral' ? CORAL : s.tone === 'gold' ? GOLD : MINT;
    g.save();
    g.fillStyle = color;
    g.globalAlpha = .85;
    g.beginPath();
    g.roundRect?.(left, y - 6, Math.max(2, len), 12, 6);
    g.fill();
    g.restore();
    const name = v.narrow ? (v.en ? s.short.en : s.short.zh) : (v.en ? s.en : s.zh);
    text(v, name, left - 10, y, { align: 'right', size: v.font, color: WHITE, alpha: .92 });
    if (grow > .9) {
      const label = s.v >= 1 ? `${s.v.toLocaleString('en-US', { maximumFractionDigits: 2 })} km/s` : `${Math.round(s.v * 1000)} m/s`;
      text(v, label, left + Math.max(2, len) + 8, y, { size: v.font, color, weight: 700 });
    }
  });
  text(v, v.en ? 'Speed, logarithmic scale' : '速度，对数刻度', 12, v.h - v.font * 2.6, { size: v.font * 1.05, color: GOLD, weight: 700 });
  text(v, v.en ? 'Schematic, not to scale' : '示意图，未按比例', v.w - 12, v.h - 14, { align: 'right', size: v.font * .85, color: DIM });
  void time;
}

export function drawAchievements(ctx, scene, time, value, options = {}) {
  const w = options.w || achievementsSize.width;
  const h = options.h || achievementsSize.height;
  const v = view(ctx, { w, h, dpr: options.dpr, isEn: options.isEn });
  ctx.save();
  ctx.clearRect(0, 0, w, h);
  background(v, time);
  ctx.lineWidth = 1.3;
  if (scene === 'altitude') drawAltitude(v, value, time);
  if (scene === 'speed') drawSpeed(v, value, time);
  ctx.restore();
}
