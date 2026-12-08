export const hero = {
  title: { zh: '航天成就展', en: 'Spaceflight Achievements' },
  dek: {
    zh: '从热气球升空，到火箭离开地球，再到探测器驶向星际：一个多世纪里，人类一步步把自己送得更高、更远。',
    en: 'From a hot-air balloon lifting off, to a rocket leaving the Earth, to probes heading into interstellar space: over more than a century, humanity sent itself higher and farther, one step at a time.',
  },
  stats: [
    { value: '1783', zh: '第一次载人自由飞行（热气球）', en: 'First crewed free flight (hot-air balloon)' },
    { value: '1957', zh: '第一颗人造地球卫星', en: 'First artificial Earth satellite' },
    { value: '1961', zh: '第一位进入太空的人', en: 'First human in space' },
    { value: '1969', zh: '第一次载人登月', en: 'First crewed Moon landing' },
    { value: '2000', zh: '国际空间站开始持续有人居住', en: 'Continuous human presence on the ISS begins' },
  ],
};

export const chapters = [
  {
    id: 'air',
    numeral: { zh: '一', en: 'I' },
    title: { zh: '离开地面', en: 'Leaving the Ground' },
    kicker: { zh: '航空：从热气球到喷气机', en: 'Flight: from balloons to jets' },
    paragraphs: [
      {
        zh: '1783 年 11 月 21 日，一只蒙戈尔菲耶兄弟制造的热气球从巴黎的慕埃特城堡升起，载着两名飞行员，在空中飞行约 25 分钟，飞越塞纳河，行程约 7.3 公里。这是人类第一次乘坐在空中自由飞行的载具。地面，第一次不再是人类唯一的舞台。',
        en: 'On November 21, 1783, a Montgolfier hot-air balloon lifted off from the Château de la Muette in Paris with two pilots aboard. It flew for about 25 minutes, crossed the Seine and covered about 7.3 kilometers: the first untethered flight by people. For the first time, the ground was no longer humanity’s only stage.',
      },
      {
        zh: '1903 年 12 月 17 日，莱特兄弟的飞行者号在北卡罗来纳州的基蒂霍克完成了第一次有动力、可操控、载人的飞行。奥维尔驾机，首飞只持续 12 秒，飞了 120 英尺（约 37 米）。那天的第四次飞行，威尔伯持续了 59 秒，飞了 852 英尺（约 260 米）。',
        en: 'On December 17, 1903, at Kitty Hawk, North Carolina, the Wright brothers’ Flyer made the first powered, controlled, piloted flight. Orville flew the first attempt: 12 seconds and 120 feet (about 37 meters). On the fourth flight of that day, Wilbur stayed up for 59 seconds and covered 852 feet (about 260 meters).',
      },
      {
        zh: '飞得久，还要飞得快。1939 年 8 月 27 日，德国的 He 178 完成了首次飞行，它是第一架以涡轮喷气发动机为动力的飞机。1947 年 10 月 14 日，查克·耶格尔驾驶火箭动力的贝尔 X-1 达到马赫 1.06，第一次超过声速。',
        en: 'Staying up longer, and then going faster. On August 27, 1939, the Heinkel He 178 made its first flight, the first aircraft powered by a turbojet engine. On October 14, 1947, Chuck Yeager flew the rocket-powered Bell X-1 to Mach 1.06, the first time a crewed aircraft exceeded the speed of sound.',
      },
      {
        zh: '喷气动力很快走进了民用航空。1952 年 5 月 2 日，彗星号开始由 BOAC 运营，成为第一种投入商业服务的喷气客机。1970 年 1 月 22 日，波音 747 投入服务，把远程航空带进了更多人的生活。1976 年 1 月 21 日，协和号开始商业飞行，其巡航速度超过声速。',
        en: 'Jet power soon moved into civil aviation. On May 2, 1952, the de Havilland Comet entered service with BOAC as the first commercial jet airliner. On January 22, 1970, the Boeing 747 entered service with Pan Am, bringing long-haul flight to far more passengers. On January 21, 1976, Concorde began commercial service, cruising faster than the speed of sound.',
      },
    ],
    milestones: [
      { year: '1783', zh: '蒙戈尔菲耶热气球：第一次载人自由飞行', en: 'Montgolfier balloon: first crewed free flight' },
      { year: '1903', zh: '莱特飞行者：首次有动力、可操控的载人飞行', en: 'Wright Flyer: first powered, controlled piloted flight' },
      { year: '1939', zh: 'He 178：第一架涡轮喷气飞机首飞', en: 'He 178: first turbojet aircraft flies' },
      { year: '1947', zh: 'Bell X-1 达到马赫 1.06', en: 'Bell X-1 reaches Mach 1.06' },
      { year: '1952', zh: '彗星号：第一种商业喷气客机投入服务', en: 'Comet: first commercial jet airliner enters service' },
      { year: '1976', zh: '协和号：超声速商业飞行开始', en: 'Concorde: supersonic commercial service begins' },
    ],
    figures: ['wrightFirstFlight', 'bellX1'],
    bigNumber: { value: '12 秒', en: '12 seconds', zh: '莱特兄弟的首次动力飞行', enCaption: 'The Wright brothers’ first powered flight' },
    bridge: {
      zh: '飞机让人离开了地面，但最多只能在大气层里待着。要离开大气层，就得比飞机快得多，快到足以绕着地球不断落下，却永远落不到地面上。',
      en: 'Airplanes lifted people off the ground, but they could never leave the atmosphere. To leave it, a craft had to move far faster: fast enough to keep falling around the Earth without ever landing.',
    },
  },
  {
    id: 'orbit',
    numeral: { zh: '二', en: 'II' },
    title: { zh: '第一次进入轨道', en: 'The First Orbits' },
    kicker: { zh: '从一颗卫星开始', en: 'It began with a satellite' },
    paragraphs: [
      {
        zh: '1957 年 10 月 4 日，苏联发射了斯普特尼克 1 号，这是第一颗人造地球卫星。它直径 58 厘米，重 83.6 公斤，比一只篮球还小一点，却让全世界抬头看见了天上的人造物。一个月后，斯普特尼克 2 号升空，载着一只名叫莱卡的狗。',
        en: 'On October 4, 1957, the Soviet Union launched Sputnik 1, the first artificial Earth satellite. It was 58 centimeters across and weighed 83.6 kilograms, about the size of a beach ball, and the whole world looked up to see a human-made object in the sky. A month later Sputnik 2 carried a dog named Laika.',
      },
      {
        zh: '1961 年 4 月 12 日，尤里·加加林乘东方 1 号绕地球飞行，用时约 108 分钟，成为第一位进入太空的人。他没有在舱内着陆，而是弹射出舱，靠降落伞回到地面。1963 年 6 月 16 日，瓦伦蒂娜·捷列什科娃乘东方 6 号升空，成为第一位进入太空的女性。',
        en: 'On April 12, 1961, Yuri Gagarin completed one orbit of the Earth in Vostok 1 in 108 minutes, becoming the first person in space. He did not land inside the capsule; he ejected and came down by parachute. On June 16, 1963, Valentina Tereshkova flew Vostok 6, becoming the first woman in space.',
      },
      {
        zh: '舱外呢？1965 年 3 月 18 日，阿列克谢·列昂诺夫走出上升 2 号的气闸舱，完成了人类第一次太空行走，时长约 12 分钟。几周后，美国宇航员爱德华·怀特也走出了双子座 4 号。',
        en: 'And outside the capsule? On March 18, 1965, Alexei Leonov left the airlock of Voskhod 2 and made the first spacewalk, lasting about 12 minutes. A few weeks later, the American astronaut Edward White floated out of Gemini 4.',
      },
    ],
    milestones: [
      { year: '1957', zh: '斯普特尼克 1 号：第一颗人造地球卫星', en: 'Sputnik 1: first artificial Earth satellite' },
      { year: '1957', zh: '斯普特尼克 2 号：载着莱卡升空', en: 'Sputnik 2: carries Laika into orbit' },
      { year: '1961', zh: '加加林绕地球一周，约 108 分钟', en: 'Gagarin completes one orbit in about 108 minutes' },
      { year: '1963', zh: '捷列什科娃：第一位进入太空的女性', en: 'Tereshkova: first woman in space' },
      { year: '1965', zh: '列昂诺夫：第一次太空行走，约 12 分钟', en: 'Leonov: first spacewalk, about 12 minutes' },
    ],
    figures: ['sputnikModel'],
    bigNumber: { value: '83.6 kg', en: '83.6 kg', zh: '斯普特尼克 1 号的质量', enCaption: 'The mass of Sputnik 1' },
    bridge: {
      zh: '入轨之后，人类第一次能在地球以外的天空里长期停留。接下来的问题是：能不能再往远一点，去月球？',
      en: 'Once in orbit, people could stay in space for the first time. The next question was whether they could go farther, to the Moon.',
    },
  },
  {
    id: 'moon',
    numeral: { zh: '三', en: 'III' },
    title: { zh: '登上月球', en: 'Reaching the Moon' },
    kicker: { zh: '从软着陆到月球背面', en: 'From soft landing to the far side' },
    paragraphs: [
      {
        zh: '1966 年 2 月 3 日，苏联的月球 9 号在月球风暴洋附近软着陆，这是第一次在另一个天体表面的软着陆。它在月面上拍下了第一批照片。',
        en: 'On February 3, 1966, the Soviet Luna 9 made the first soft landing on another celestial body, in Oceanus Procellarum, and sent back the first images from the lunar surface.',
      },
      {
        zh: '1969 年 7 月，阿波罗 11 号实现了第一次载人登月。这段历史有单独的专题，可以从这里进入。',
        en: 'In July 1969, Apollo 11 carried out the first crewed landing on the Moon. That story has its own feature, and you can open it from here.',
      },
      {
        zh: '2019 年 1 月 3 日，中国的嫦娥四号在月球背面的冯·卡门撞击坑软着陆，这是人类第一次在月球背面实现软着陆。2020 年，嫦娥五号从月球正面带回约 1731 克样品；2024 年，嫦娥六号从月球背面带回约 1935.3 克样品，这是人类首次获得的月背样品。',
        en: 'On January 3, 2019, China’s Chang’e-4 made the first soft landing on the far side of the Moon, in the Von Kármán crater. In 2020 Chang’e-5 returned about 1,731 grams of samples from the near side, and in 2024 Chang’e-6 returned 1,935.3 grams from the far side, the first far-side samples ever brought back.',
      },
    ],
    milestones: [
      { year: '1966', zh: '月球 9 号：第一次月面软着陆', en: 'Luna 9: first soft landing on the Moon' },
      { year: '1969', zh: '阿波罗 11 号：第一次载人登月', en: 'Apollo 11: first crewed Moon landing' },
      { year: '2019', zh: '嫦娥四号：第一次月球背面软着陆', en: 'Chang’e-4: first far-side soft landing' },
      { year: '2020', zh: '嫦娥五号：带回约 1731 克月面样品', en: 'Chang’e-5: returns about 1,731 g of lunar samples' },
      { year: '2024', zh: '嫦娥六号：带回 1935.3 克月背样品', en: 'Chang’e-6: returns 1,935.3 g from the far side' },
    ],
    apolloLink: true,
    figures: ['earthrise'],
    bigNumber: { value: '1935.3 g', en: '1,935.3 g', zh: '嫦娥六号带回的月背样品', enCaption: 'Chang’e-6’s far-side samples' },
    bridge: {
      zh: '月球之后，任务的重心从“去一趟”转向“留下来”。能在太空里长期工作，才需要一个固定的家。',
      en: 'After the Moon, the aim shifted from visiting to staying. Working in space for a long time needs a permanent home.',
    },
  },
  {
    id: 'station',
    numeral: { zh: '四', en: 'IV' },
    title: { zh: '住在太空', en: 'Living in Space' },
    kicker: { zh: '空间站与长期居住', en: 'Stations and long-term presence' },
    paragraphs: [
      {
        zh: '1971 年 4 月 19 日，苏联发射了礼炮 1 号，这是人类第一个空间站。1975 年 7 月，美国的阿波罗飞船与苏联的联盟号飞船在轨道上对接，两国航天器第一次在太空中相会。',
        en: 'On April 19, 1971, the Soviet Union launched Salyut 1, the first space station. In July 1975, an American Apollo spacecraft and a Soviet Soyuz docked in orbit, the first meeting of spacecraft from two nations in space.',
      },
      {
        zh: '1998 年 11 月 20 日，曙光号功能货舱块升空，它是国际空间站的第一个舱段。2000 年 11 月 2 日，第一批乘组抵达，此后空间站便没有中断过有人居住。',
        en: 'On November 20, 1998, the Zarya module launched as the first element of the International Space Station. On November 2, 2000, the first crew arrived, and the station has been continuously occupied since then.',
      },
      {
        zh: '2003 年 10 月 15 日，杨利伟乘神舟五号飞船进入太空。中国由此成为继苏联（后为俄罗斯）、美国之后，第三个能够独立把人送入太空的国家。2021 年 4 月 29 日，天和核心舱发射；2022 年，问天、梦天两个实验舱相继入列，天宫空间站完成三舱基本构型。',
        en: 'On October 15, 2003, Yang Liwei flew into space on Shenzhou 5, making China the third country, after the Soviet Union (later Russia) and the United States, to send a person into space on its own. On April 29, 2021, the Tianhe core module launched; in 2022 the Wentian and Mengtian laboratory modules joined it, completing Tiangong’s three-module configuration.',
      },
    ],
    milestones: [
      { year: '1971', zh: '礼炮 1 号：第一个空间站', en: 'Salyut 1: first space station' },
      { year: '1975', zh: '阿波罗—联盟号：两国航天器首次在轨对接', en: 'Apollo–Soyuz: first docking of spacecraft from two nations' },
      { year: '1998', zh: '曙光号：国际空间站第一个舱段', en: 'Zarya: first module of the ISS' },
      { year: '2000', zh: '国际空间站：持续有人居住开始', en: 'ISS: continuous human presence begins' },
      { year: '2003', zh: '神舟五号：中国第一次载人航天', en: 'Shenzhou 5: China’s first crewed spaceflight' },
      { year: '2022', zh: '天宫：三舱基本构型完成', en: 'Tiangong: three-module configuration completed' },
    ],
    figures: ['issOrbit'],
    bigNumber: { value: '2000', en: '2000', zh: '国际空间站持续有人居住的起点', enCaption: 'The start of continuous human presence on the ISS' },
    bridge: {
      zh: '人已经能在太空里住下来，接下来，探测器可以把目光投向更远的地方：火星、土卫六，以及星际空间。',
      en: 'With people able to live in orbit, probes could look farther: to Mars, to Titan, and into interstellar space.',
    },
  },
  {
    id: 'far',
    numeral: { zh: '五', en: 'V' },
    title: { zh: '看向远方', en: 'Looking Farther' },
    kicker: { zh: '探测器与望远镜', en: 'Probes and telescopes' },
    paragraphs: [
      {
        zh: '1977 年 9 月，旅行者 1 号发射。它在 2012 年 8 月 25 日进入星际空间，成为第一个进入星际空间的人造物；这一结论在 2013 年得到确认。它至今仍在远离太阳。',
        en: 'Voyager 1 launched in September 1977. It entered interstellar space on August 25, 2012, becoming the first human-made object to do so; NASA confirmed this in 2013. It is still moving away from the Sun.',
      },
      {
        zh: '1990 年 4 月 24 日，哈勃空间望远镜由发现号航天飞机送入轨道，此后持续提供天文图像与数据。2005 年 1 月 14 日，欧洲的惠更斯号探测器降落在土卫六上，这是外太阳系第一次实现探测器着陆。2015 年 7 月 14 日，新视野号飞越冥王星。',
        en: 'On April 24, 1990, the Hubble Space Telescope was deployed from the Space Shuttle Discovery, and it has supplied astronomers with images and data ever since. On January 14, 2005, ESA’s Huygens probe landed on Titan, the first landing in the outer Solar System. On July 14, 2015, New Horizons flew past Pluto.',
      },
      {
        zh: '2021 年 4 月 19 日，火星上的机智号直升机完成了人类第一次地外天体上的动力、可控飞行；它只飞了 39.1 秒，升高约 3 米。2021 年 12 月 25 日，韦布望远镜发射，2022 年 7 月 12 日发布首批全彩图像。2024 年 12 月 24 日，帕克太阳探测器以约 192.22 公里每秒的速度飞越太阳，是人类制造的物体所达到的最快速度。',
        en: 'On April 19, 2021, the Ingenuity helicopter on Mars made the first powered, controlled flight on another planet: 39.1 seconds in the air, about 3 meters high. The James Webb Space Telescope launched on December 25, 2021, and released its first full-color images on July 12, 2022. On December 24, 2024, the Parker Solar Probe passed the Sun at about 192.22 kilometers per second, the fastest any human-made object has moved.',
      },
    ],
    milestones: [
      { year: '1977', zh: '旅行者 1 号发射', en: 'Voyager 1 launches' },
      { year: '2005', zh: '惠更斯号：外太阳系第一次着陆（土卫六）', en: 'Huygens: first landing in the outer Solar System (Titan)' },
      { year: '2012', zh: '旅行者 1 号进入星际空间（2013 年确认）', en: 'Voyager 1 enters interstellar space (confirmed 2013)' },
      { year: '2015', zh: '新视野号：飞越冥王星', en: 'New Horizons: flies past Pluto' },
      { year: '2021', zh: '机智号：地外天体动力、可控飞行', en: 'Ingenuity: first powered, controlled flight on another planet' },
      { year: '2022', zh: '韦布望远镜：首批全彩图像', en: 'Webb: first full-color images' },
      { year: '2024', zh: '帕克太阳探测器：约 192.22 公里每秒的速度纪录', en: 'Parker Solar Probe: speed record of about 192.22 km/s' },
    ],
    figures: ['voyagerModel', 'goldenRecord', 'webbDeepField', 'hubbleDeepField'],
    bigNumber: { value: '192.22 km/s', en: '192.22 km/s', zh: '帕克太阳探测器的速度纪录', enCaption: 'The speed record set by the Parker Solar Probe' },
    bridge: {
      zh: '探测器能把人类的目光送到很远的地方，那么，把运载火箭也变成能重复使用的工具，就能让这些远行变得更便宜、更频繁。',
      en: 'Probes can carry human curiosity very far. Making rockets reusable could make such journeys cheaper and more frequent.',
    },
  },
  {
    id: 'reuse',
    numeral: { zh: '六', en: 'VI' },
    title: { zh: '让火箭回家', en: 'Bringing Rockets Home' },
    kicker: { zh: '可重复使用的航天', en: 'Reusable spaceflight' },
    paragraphs: [
      {
        zh: '1981 年 4 月 12 日，哥伦比亚号完成了航天飞机的首次飞行（STS-1）。它的轨道器能像飞机一样滑翔返回地面，理论上可以重复使用。',
        en: 'On April 12, 1981, Columbia flew the first Space Shuttle mission, STS-1. Its orbiter glided back to the ground like an aircraft and was designed to be flown again.',
      },
      {
        zh: '2011 年 7 月 21 日，亚特兰蒂斯号完成 STS-135，这是航天飞机计划的最后一次飞行。这一计划历时约 30 年，共飞行 135 次。',
        en: 'On July 21, 2011, Atlantis landed at the end of STS-135, the last Space Shuttle flight. The program had lasted about 30 years and 135 missions.',
      },
      {
        zh: '2015 年 12 月 21 日，猎鹰 9 号的一级火箭在卡纳维拉尔角的 LZ-1 着陆场垂直着陆，这是轨道级火箭首次成功陆地回收。2017 年 3 月 30 日，同一种一级火箭在 SES-10 任务中完成复飞，是世界上第一次轨道级火箭复飞。',
        en: 'On December 21, 2015, a Falcon 9 first stage landed vertically at Landing Zone 1 at Cape Canaveral, the first successful landing of an orbital-class rocket. On March 30, 2017, a Falcon 9 first stage flew a second time, on the SES-10 mission, the first reflight of an orbital-class rocket.',
      },
    ],
    milestones: [
      { year: '1981', zh: '哥伦比亚号：航天飞机首飞（STS-1）', en: 'Columbia: first Space Shuttle flight (STS-1)' },
      { year: '2015', zh: '猎鹰 9 号：一级火箭陆地回收', en: 'Falcon 9: first stage lands on land' },
      { year: '2017', zh: '猎鹰 9 号：一级火箭复飞', en: 'Falcon 9: first stage reflies' },
      { year: '2011', zh: '亚特兰蒂斯号：STS-135，航天飞机计划最后一次飞行', en: 'Atlantis: STS-135, the last Space Shuttle flight' },
    ],
    figures: ['shuttleLaunch', 'falcon9'],
    bigNumber: { value: '2017', en: '2017', zh: '第一次轨道级火箭复飞', enCaption: 'The first reflight of an orbital-class rocket' },
    bridge: {
      zh: '从热气球到火箭，每一步都建立在前一步之上。这些成就彼此相连，也是接下来一代代人要继续走下去的路。',
      en: 'From hot-air balloons to rockets, each step rested on the one before. These achievements are linked, and the road continues.',
    },
  },
];

export const china = {
  title: { zh: '中国的航天之路', en: 'China’s Path into Space' },
  paragraphs: [
    {
      zh: '1970 年 4 月 24 日，东方红一号在酒泉发射升空，重 173 公斤，这是中国第一颗人造地球卫星。它播放《东方红》乐曲，之后的数十年，中国航天从卫星走向载人飞船、月球探测、空间站和火星探测。',
      en: 'On April 24, 1970, Dong Fang Hong 1 launched from Jiuquan, weighing 173 kilograms. It was China’s first artificial Earth satellite, and it broadcast the song “The East Is Red.” In the decades since, China’s space program has moved from satellites to crewed flight, lunar exploration, a space station and Mars.',
    },
    {
      zh: '2021 年 5 月 15 日，天问一号的祝融号火星车着陆于火星。它于 5 月 22 日驶离着陆平台，中国成为继美国之后，第二个在火星表面着陆并运行巡视器的国家。',
      en: 'On May 15, 2021, the Zhurong rover of Tianwen-1 landed on Mars. It drove off the landing platform on May 22, making China the second country, after the United States, to land and operate a rover on Mars.',
    },
  ],
  milestones: [
    { year: '1970', zh: '东方红一号：中国第一颗人造地球卫星', en: 'Dong Fang Hong 1: China’s first satellite' },
    { year: '2003', zh: '神舟五号：中国第一次载人航天', en: 'Shenzhou 5: China’s first crewed spaceflight' },
    { year: '2019', zh: '嫦娥四号：第一次月球背面软着陆', en: 'Chang’e-4: first far-side soft landing' },
    { year: '2021', zh: '天和核心舱发射；祝融号着陆火星', en: 'Tianhe core module launches; Zhurong lands on Mars' },
    { year: '2024', zh: '嫦娥六号：带回 1935.3 克月背样品', en: 'Chang’e-6: returns 1,935.3 g from the far side' },
  ],
  figures: [],
};

export const closing = {
  zh: '从热气球到火箭，从一颗卫星到火星上的直升机，每一项成就都建立在前一项之上。它们不是孤立的奇迹，而是一条被许多人一代代接力走出来的路。',
  en: 'From hot-air balloons to rockets, from one satellite to a helicopter on Mars, each achievement rests on the one before. They are not isolated miracles, but a road that many people, generation after generation, carried forward together.',
};

export const sources = [
  { label: { zh: 'Guinness · 首次无系留载人热气球飞行（1783）', en: 'Guinness · First untethered crewed balloon flight (1783)' }, url: 'https://www.guinnessworldrecords.com/world-records/385167-first-free-manned-balloon-flight' },
  { label: { zh: 'Smithsonian · 热气球时代（d’Arlandes 引文）', en: 'Smithsonian · Age of the Aeronaut (d’Arlandes quotation)' }, url: 'https://library.si.edu/exhibition/fantastic-worlds/age-of-the-aeronaut' },
  { label: { zh: 'Library of Congress · 莱特首飞照片与记录（1903）', en: 'Library of Congress · The first flight (1903)' }, url: 'https://www.loc.gov/collections/wilbur-and-orville-wright-papers/articles-and-essays/collection-highlights/first-flight/' },
  { label: { zh: 'Library of Congress · 1903 年 12 月 17 日（最长飞行数据）', en: 'Library of Congress · Today in History, December 17' }, url: 'https://loc.gov/item/today-in-history/december-17' },
  { label: { zh: 'Wikipedia · 精神号与林德伯格飞行（1927）', en: 'Wikipedia · Spirit of St. Louis and Lindbergh’s flight (1927)' }, url: 'https://en.wikipedia.org/wiki/Spirit_of_St._Louis' },
  { label: { zh: 'Wikipedia · 精神号巡航速度（100–110 英里/时）', en: 'Wikipedia · Spirit of St. Louis cruise speed (100–110 mph)' }, url: 'https://en.wikipedia.org/wiki/Spirit_of_St._Louis' },
  { label: { zh: 'Datummark · 标准大气表（海平面与 11–20 公里声速）', en: 'Datummark · Standard atmosphere table (speed of sound at sea level and 11–20 km)' }, url: 'https://datummark.com/reference/fluid-mechanics/standard-atmosphere' },
  { label: { zh: 'Guinness · 首架喷气飞机首飞（He 178，1939）', en: 'Guinness · First flight by a jet-engined aircraft (He 178, 1939)' }, url: 'https://www.guinnessworldrecords.com/world-records/first-flight-by-a-jet-engined-aircraft' },
  { label: { zh: 'NASA · 第一代 X-1 与马赫 1.06（1947）', en: 'NASA · First Generation X-1 (Mach 1.06, 1947)' }, url: 'https://www.nasa.gov/aeronautics/first-generation-x-1/' },
  { label: { zh: 'RAF Museum · 彗星号进入服务（1952）', en: 'RAF Museum · Comet Enters Service (1952)' }, url: 'https://www.rafmuseum.org.uk/our-collection/supporting-research/archive-exhibitions/comet-enters-service/' },
  { label: { zh: 'Pan Am Museum · 波音 747 投入服务（1970）', en: 'Pan Am Museum · When Things Get Jumbo (1970)' }, url: 'https://thepanammuseum.org/exhibits/when-things-get-jumbo/' },
  { label: { zh: 'Wikipedia · 协和号（1976 年投入服务）', en: 'Wikipedia · Concorde (in service from 1976)' }, url: 'https://en.wikipedia.org/wiki/Concorde' },
  { label: { zh: 'NASA · 太空时代的开端：斯普特尼克（1957）', en: 'NASA · The Dawn of the Space Age (Sputnik, 1957)' }, url: 'https://www.nasa.gov/history/dawn-of-the-space-age/' },
  { label: { zh: 'NASA · 加加林与东方 1 号（1961）', en: 'NASA · April 1961: First Human Entered Space' }, url: 'https://www.nasa.gov/image-article/april-1961-first-human-entered-space/' },
  { label: { zh: 'NASA · 捷列什科娃与莎莉·赖德（1963）', en: 'NASA · Sally Ride and Valentina Tereshkova (1963)' }, url: 'https://www.nasa.gov/history/sally-ride-and-valentina-tereshkova-changing-the-course-of-human-space-exploration/' },
  { label: { zh: 'NASA · 太空行走历史（列昂诺夫，1965）', en: 'NASA · Spacewalking History (Leonov, 1965)' }, url: 'https://www.nasa.gov/history/space-station-20th-spacewalking-history/' },
  { label: { zh: 'NASA · 月球 9 号（APOD）', en: 'NASA · Luna 9: First Soft Lander (APOD)' }, url: 'https://science.nasa.gov/image-article/apod-1996-august-25-luna-9-first-soft-lander/' },
  { label: { zh: 'CNSA · 嫦娥四号月背软着陆（2019）', en: 'CNSA · Chang’e-4 far-side landing (2019)' }, url: 'https://www.cnsa.gov.cn/english/n6465652/n6465653/c6805049/content.html' },
  { label: { zh: '中国政府网（新华社）· 嫦娥六号与嫦娥五号月球样品', en: 'gov.cn (Xinhua) · Chang’e-6 and Chang’e-5 lunar samples' }, url: 'https://english.www.gov.cn/news/202412/29/content_WS67708530c6d0868f4e8ee57a.html' },
  { label: { zh: 'NASA · 礼炮 1 号（1971）', en: 'NASA · Salyut 1: first space station (1971)' }, url: 'https://www.nasa.gov/missions/station/50-years-ago-launch-of-salyut-the-worlds-first-space-station/' },
  { label: { zh: 'NASA · 阿波罗—联盟号对接（1975）', en: 'NASA · Apollo–Soyuz Test Project (1975)' }, url: 'https://www.nasa.gov/history/the-apollo-soyuz-test-project-success-achieved-for-first-rendezvous-and-docking-of-two-nations-spacecraft-in-space/' },
  { label: { zh: 'NASA · 曙光号与国际空间站开始建造（1998）', en: 'NASA · Zarya and the start of ISS construction (1998)' }, url: 'https://www.nasa.gov/history/20-years-ago-space-station-construction-begins/' },
  { label: { zh: 'NASA · 国际空间站远征队一号（2000）', en: 'NASA · Looking Back: ISS at the start of Expedition 1 (2000)' }, url: 'https://www.nasa.gov/image-article/looking-back-international-space-station-start-of-expedition-1/' },
  { label: { zh: 'Wikipedia · 神舟五号（2003）', en: 'Wikipedia · Shenzhou 5 (2003)' }, url: 'https://en.wikipedia.org/wiki/Shenzhou_5' },
  { label: { zh: 'People’s Daily · 中国首次载人飞船发射（2003）', en: 'People’s Daily · China launches its first manned spacecraft (2003)' }, url: 'https://en.people.cn/200310/15/eng20031015_126043.shtml' },
  { label: { zh: 'Planetary Society · 天宫空间站', en: 'The Planetary Society · Tiangong space station' }, url: 'https://www.planetary.org/space-missions/chinese-space-station' },
  { label: { zh: 'NASA Science · 旅行者 1 号的星际任务', en: 'NASA Science · Voyager Interstellar Mission' }, url: 'https://science.nasa.gov/mission/voyager/interstellar-mission/' },
  { label: { zh: 'NASA · 旅行者 1 号进入星际空间（2013 年确认）', en: 'NASA · Voyager 1 embarks on journey into interstellar space (2013)' }, url: 'https://www.nasa.gov/news-release/nasa-spacecraft-embarks-on-historic-journey-into-interstellar-space/' },
  { label: { zh: 'NASA · 哈勃空间望远镜 STS-31（1990）', en: 'NASA · STS-31 (Hubble deployment, 1990)' }, url: 'https://www.nasa.gov/mission/sts-31/' },
  { label: { zh: 'ESA · 惠更斯号登陆土卫六（2005）', en: 'ESA · Huygens lands on Titan (2005)' }, url: 'https://sci.esa.int/web/cassini-huygens/-/36368-huygens-lands-on-titan' },
  { label: { zh: 'NASA Science · 新视野号', en: 'NASA Science · New Horizons' }, url: 'https://science.nasa.gov/mission/new-horizons/' },
  { label: { zh: 'NASA · 机智号首次动力飞行（2021）', en: 'NASA · Ingenuity’s first powered, controlled flight (2021)' }, url: 'https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/' },
  { label: { zh: 'NASA Science · 韦布望远镜国际要点（2021 发射）', en: 'NASA Science · Webb Key Facts (launch 2021)' }, url: 'https://science.nasa.gov/mission/webb/key-facts-international/' },
  { label: { zh: 'NASA · 韦布望远镜首批图像（2022）', en: 'NASA · Webb’s first images (2022)' }, url: 'https://www.nasa.gov/news-release/nasa-reveals-webb-telescopes-first-images-of-unseen-universe/' },
  { label: { zh: 'NASA Science · DART 任务（2022）', en: 'NASA Science · DART mission (2022)' }, url: 'https://science.nasa.gov/mission/dart/' },
  { label: { zh: 'NASA Science · 帕克太阳探测器（2024）', en: 'NASA Science · Parker Solar Probe closest approach (2024)' }, url: 'https://science.nasa.gov/science-research/heliophysics/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/' },
  { label: { zh: 'Guinness · 最快航天器速度（2024）', en: 'Guinness · Fastest spacecraft speed (2024)' }, url: 'https://www.guinnessworldrecords.com/world-records/66135-fastest-spacecraft-speed' },
  { label: { zh: 'CNSA · 祝融号火星影像（2021）', en: 'CNSA · Tianwen-1 Mars images (2021)' }, url: 'https://www.cnsa.gov.cn/english/n6465652/n6465653/c6812112/content.html' },
  { label: { zh: 'NASA · 哥伦比亚号 STS-1（1981）', en: 'NASA · STS-1 (Columbia, 1981)' }, url: 'https://www.nasa.gov/mission/sts-1/' },
  { label: { zh: 'SpaceX · ORBCOMM-2（2015 年陆地回收）', en: 'SpaceX · ORBCOMM-2 (first land landing, 2015)' }, url: 'https://www.spacex.com/launches/orbcomm2' },
  { label: { zh: 'SpaceX · SES-10（2017 年复飞）', en: 'SpaceX · SES-10 (first reflight, 2017)' }, url: 'https://www.spacex.com/launches/ses10' },
  { label: { zh: 'Wikipedia · 东方红一号（1970）', en: 'Wikipedia · Dong Fang Hong 1 (1970)' }, url: 'https://en.wikipedia.org/wiki/Dong_Fang_Hong_1' },
];
