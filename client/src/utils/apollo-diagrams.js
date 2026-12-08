import { background, cached, dimension, glow, pill, planet, polar, rgba, roundPath, sun, text, trail, unit, view } from '@/utils/solar-history-diagrams';

export const apolloSize = { width: 640, height: 400 };

const TAU = Math.PI * 2;
const NASA_RED = '#fc3d21';
const GOLD = '#f2c265';
const WHITE = '#eef4ff';
const DIM = '#9fb0c8';
const SKY = '#8fb4ea';

const STACK_TOTAL = 99;
const stageParts = [
  { key: 'ic', zh: 'S-IC 第一级', en: 'S-IC first stage', h: 42, color: '#d9dde4' },
  { key: 'ii', zh: 'S-II 第二级', en: 'S-II second stage', h: 25, color: '#c4cad4' },
  { key: 'ivb', zh: 'S-IVB 第三级', en: 'S-IVB third stage', h: 18, color: '#aab3bf' },
  { key: 'csm', zh: '指令与服务舱 · 登月舱', en: 'Command & service module, lunar module', h: 14, color: '#f3f5f8' },
];
const SAT_LIMIT = 164.3;

function metAt(value) {
  return value < .5 ? value / .5 * 12 : 12 + (value - .5) / .5 * (SAT_LIMIT - 12);
}

function clock(min, en) {
  const total = Math.round(min * 60);
  const hh = Math.floor(total / 3600);
  const mm = Math.floor(total % 3600 / 60);
  const ss = total % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return en ? `MET ${pad(hh)}:${pad(mm)}:${pad(ss)}` : `任务时间 ${pad(hh)}:${pad(mm)}:${pad(ss)}`;
}

function saturnPhase(met, en) {
  if (met < .5) return en ? 'Liftoff' : '起飞';
  if (met < 2.67) return en ? 'First stage burning' : '第一级工作';
  if (met < 12) return en ? 'First stage gone · second stage burning' : '第一级已分离 · 第二级工作';
  if (met < SAT_LIMIT - .5) return en ? 'In Earth parking orbit' : '地球停泊轨道';
  return en ? 'Trans-lunar injection (2:44:16)' : '奔月入射（2 时 44 分 16 秒）';
}

function drawSaturn(v, value, time) {
  const g = v.g;
  const met = metAt(value);
  const baseY = v.h * .9;
  const stackH = v.h * .66;
  const unitH = stackH / STACK_TOTAL;
  const x = v.cx;
  const rise = v.h * .14 * Math.min(1, met / 2.67);
  const ghostY = met > 2.67 ? 0 : 0;
  let y = baseY - rise;
  const fallen = [];
  for (const part of stageParts) {
    const partH = part.h * unitH;
    const detach = part.key === 'ic' ? 2.67 : part.key === 'ii' ? 12 : null;
    if (detach !== null && met >= detach) {
      const f = Math.min(1, (met - detach) / 3);
      fallen.push({ part, top: y - partH, h: partH, drop: f });
    } else if (part.key === 'csm' && met >= SAT_LIMIT - .5 && value >= .9) {
      const f = Math.min(1, (value - .9) / .1);
      drawPart(v, part, x + f * v.w * .18, y - partH, partH, 1, true);
    } else {
      drawPart(v, part, x, y - partH, partH, 1, false);
    }
    y -= partH;
  }
  for (const f of fallen) {
    drawPart(v, f.part, x + f.drop * 22, f.top + f.drop * v.h * .3, f.h, 1 - f.drop * .85, false);
  }
  void ghostY;
  if (met > 12) {
    const r = v.s * .42;
    const ec = { x: v.cx, y: v.h * 1.25 };
    for (let k = 0; k < 2; k++) {
      g.save();
      g.strokeStyle = rgba(SKY, .4);
      g.lineWidth = 1;
      g.beginPath();
      g.arc(ec.x, ec.y, r + k * 0, Math.PI * 1.25, Math.PI * 1.75);
      g.stroke();
      g.restore();
    }
    const ang = -Math.PI / 2 + time * .4;
    const p = polar({ x: v.cx, y: v.h * .9 }, v.s * .36, ang);
    if (value < .9) glow(v, p.x, p.y, 10, SKY, .6);
  }
  text(v, clock(met, v.en), 12, v.h - v.font * 2.9, { size: v.font * 1.05, color: GOLD, weight: 700 });
  text(v, saturnPhase(met, v.en), 12, v.h - v.font * 1.2, { size: v.font * .95, color: WHITE });
  const legend = stageParts.map((p) => v.en ? p.en : p.zh);
  legend.forEach((label, i) => {
    text(v, label, v.w - 12, v.h * .2 + i * v.font * 1.6, { align: 'right', size: v.font * .85, color: stageParts[i].color, alpha: .9 });
  });
}

function drawPart(v, part, cx, top, h, alpha, lit) {
  const g = v.g;
  const w = v.s * (part.key === 'ic' ? .15 : part.key === 'ii' ? .12 : part.key === 'ivb' ? .1 : .08);
  g.save();
  g.globalAlpha = alpha;
  const grad = g.createLinearGradient(cx - w, 0, cx + w, 0);
  grad.addColorStop(0, rgba(part.color, .65));
  grad.addColorStop(.5, rgba('#ffffff', .95));
  grad.addColorStop(1, rgba(part.color, .65));
  g.fillStyle = grad;
  roundPath(g, cx - w / 2, top, w, Math.max(h, 2), 2);
  g.fill();
  g.strokeStyle = rgba(NASA_RED, .55);
  g.lineWidth = 1;
  g.stroke();
  if (lit) glow(v, cx, top, w * 2, GOLD, .35);
  g.restore();
}

function drawMoonMap(v, value, time) {
  const g = v.g;
  const earth = { x: v.w * .2, y: v.h * .5 };
  const moon = { x: v.w * .8, y: v.h * .36 };
  const rE = v.s * .12;
  const rM = v.s * .07;
  const met = value * 195.3;
  const ctrlOut = { x: v.w * .5, y: v.h * .02 };
  const ctrlBack = { x: v.w * .5, y: v.h * .98 };
  const bez = (p0, c, p1, t) => ({
    x: (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x,
    y: (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y,
  });
  const lunarR = v.s * .15;
  const moonRing = { x: moon.x, y: moon.y };
  const orbitAng = (t0, t1) => ((met - t0) / (t1 - t0)) * TAU * 1.2;
  let pos;
  if (met < 2.74) pos = polar(earth, rE * 1.5, met * 3);
  else if (met < 75.83) pos = bez({ x: earth.x + rE, y: earth.y }, ctrlOut, { x: moon.x - lunarR, y: moon.y }, (met - 2.74) / (75.83 - 2.74));
  else if (met < 102.76) pos = polar(moonRing, lunarR, orbitAng(75.83, 102.76) - Math.PI / 2);
  else if (met < 124.37) pos = { x: moon.x, y: moon.y + rM * .5 };
  else if (met < 135.4) pos = polar(moonRing, lunarR, orbitAng(124.37, 135.4) - Math.PI / 2);
  else pos = bez({ x: moon.x - lunarR, y: moon.y }, ctrlBack, { x: earth.x + rE, y: earth.y }, (met - 135.4) / (195.3 - 135.4));
  g.save();
  g.strokeStyle = rgba(SKY, .32);
  g.lineWidth = 1.2;
  g.setLineDash([4, 6]);
  g.beginPath();
  g.moveTo(earth.x + rE, earth.y);
  g.quadraticCurveTo(ctrlOut.x, ctrlOut.y, moon.x - lunarR, moon.y);
  g.stroke();
  g.beginPath();
  g.moveTo(moon.x - lunarR, moon.y);
  g.quadraticCurveTo(ctrlBack.x, ctrlBack.y, earth.x + rE, earth.y);
  g.stroke();
  g.restore();
  orbitRingStrokes(v, moon, lunarR);
  planet(v, earth.x, earth.y, rE, 'earth');
  const spin = time * 1.6;
  glow(v, earth.x + Math.cos(spin) * rE * .7, earth.y + Math.sin(spin) * rE * .7, rE * .25, '#ffffff', .8);
  planet(v, moon.x, moon.y, rM, 'moon');
  const trailPts = [];
  for (let k = 0; k <= 20; k++) trailPts.push(pos);
  glow(v, pos.x, pos.y, 12, NASA_RED, .9);
  g.fillStyle = WHITE;
  g.beginPath();
  g.arc(pos.x, pos.y, 3.2, 0, TAU);
  g.fill();
  const events = [[2.74, 'TLI'], [75.83, 'LOI'], [102.76, 'LAND'], [124.37, 'ASC'], [135.4, 'TEI'], [195.3, 'SPL']];
  const labels = {
    TLI: ['奔月入射', 'Translunar injection'],
    LOI: ['进入环月轨道', 'Lunar orbit'],
    LAND: ['登月舱降落', 'Landing'],
    ASC: ['上升', 'Ascent'],
    TEI: ['返回入射', 'Trans-Earth'],
    SPL: ['溅落', 'Splashdown'],
  };
  const anchor = { TLI: [(earth.x + moon.x) / 2 - v.w * .08, v.h * .12], LOI: [moon.x, moon.y - lunarR - v.font], LAND: [moon.x - v.w * .1, moon.y + v.font * 1.4], ASC: [moon.x + v.w * .04, moon.y - v.font * 1.6], TEI: [(earth.x + moon.x) / 2 + v.w * .07, v.h * .84], SPL: [earth.x + rE + 6, earth.y + rE + v.font] };
  for (const [t, key] of events) {
    if (met >= t) {
      const [ax, ay] = anchor[key];
      text(v, v.en ? labels[key][1] : labels[key][0], ax, ay, { size: v.font * .9, color: key === 'LAND' ? GOLD : WHITE, align: key === 'SPL' ? 'left' : 'center' });
    }
  }
  const day = Math.floor(met / 24) + 1;
  text(v, v.en ? `Day ${Math.min(day, 9)}` : `第 ${Math.min(day, 9)} 天`, 12, 16, { size: v.font * 1.1, color: GOLD, weight: 700 });
  text(v, clock(met * 60, v.en), 12, 16 + v.font * 1.7, { size: v.font * .9, color: WHITE });
  text(v, v.en ? 'Schematic, not to scale' : '示意图，未按比例', v.w - 12, v.h - 14, { align: 'right', size: v.font * .85, color: DIM });
}

function orbitRingStrokes(v, c, r) {
  const g = v.g;
  g.save();
  g.strokeStyle = rgba(SKY, .3);
  g.lineWidth = 1;
  g.beginPath();
  g.arc(c.x, c.y, r, 0, TAU);
  g.stroke();
  g.restore();
}

function drawDescent(v, value, time) {
  const g = v.g;
  const groundY = v.h * .84;
  const p = value;
  const landX = v.w * .5;
  const startX = v.w * .82;
  const x = startX + (landX - startX) * Math.min(1, p * 1.15);
  const alt = Math.max(0, (1 - p) ** 1.6) * v.h * .66 + (p >= 1 ? 0 : 5);
  const landedY = groundY - 14;
  const y = p >= 1 ? landedY : groundY - 14 - alt;
  g.save();
  g.fillStyle = '#0a0d14';
  g.fillRect(0, groundY, v.w, v.h - groundY);
  g.restore();
  g.save();
  g.strokeStyle = rgba('#d4dae4', .7);
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(0, groundY);
  for (let i = 0; i <= 40; i++) {
    const sx = v.w * i / 40;
    const hy = groundY + Math.sin(i * .7) * 2 + Math.sin(i * 2.3) * 1.2;
    g.lineTo(sx, hy);
  }
  g.stroke();
  g.restore();
  for (const [cx, rx, ry] of [[v.w * .14, 46, 9], [v.w * .3, 28, 6], [v.w * .66, 64, 11], [v.w * .9, 36, 7]]) {
    g.save();
    g.strokeStyle = rgba('#9aa4b2', .6);
    g.lineWidth = 1.2;
    g.beginPath();
    g.ellipse(cx, groundY + 2, rx, ry, 0, Math.PI, TAU);
    g.stroke();
    g.restore();
  }
  for (let i = 0; i < 18; i++) {
    const bx = v.w * (.4 + (i * .37) % .22);
    const by = groundY - 2 - (i * 3.1) % 5;
    g.save();
    g.fillStyle = rgba('#b8c0cc', .8);
    g.beginPath();
    g.ellipse(bx, by, 2 + (i % 3), 1.5 + (i % 2), 0, 0, TAU);
    g.fill();
    g.restore();
  }
  if (alt > 4 && p < 1) {
    const flame = 8 + 6 * Math.sin(time * 30);
    g.save();
    g.fillStyle = rgba('#ffb866', .85);
    g.beginPath();
    g.moveTo(x - 4, y + 10);
    g.lineTo(x, y + 12 + flame);
    g.lineTo(x + 4, y + 10);
    g.closePath();
    g.fill();
    g.restore();
  }
  g.save();
  g.fillStyle = '#e6eaf1';
  g.strokeStyle = rgba('#ffffff', .6);
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(x, y - 10);
  g.lineTo(x + 8, y);
  g.lineTo(x + 6, y + 9);
  g.lineTo(x - 6, y + 9);
  g.lineTo(x - 8, y);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
  if (p > .75 && p < 1) {
    const dustR = Math.min(1, (p - .75) * 4) * 30;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI;
      const dr = dustR * (.6 + ((i * 37) % 10) / 20);
      glow(v, x + Math.cos(a) * dr, groundY - 4 - Math.sin(a) * dr * .4, 7, '#d7cdb9', .25);
    }
  }
  const alarms = [[.42, '1201'], [.46, '1202']];
  for (const [t, code] of alarms) {
    if (p >= t) pill(v, code, v.w * .3, v.h * .12 + (code === '1201' ? 0 : v.font * 2.2), NASA_RED, p > t && p < t + .08 ? 1 : 0);
  }
  const phase = p < .3 ? [v.en ? 'Braking' : '制动', 0] : p < .7 ? [v.en ? 'Approach' : '接近', 1] : p < 1 ? [v.en ? 'Pitch over · manual control' : '手动接管，飞越巨石区', 2] : [v.en ? 'Touchdown' : '触地', 3];
  text(v, phase[0], 12, 16, { size: v.font * 1.05, color: GOLD, weight: 700 });
  text(v, v.en ? 'Schematic, not to scale' : '示意图，未按比例', v.w - 12, v.h - 14, { align: 'right', size: v.font * .85, color: DIM });
  if (p >= 1) text(v, v.en ? 'Tranquility Base' : '静海基地', x, groundY + v.font * 1.8, { align: 'center', size: v.font * .95, color: WHITE });
  if (p > .6 && p < 1) text(v, v.en ? 'Boulder field' : '巨石区', v.w * .66, groundY - 20, { align: 'center', size: v.font * .8, color: DIM, alpha: .9 });
}

function drawAstronaut(v, cx, groundY, scale, alpha) {
  const g = v.g;
  const h = 1.8 * scale;
  g.save();
  g.globalAlpha = alpha;
  g.fillStyle = '#eef4ff';
  g.strokeStyle = rgba('#ffffff', .5);
  g.lineWidth = 1;
  g.beginPath();
  g.arc(cx, groundY - h + .09 * scale, .09 * scale, 0, TAU);
  g.fill();
  g.beginPath();
  g.roundRect?.(cx - .14 * scale, groundY - h + .2 * scale, .28 * scale, .6 * scale, .06 * scale);
  g.fill();
  g.beginPath();
  g.moveTo(cx - .13 * scale, groundY - h + .72 * scale);
  g.lineTo(cx - .1 * scale, groundY);
  g.lineTo(cx - .02 * scale, groundY);
  g.lineTo(cx, groundY - h + .8 * scale);
  g.lineTo(cx + .02 * scale, groundY);
  g.lineTo(cx + .1 * scale, groundY);
  g.lineTo(cx + .13 * scale, groundY - h + .72 * scale);
  g.closePath();
  g.fill();
  g.restore();
}

function drawJump(v, value, time) {
  const g = v.g;
  const speed = value;
  const groundY = v.h * .84;
  const pxPerM = v.h * .085;
  const worlds = [
    { label: v.en ? 'Earth · g = 9.8 m/s²' : '地球 · g = 9.8 m/s²', g: 9.8, x: v.w * .28, color: '#83bcff', name: v.en ? 'Earth' : '地球' },
    { label: v.en ? 'Moon · g ≈ 1.6 m/s²' : '月球 · g ≈ 1.6 m/s²', g: 1.62, x: v.w * .72, color: '#cdd3dc', name: v.en ? 'Moon' : '月球' },
  ];
  for (const w of worlds) {
    const height = speed * speed / (2 * w.g);
    const air = 2 * speed / w.g;
    const p = (time * .9 * (9.8 / w.g) ** .5 * 0.6 + .25) % 1;
    const y = groundY - 0.9 * pxPerM * 0 - 4 * height * pxPerM * p * (1 - p) - 0;
    g.save();
    g.strokeStyle = rgba(w.color, .3);
    g.lineWidth = 1;
    g.setLineDash([3, 5]);
    g.beginPath();
    g.moveTo(w.x - 60, groundY);
    g.lineTo(w.x + 60, groundY);
    g.stroke();
    g.restore();
    const hh = 4 * height * pxPerM * p * (1 - p);
    glow(v, w.x, groundY, 40, w.color, .08);
    drawAstronaut(v, w.x, groundY - hh, pxPerM, 1);
    text(v, w.label, w.x, groundY + v.font * 1.8, { align: 'center', size: v.font * .95, color: w.color });
    text(v, `${v.en ? 'Height' : '高度'} ${height.toFixed(2)} m · ${v.en ? 'air time' : '空中'} ${air.toFixed(2)} s`, w.x, v.font * 2.6 + (w.g < 5 ? v.font * 1.6 : 0), { align: 'center', size: v.font * .9, color: WHITE, alpha: .9 });
  }
  g.save();
  g.fillStyle = rgba('#9fb0c8', .35);
  g.fillRect(0, groundY, v.w, 2);
  g.restore();
  text(v, v.en ? `Take-off speed ${speed.toFixed(1)} m/s` : `起跳速度 ${speed.toFixed(1)} 米每秒`, 12, 16, { size: v.font * .95, color: GOLD, weight: 700 });
}

function limbY(v, x) {
  const R = v.h * 1.6;
  const cy = v.h * .82 + R;
  const dx = x - v.cx;
  return cy - Math.sqrt(Math.max(0, R * R - dx * dx));
}

function reentryPoint(v, kind, s) {
  const x0 = v.w * .03;
  const y0 = v.h * .16;
  if (kind === 'steep') {
    const x1 = v.w * .3;
    return { x: x0 + (x1 - x0) * Math.min(1, s * 1.1), y: y0 + (limbY(v, x1) - 4 - y0) * Math.pow(s, .55) };
  }
  if (kind === 'correct') {
    const x1 = v.w * .7;
    return { x: x0 + (x1 - x0) * s, y: y0 + (limbY(v, x1) - 6 - y0) * Math.pow(s, 1.7) };
  }
  const x1 = v.w * .97;
  return { x: x0 + (x1 - x0) * s, y: y0 + .56 * v.h * Math.sin(Math.PI * s) };
}

function capsule(v, x, y, dx, dy, color) {
  const g = v.g;
  g.save();
  g.translate(x, y);
  g.rotate(Math.atan2(dy, dx));
  g.fillStyle = WHITE;
  g.beginPath();
  g.moveTo(6, 0);
  g.lineTo(-4, -4.5);
  g.lineTo(-4, 4.5);
  g.closePath();
  g.fill();
  g.restore();
  glow(v, x, y, 12, color, .8);
}

function drawReentry(v, value, time) {
  const g = v.g;
  const R = v.h * 1.6;
  const cy = v.h * .82 + R;
  const atm = g.createRadialGradient(v.cx, cy, R, v.cx, cy, R + v.h * .14);
  atm.addColorStop(0, 'rgba(120, 190, 255, .55)');
  atm.addColorStop(1, 'rgba(120, 190, 255, 0)');
  g.fillStyle = atm;
  g.beginPath();
  g.arc(v.cx, cy, R + v.h * .14, 0, TAU);
  g.fill();
  const ground = g.createRadialGradient(v.cx, cy - R * .2, R * .3, v.cx, cy, R);
  ground.addColorStop(0, '#2f7fd1');
  ground.addColorStop(.7, '#14406e');
  ground.addColorStop(1, '#071a33');
  g.fillStyle = ground;
  g.beginPath();
  g.arc(v.cx, cy, R, 0, TAU);
  g.fill();
  g.strokeStyle = rgba('#bfe6ff', .7);
  g.lineWidth = 1.2;
  g.beginPath();
  g.arc(v.cx, cy, R + 1, 0, TAU);
  g.stroke();
  const s = Math.max(0, Math.min(1, value));
  const paths = [
    { kind: 'steep', color: '#ff5f6d', zh: '过陡：过热、过载', en: 'Too steep: heat and g-load' },
    { kind: 'correct', color: '#7ee2c5', zh: '正确：安全进入', en: 'Right corridor: safe entry' },
    { kind: 'shallow', color: '#f2c265', zh: '过浅：弹出大气层', en: 'Too shallow: skips out' },
  ];
  paths.forEach((p, i) => {
    const pts = [];
    for (let k = 0; k <= 60; k++) pts.push(reentryPoint(v, p.kind, s * k / 60));
    trail(v, pts, p.color, 2.4);
    const head = pts[pts.length - 1];
    const prev = pts[Math.max(0, pts.length - 3)];
    capsule(v, head.x, head.y, head.x - prev.x, head.y - prev.y, p.color);
    if (p.kind === 'steep' && s > .45) glow(v, head.x, head.y, 14 + 30 * (s - .45), '#ff8a4c', .55);
    text(v, v.en ? p.en : p.zh, v.w - 12, v.h * .1 + i * v.font * 1.8, { align: 'right', size: v.font * .95, color: p.color });
  });
  const correct = reentryPoint(v, 'correct', s);
  if (s > .92) {
    const f = (s - .92) / .08;
    const cx = correct.x;
    const top = correct.y - 14 - f * 14;
    g.save();
    g.fillStyle = rgba('#f5f5f5', .85);
    g.beginPath();
    g.arc(cx, top, 9 * f + 2, Math.PI, 0);
    g.closePath();
    g.fill();
    g.strokeStyle = rgba('#ffffff', .5);
    g.beginPath();
    g.moveTo(cx - 9 * f, top);
    g.lineTo(cx, correct.y - 4);
    g.moveTo(cx + 9 * f, top);
    g.lineTo(cx, correct.y - 4);
    g.stroke();
    g.restore();
  }
  if (s > .99) {
    const splash = reentryPoint(v, 'correct', 1);
    for (let k = 0; k < 2; k++) {
      const phase = (time * 1.4 + k * .5) % 1;
      g.save();
      g.globalAlpha = 1 - phase;
      g.strokeStyle = '#7ee2c5';
      g.lineWidth = 1.4;
      g.beginPath();
      g.ellipse(splash.x, splash.y + 3, 6 + 26 * phase, 3 + 8 * phase, 0, 0, TAU);
      g.stroke();
      g.restore();
    }
  }
  text(v, v.en ? 'Entry speed ≈ 11 km/s' : '再入速度 约 11 km/s', 12, 16, { size: v.font * 1.05, color: GOLD, weight: 700 });
  text(v, v.en ? 'Schematic, not to scale' : '示意图，未按比例', v.w - 12, v.h - 14, { align: 'right', size: v.font * .85, color: DIM });
  if (s > .99) text(v, v.en ? 'Splashdown in the Pacific' : '溅落太平洋', v.w * .7, v.h * .9, { align: 'center', size: v.font * .95, color: WHITE });
}

export function apolloScene(scene, v, value, time) {
  if (scene === 'reentry') return drawReentry(v, value, time);
  if (scene === 'saturn') return drawSaturn(v, value, time);
  if (scene === 'moonmap') return drawMoonMap(v, value, time);
  if (scene === 'descent') return drawDescent(v, value, time);
  if (scene === 'jump') return drawJump(v, value, time);
}

export function drawApollo(ctx, scene, time, value, options = {}) {
  const w = options.w || apolloSize.width;
  const h = options.h || apolloSize.height;
  const v = view(ctx, { w, h, dpr: options.dpr, isEn: options.isEn });
  ctx.save();
  background(v);
  ctx.lineWidth = 1.3;
  apolloScene(scene, v, value, time);
  ctx.restore();
}
