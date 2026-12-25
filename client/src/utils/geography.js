// 理想山体。平面坐标每单位代表 10 米，东西两侧的水平尺度不同。
export const summitX = 230;
const west = 150;
const east = 220;
const north = 120;

export function elevation(x, offset) {
  const dx = (x - summitX) / (x < summitX ? west : east);
  return 800 * Math.max(0, 1 - dx ** 2 - (offset / north) ** 2) ** 2;
}

// 同一高程函数的反解，用两段半椭圆拼接出等高线。
export function contour(height) {
  const radius = Math.sqrt(1 - Math.sqrt(height / 800));
  const y = north * radius;
  return 'M' + summitX + ' ' + (140 - y)
    + 'a' + (east * radius) + ' ' + y + ' 0 0 1 0 ' + (2 * y)
    + 'a' + (west * radius) + ' ' + y + ' 0 0 1 0 ' + (-2 * y) + 'Z';
}

const rad = Math.PI / 180;

// 地方太阳时。以太阳中心越过水平地平线为日出日落，忽略折射和地形遮挡。
export function solarDay(latitude, declination) {
  const phi = latitude * rad;
  const delta = declination * rad;
  const limit = -Math.tan(phi) * Math.tan(delta);
  const hours = 24 * Math.acos(Math.min(1, Math.max(-1, limit))) / Math.PI;
  function altitude(time) {
    const angle = (time - 12) * 15 * rad;
    const sine = Math.sin(phi) * Math.sin(delta) + Math.cos(phi) * Math.cos(delta) * Math.cos(angle);
    return Math.asin(Math.min(1, Math.max(-1, sine))) / rad;
  }
  return { hours, altitude };
}
