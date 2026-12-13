// 长度用 AU，时间用地球日。令冲日落在升交点，便于把轨道图与星图对齐。
export const TAU = Math.PI * 2;
export const marsRadius = 1.524;
export const span = 110;
const earthRate = TAU / 365.256;
const marsRate = TAU / 686.98;
const tilt = (1.85 * Math.PI) / 180;
const cosTilt = Math.cos(tilt);

export function positions(day) {
  const a = day * earthRate;
  const b = day * marsRate;
  const earth = { x: Math.cos(a), y: Math.sin(a) };
  const mars = {
    x: marsRadius * Math.cos(b),
    y: marsRadius * Math.sin(b) * cosTilt,
    z: marsRadius * Math.sin(b) * Math.sin(tilt),
  };
  // 平移原点到地球。地心图中均轮矢量为 mars，本轮矢量为 -earth。
  const x = mars.x - earth.x;
  const y = mars.y - earth.y;
  const dx = -marsRadius * marsRate * Math.sin(b) + earthRate * earth.y;
  const dy = mars.x * marsRate * cosTilt - earthRate * earth.x;
  const degrees = 360 / TAU;
  return {
    earth,
    mars,
    relative: { x, y },
    lon: Math.atan2(y, x) * degrees,
    lat: Math.atan2(mars.z, Math.hypot(x, y)) * degrees,
    speed: ((x * dy - y * dx) / (x * x + y * y)) * degrees,
  };
}

// 本例关于冲日对称。用视黄经变化率的零点确定两次留。
function findStation() {
  let lo = 0;
  let hi = span;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    if (positions(mid).speed < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
export const station = findStation();

// 均轮半径为 1，O=(0,0)，Q=(offset,0)。取由 Q 发出的射线与圆的正向交点。
export function equantPoint(angle, offset) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const distance = Math.sqrt(1 - (offset * s) ** 2) - offset * c;
  return { x: offset + distance * c, y: distance * s };
}
