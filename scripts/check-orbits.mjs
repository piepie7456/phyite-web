import assert from 'node:assert/strict';
import { TAU, equantPoint, marsRadius, positions, span, station } from '../client/src/utils/mars-motion.js';

function close(actual, expected, tolerance = 1e-9) {
  assert.ok(Math.abs(actual - expected) < tolerance, actual + ' != ' + expected);
}

// 从等距点发出的匀速射线必须落在同一个圆上。
for (const offset of [0, 0.2, 0.32, 0.5]) {
  for (let i = 0; i <= 360; i++) {
    const a = (i * TAU) / 360;
    const p = equantPoint(a, offset);
    close(Math.hypot(p.x, p.y), 1);
    close(Math.cos(a) * p.y - Math.sin(a) * (p.x - offset), 0);
    assert.ok((p.x - offset) * Math.cos(a) + p.y * Math.sin(a) > 0);
  }
}

// 检查合成向量、黄经角速度和两次留。独立使用差分验证解析导数。
for (let d = -span; d <= span; d++) {
  const { earth, mars, relative, lon, speed } = positions(d);
  close(Math.hypot(earth.x, earth.y), 1);
  close(Math.hypot(mars.x, mars.y, mars.z), marsRadius);
  close(relative.x + earth.x, mars.x);
  close(relative.y + earth.y, mars.y);
  close(lon, -positions(-d).lon);
  close(speed, (positions(d + 0.001).lon - positions(d - 0.001).lon) / 0.002, 1e-7);
  assert.equal(speed < 0, Math.abs(d) < station);
}
close(positions(-station).speed, 0);
close(positions(station).speed, 0);
close(positions(0).relative.x, marsRadius - 1);
close(positions(0).lon, 0);
close(positions(0).lat, 0);
assert.ok(station > 36 && station < 37);
console.log('轨道校验通过，模型中两次留距冲日约 ' + station.toFixed(2) + ' 天。');
