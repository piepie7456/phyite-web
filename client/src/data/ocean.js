// 光照分层的深度是近似值，实际边界随水体透明度而变。
export const zones = [
  {
    id: 'sunlight', start: 0, range: '0 – 200 m',
    name: ['透光层', 'Sunlight'],
    alt: ['一头座头鲸游过阳光照亮的海面下方', 'A humpback whale glides beneath the sunlit surface'],
    description: ['阳光穿过海面，浮游植物在这里进行光合作用，为海洋食物网提供能量。', 'Sunlight powers photosynthesis in tiny drifting algae that feed much of the ocean.'],
  },
  {
    id: 'twilight', start: 200, range: '200 – 1,000 m',
    name: ['弱光层', 'Twilight'],
    alt: ['水母在微弱的蓝光中舒展触手', 'A jellyfish trails its tentacles through dim blue water'],
    description: ['只剩微弱的蓝光，光合作用难以维持。许多动物等到夜晚才游向浅海觅食。', 'Faint blue light can no longer sustain photosynthesis. Many animals rise at night to feed near the surface.'],
  },
  {
    id: 'midnight', start: 1000, range: '1,000 m +',
    name: ['无光层', 'Darkness'],
    alt: ['深海热液喷口周围的管状蠕虫', 'Tube worms cluster around deep-sea hydrothermal vents'],
    description: ['阳光无法抵达这里。海底热液喷口附近，微生物利用化学能制造有机物，养活了整片生物群落。', 'No sunlight reaches here. At seafloor vents, microbes use chemical energy to make food that sustains whole communities.'],
  },
];

export function zoneAt(depth) {
  return zones.find((_, i) => !zones[i + 1] || depth < zones[i + 1].start);
}

export const experiments = [
  {
    id: 'waves',
    question: ['两道浪峰之间隔了多久？', 'How long between crests?'],
    explanation: ['风把能量传给海面，波峰随之向远处传播。盯住红色标记，连续两次浪峰经过它的时间间隔就是周期。', 'Wind transfers energy to the surface. Watch the red marker as crests travel past. The time between two successive crests is the wave period.'],
    note: ['理想深水波，波长随周期的平方增大。图中放大了波高。', 'In deep water, wavelength grows with the square of the period. Wave height is exaggerated.'],
  },
  {
    id: 'tides',
    question: ['退潮时，水线去了哪里？', 'Where does the waterline go?'],
    explanation: ['月球和太阳的引力让海面周期性升降。沿着沙滩看，退潮时水线向海里移动，涨潮时又爬回岸上。', 'The pull of the Moon and Sun makes sea level rise and fall. Watch the waterline move seaward as the tide falls and back up the beach as it rises.'],
    note: ['理想半日潮，相邻两次高潮相隔约 12 小时 25 分。实际潮时和潮差因地而异。', 'Ideal semidiurnal tide with about 12 h 25 min between highs. Actual times and ranges vary by location.'],
  },
  {
    id: 'currents',
    question: ['一枚浮标能漂出多远？', 'How far can a buoy drift?'],
    explanation: ['风能推动表层海水，温度和盐度造成的密度差也能驱动洋流。改变流速，看看同一枚浮标在六小时后会漂到哪里。', 'Wind drives surface water, and density differences due to temperature and salinity can also drive currents. Change the speed to see where a buoy ends up after six hours.'],
    note: ['假设海水匀速向东流动，浮标完全随流漂移。距离等于流速乘以时间。', 'A steady eastward current carries the buoy with it. Distance equals speed multiplied by time.'],
  },
];

export const observations = {
  waves: {
    task: ['把周期从 4 秒调到 8 秒，波长会变成原来的几倍？', 'When the period doubles from 4 to 8 seconds, how does the wavelength change?'],
    answer: ['波长从约 25 米增加到约 100 米，变成原来的 4 倍。理想深水波的波长与周期的平方成正比。', 'It grows from about 25 m to 100 m. Doubling the period quadruples the wavelength in deep water.'],
    source: 'facts/wavesinocean.html',
  },
  tides: {
    task: ['从高潮开始计时，什么时候露出的沙滩最宽？', 'When is the largest stretch of beach exposed after high tide?'],
    answer: ['约 6 小时 12 分半后，水位在平均海面以下 2 米，沙滩露出的部分最宽。再往后，海水开始上涨。', 'After about 6 hours and 12½ minutes, the water is 2 m below mean sea level. After that the tide starts rising.'],
    source: 'education/tutorial_tides/tides05_lunarday.html',
  },
  currents: {
    task: ['如果流速为每秒 0.75 米，浮标能在六小时内漂出 15 千米吗？', 'At 0.75 m/s, can the buoy travel 15 km in six hours?'],
    answer: ['能。六小时有 21,600 秒，乘以每秒 0.75 米，得到 16,200 米，也就是 16.2 千米。', 'Yes. Multiply 21,600 seconds by 0.75 metres per second to get 16,200 metres, or 16.2 km.'],
    source: 'facts/current.html',
  },
  zones: {
    task: ['在水下 500 米，微弱的阳光还足以支持光合作用吗？', 'Is there enough light for photosynthesis at a depth of 500 m?'],
    answer: ['通常不够。这里属于弱光层，仍有少量阳光，但已经难以维持光合作用。水的透明度会影响光照带的实际边界。', 'Usually no. A little sunlight reaches the twilight zone, but it is too faint for photosynthesis. Water clarity affects the zone boundaries.'],
    source: 'facts/light_travel.html',
  },
  dive: {
    task: ['从海面下潜 100 米，舱外绝对压强为什么接近 11 个标准大气压？', 'Why is the absolute pressure at 100 metres close to 11 atmospheres?'],
    answer: ['水柱增加的压强约为 9.9 个标准大气压，还要加上海面上方空气施加的约 1 个标准大气压。', 'The water adds about 9.9 atmospheres to the one atmosphere already exerted by air at the surface.'],
    source: 'facts/pressure.html',
  },
};
