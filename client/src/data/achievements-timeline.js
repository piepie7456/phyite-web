import { chapters, china } from '@/data/achievements';

const why = {
  'Montgolfier balloon: first crewed free flight': [['air'], '首次证明人可以在没有系留的情况下乘坐载具升空。', 'The first proof that people could rise and drift without being tethered to the ground.'],
  'Wright Flyer: first powered, controlled piloted flight': [['air'], '动力与操控第一次结合在一起，飞行员能主动驾驭飞机。', 'Power and control came together, so a pilot could steer an aircraft under its own engine.'],
  'He 178: first turbojet aircraft flies': [['air'], '喷气动力第一次把飞机送上天空。', 'Jet propulsion flew an aircraft for the first time.'],
  'Bell X-1 reaches Mach 1.06': [['air'], '第一次证明载人飞机可以超过声速。', 'The first crewed aircraft to fly faster than the speed of sound.'],
  'Comet: first commercial jet airliner enters service': [['air'], '喷气动力从试验走进了定期载客的航班。', 'Jet power moved from trials into scheduled passenger flights.'],
  'Concorde: supersonic commercial service begins': [['air'], '超声速飞行第一次进入了商业载客。', 'Supersonic flight entered commercial passenger service.'],
  'Sputnik 1: first artificial Earth satellite': [['space'], '第一次有人造物体进入地球轨道。', 'The first human-made object to enter orbit around the Earth.'],
  'Sputnik 2: carries Laika into orbit': [['space'], '第二颗卫星带上了一只狗，进入轨道。', 'The second satellite carried a dog into orbit.'],
  'Gagarin completes one orbit in about 108 minutes': [['space'], '第一次有人绕地球飞行一周。', 'The first person to complete an orbit of the Earth.'],
  'Tereshkova: first woman in space': [['space'], '第一位进入太空的女性。', 'The first woman to fly in space.'],
  'Leonov: first spacewalk, about 12 minutes': [['space'], '第一次有人离开航天器舱体，在太空中活动。', 'The first time a person left a spacecraft and worked in space.'],
  'Luna 9: first soft landing on the Moon': [['space'], '证明探测器能在月面软着陆并传回图像。', 'Showed that a spacecraft could land softly on the Moon and send back pictures.'],
  'Apollo 11: first crewed Moon landing': [['space'], '人第一次在月球表面留下脚印。', 'People first walked on the lunar surface.'],
  'Chang’e-4: first far-side soft landing': [['space', 'china'], '月球背面第一次有探测器软着陆，通信靠中继星完成。', 'The first soft landing on the far side, with communication through a relay satellite.'],
  'Chang’e-5: returns about 1,731 g of lunar samples': [['space', 'china'], '中国带回月球样品，是 1976 年以来第一次月球样品返回。', 'China returned lunar samples, the first lunar sample return since 1976.'],
  'Chang’e-6: returns 1,935.3 g from the far side': [['space', 'china'], '人类第一次拿到月球背面的样品，可以和正面样品对比。', 'The first samples from the far side, which can be compared with near-side material.'],
  'Salyut 1: first space station': [['space'], '第一次有空间站，让人能在轨道上长期工作。', 'The first space station, where crews could work in orbit for extended periods.'],
  'Apollo–Soyuz: first docking of spacecraft from two nations': [['space'], '两国航天器第一次在轨道上对接，为后来的国际合作开了路。', 'Spacecraft from two nations docked in orbit for the first time, paving the way for later international cooperation.'],
  'Zarya: first module of the ISS': [['space'], '国际空间站的组装从这个舱段开始。', 'Assembly of the International Space Station began with this module.'],
  'ISS: continuous human presence begins': [['space'], '从这时起，空间站没有中断过有人居住。', 'From this point, the station has been continuously occupied by people.'],
  'Shenzhou 5: China’s first crewed spaceflight': [['space', 'china'], '中国第一次把人送入太空，由中国独立完成。', 'China’s first crewed flight, carried out independently.'],
  'Tiangong: three-module configuration completed': [['space', 'china'], '中国空间站有了三个舱段的基本布局。', 'China’s space station gained its basic three-module layout.'],
  'Voyager 1 launches': [['space'], '它开始了飞向太阳系外围的长途旅程。', 'It began a long journey out toward the edge of the Solar System.'],
  'Huygens: first landing in the outer Solar System (Titan)': [['space'], '外太阳系里第一次有探测器着陆。', 'The first landing in the outer Solar System.'],
  'Voyager 1 enters interstellar space (confirmed 2013)': [['space'], '人造物体第一次抵达太阳影响之外的星际空间。', 'The first human-made object to reach interstellar space, beyond the Sun’s influence.'],
  'New Horizons: flies past Pluto': [['space'], '第一次近距离探索冥王星。', 'The first close exploration of Pluto.'],
  'Ingenuity: first powered, controlled flight on another planet': [['space'], '另一颗行星上第一次有动力、可控的飞行。', 'The first powered, controlled flight on another planet.'],
  'Webb: first full-color images': [['space'], '韦布望远镜第一次把全部仪器的能力展示给公众。', 'Webb showed the public what its instruments can do.'],
  'Parker Solar Probe: speed record of about 192.22 km/s': [['space'], '人造物体的飞行速度纪录，发生在靠近太阳的地方。', 'The fastest speed for a human-made object, reached close to the Sun.'],
  'Columbia: first Space Shuttle flight (STS-1)': [['space'], '第一次使用可以返回并再次飞行的轨道飞行器。', 'The first use of an orbiter designed to return and fly again.'],
  'Falcon 9: first stage lands on land': [['space'], '一级火箭第一次在陆地上回收。', 'The first landing of a rocket’s first stage on land.'],
  'Falcon 9: first stage reflies': [['space'], '同一枚一级火箭第二次飞行，证明回收的火箭可以再用。', 'The same first stage flew again, showing that a recovered rocket could be reused.'],
  'Atlantis: STS-135, the last Space Shuttle flight': [['space'], '航天飞机计划结束，历时约 30 年。', 'The end of the Space Shuttle program, after about 30 years.'],
  'Dong Fang Hong 1: China’s first satellite': [['china', 'space'], '中国第一颗人造地球卫星，中国航天由此起步。', 'China’s first artificial satellite, and the start of its space program.'],
  'Tianhe core module launches; Zhurong lands on Mars': [['china', 'space'], '同年，中国空间站核心舱发射，祝融号也在火星着陆。', 'In the same year, the Tianhe core module launched and the Zhurong rover landed on Mars.'],
};

const sourceChapters = chapters.map((c) => ({ category: c.id === 'air' ? 'air' : 'space', milestones: c.milestones }));
const sourceChina = { category: 'china', milestones: china.milestones };

const seen = new Set();
export const timelineItems = [...sourceChapters, sourceChina]
  .flatMap((group) => group.milestones.map((m) => ({ ...m, fallback: group.category })))
  .filter((m) => {
    if (seen.has(m.en)) return false;
    seen.add(m.en);
    return true;
  })
  .map((m) => {
    const entry = why[m.en];
    return {
      year: Number(m.year),
      zh: m.zh,
      en: m.en,
      categories: entry ? entry[0] : [m.fallback],
      why: entry ? { zh: entry[1], en: entry[2] } : null,
    };
  })
  .sort((a, b) => a.year - b.year);
