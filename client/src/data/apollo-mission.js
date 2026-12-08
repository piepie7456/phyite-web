export const hero = {
  title: { zh: '阿波罗 11 号', en: 'Apollo 11' },
  dek: {
    zh: '1969 年 7 月，三个人用八天时间完成一次奔月之旅。两人踏上月面，一人留在环月轨道上等待。这不是一个孤立的壮举，而是十年赌注的兑现。',
    en: 'In July 1969 three people made a round trip to the Moon in eight days. Two of them walked on its surface; the third waited in lunar orbit. It was the payoff of a decade-long wager.',
  },
  credit: {
    zh: '阿姆斯特朗与奥尔德林在月面，阿波罗 11 号任务 · NASA',
    en: 'Aldrin on the Moon during Apollo 11 · NASA',
  },
};

export const chapters = [
  {
    id: 'bet',
    numeral: { zh: '一', en: 'I' },
    title: { zh: '一个十年的赌注', en: 'A Decade-Long Wager' },
    kicker: { zh: '1961 — 1969', en: '1961 — 1969' },
    paragraphs: [
      {
        zh: '1961 年 5 月 25 日，肯尼迪总统在国会联席会议上提出了一个目标：美国应当致力于在这个十年结束之前，把人送上月球并安全返回地球。',
        en: 'On May 25, 1961, President John F. Kennedy told a joint session of Congress that the nation should commit itself to landing a man on the Moon and returning him safely to the Earth before the decade was out.',
      },
      {
        zh: '这是一个在当时几乎没有现成技术支撑的承诺。接下来的几年，工程师们在火箭、飞船和导航上同时推进，目标只有一个。',
        en: 'It was a promise without ready-made technology behind it. Over the next years, engineers pushed rockets, spacecraft and navigation forward at the same time, toward a single goal.',
      },
      {
        zh: '1967 年 1 月 27 日，阿波罗 1 号在发射台上的一次演练中发生火灾，格里森、怀特和查菲三位宇航员殉职。这一代人的付出与代价，从这里开始被认真地写进了计划。',
        en: 'On January 27, 1967, a fire broke out in the Apollo 1 command module during a launch-pad test and killed astronauts Gus Grissom, Ed White and Roger Chaffee. The cost of the effort, and the lives it required, became part of the program from that day on.',
      },
      {
        zh: '1968 年 12 月，阿波罗 8 号成为第一艘载人绕月飞行的飞船。舷窗外，宇航员拍下了从月球轨道看到的地球升起的画面。',
        en: 'In December 1968, Apollo 8 became the first crewed spacecraft to orbit the Moon. From lunar orbit the crew photographed the Earth rising over the lunar horizon.',
      },
      {
        zh: '1969 年 5 月，阿波罗 10 号在月球轨道上完成了登月舱下降的全程演练，只差最后一步。',
        en: 'In May 1969, Apollo 10 rehearsed the lunar module’s descent in lunar orbit, stopping just short of the final step to the surface.',
      },
    ],
    image: { id: 'earthrise', credit: { zh: 'NASA · AS08-14-2383', en: 'NASA · AS08-14-2383' }, alt: { zh: '从阿波罗 8 号舷窗看到的地球从月球地平线上升起。', en: 'The Earth rising over the lunar horizon, photographed from Apollo 8.' } },
    pull: {
      zh: '我相信，这个国家应当承诺，在这个十年结束之前，实现把一个人送上月球并安全返回地球的目标。',
      en: 'I believe that this nation should commit itself to achieving the goal, before this decade is out, of landing a man on the Moon and returning him safely to the Earth.',
    },
    pullCredit: {
      zh: '—— 约翰·F·肯尼迪，1961 年 5 月 25 日，国会联席会议演说（中文为译文）',
      en: '— John F. Kennedy, May 25, 1961, address to a joint session of Congress',
    },
  },
  {
    id: 'rocket',
    numeral: { zh: '二', en: 'II' },
    title: { zh: '一枚火箭，三个人，两艘飞船', en: 'One Rocket, Three Men, Two Spacecraft' },
    kicker: { zh: '土星五号与三位航天员', en: 'The Saturn V and its crew' },
    paragraphs: [
      {
        zh: '阿波罗 11 号由土星五号运载火箭送入太空。土星五号全高约 111 米（363 英尺），满载燃料时质量约 280 万公斤，是人类历史上最强大的运载火箭之一。',
        en: 'Apollo 11 rode a Saturn V launch vehicle, about 111 meters (363 feet) tall and roughly 2.8 million kilograms fully fuelled, among the most powerful rockets ever flown.',
      },
      {
        zh: '火箭分为三级，每一级燃尽后都会被抛下。阿波罗 11 号于 1969 年 7 月 16 日东部夏令时上午 8 点 32 分发射。',
        en: 'The rocket had three stages, and each was discarded once its propellant was spent. Apollo 11 lifted off at 8:32 a.m. Eastern Daylight Time on July 16, 1969.',
      },
    ],
    crew: [
      {
        name: { zh: '尼尔·阿姆斯特朗', en: 'Neil Armstrong' },
        role: { zh: '指令长 · 登月舱驾驶', en: 'Commander' },
        line: { zh: '第一个踏上月面的人。', en: 'The first person to step onto the lunar surface.' },
      },
      {
        name: { zh: '迈克尔·柯林斯', en: 'Michael Collins' },
        role: { zh: '指令舱飞行员', en: 'Command Module Pilot' },
        line: { zh: '留在环月轨道的指令舱里，等待两人返回。', en: 'Stayed in the command module in lunar orbit, waiting for the others to return.' },
      },
      {
        name: { zh: '巴兹·奥尔德林', en: 'Buzz Aldrin' },
        role: { zh: '登月舱飞行员', en: 'Lunar Module Pilot' },
        line: { zh: '第二个踏上月面的人，与阿姆斯特朗一起在月面工作。', en: 'The second person on the surface, working alongside Armstrong.' },
      },
    ],
    crewImage: { id: 'crew', credit: { zh: 'NASA · S69-31740', en: 'NASA · S69-31740' }, alt: { zh: '阿波罗 11 号三位航天员的官方合影：阿姆斯特朗、柯林斯与奥尔德林。', en: 'The official Apollo 11 crew portrait: Armstrong, Collins and Aldrin.' } },
    craft: [
      {
        name: { zh: '哥伦比亚号', en: 'Columbia' },
        detail: { zh: '指令与服务舱，返回地球时唯一的家。', en: 'Command and service module, the crew’s home for the return to Earth.' },
      },
      {
        name: { zh: '鹰号', en: 'Eagle' },
        detail: { zh: '登月舱，包括下降级与上升级，载着两人飞抵月面。', en: 'Lunar module, with a descent stage and an ascent stage, carried two men to the surface.' },
      },
    ],
    paragraphs2: [
      {
        zh: '下面的动画按时间顺序展示土星五号的分级过程。拖动滑块可以前后移动，数字是任务时间（自发射起计）。',
        en: 'The animation below follows the stages in order. Drag the slider to move through mission time, counted from liftoff.',
      },
    ],
  },
  {
    id: 'moon',
    numeral: { zh: '三', en: 'III' },
    title: { zh: '奔向月球', en: 'Toward the Moon' },
    kicker: { zh: '约三天的路程', en: 'About three days of travel' },
    paragraphs: [
      {
        zh: '在地球停泊轨道上完成检查后，第三级火箭再次点火，把飞船送上奔月航线，时间约为发射后 2 小时 44 分。',
        en: 'After checkout in Earth parking orbit, the third stage fired again to send the spacecraft toward the Moon, about 2 hours and 44 minutes after launch.',
      },
      {
        zh: 'NASA 的任务概述称，阿波罗 11 号原定是最后一次飞行「自由返回」轨道的阿波罗任务：飞船不需要再点火就能绕回地球，并且在进入环月轨道之前，任何时候都可以中止。',
        en: 'NASA’s mission overview says Apollo 11 was to be the last Apollo mission to fly a “free-return” trajectory: a return to Earth with no engine firing, and a ready abort at any time before lunar orbit insertion.',
      },
      {
        zh: '飞船航行了约三天，然后在月球引力的作用下减速、转向，进入环月轨道。在轨道上，柯林斯驾驶指令舱绕月飞行，阿姆斯特朗和奥尔德林则进入登月舱，准备下降。两艘飞船分离后，柯林斯留在了轨道上。',
        en: 'The spacecraft coasted for about three days, then braked into lunar orbit under the Moon’s gravity. Collins kept the command module circling the Moon while Armstrong and Aldrin moved into the lunar module. After the two spacecraft separated, Collins remained in orbit.',
      },
    ],
    moonImage: { id: 'full-moon-from-apollo-11', credit: { zh: 'NASA · AS11-44-6667', en: 'NASA · AS11-44-6667' }, alt: { zh: '从阿波罗 11 号飞船上拍摄的满月。', en: 'A full Moon photographed from the Apollo 11 spacecraft.' } },
    schematicNote: {
      zh: '示意图，未按比例。时间为任务时间（自发射起计，单位小时）。',
      en: 'Schematic, not to scale. Times are mission elapsed time since launch, in hours.',
    },
    events: [
      { met: 2.74, zh: '奔月入射（TLI）', en: 'Translunar injection' },
      { met: 75.83, zh: '进入环月轨道', en: 'Lunar orbit insertion' },
      { met: 102.76, zh: '登月舱降落', en: 'Lunar landing' },
      { met: 124.37, zh: '登月舱从月面起飞', en: 'Ascent from the surface' },
      { met: 135.4, zh: '返回入射（TEI），约 135 小时 24 分', en: 'Trans-Earth injection, about 135 h 24 min' },
      { met: 195.3, zh: '溅落太平洋', en: 'Splashdown' },
    ],
    dateNote: {
      zh: '溅落发生在 1969 年 7 月 24 日（协调世界时）约 16 时 50 分。',
      en: 'Splashdown was on July 24, 1969, at about 16:50 UTC.',
    },
  },
  {
    id: 'descent',
    numeral: { zh: '四', en: 'IV' },
    title: { zh: '最后十二分钟', en: 'The Last Twelve Minutes' },
    kicker: { zh: '下降、接近与降落', en: 'Descent, approach and touchdown' },
    paragraphs: [
      {
        zh: '登月舱离开环月轨道，开始下降。前期是制动，用发动机把速度减下来；之后逐渐转向，朝着预定的着陆区接近。',
        en: 'The lunar module left lunar orbit and began its descent. First it braked with its engine, then pitched over and approached the planned landing area.',
      },
      {
        zh: '下降途中，计算机连续报出两次程序警报（1201 和 1202）。任务控制中心判断这是计算机负荷过高的信号，不影响安全，于是决定继续下降。',
        en: 'On the way down the computer issued two program alarms, 1201 and 1202. Mission Control judged them to be signs of an overloaded computer rather than a threat to safety, and the descent continued.',
      },
      {
        zh: '接近月面时，阿姆斯特朗发现预定区域附近布满巨石。他接过手动控制，把登月舱向前飞过这片区域，寻找一处平整的落点。',
        en: 'Close to the surface, Armstrong saw that the planned area was strewn with boulders, so he took manual control and flew the lander past them to find a smoother site.',
      },
      {
        zh: '燃料已经不多。那几分钟里，每一次操纵都是与时间的赛跑。',
        en: 'Fuel was running low, and each of his corrections was a race against the clock.',
      },
    ],
    pull: {
      zh: '休斯顿，这里是静海基地。鹰号已经着陆。',
      en: 'Houston, Tranquility Base here. The Eagle has landed.',
    },
    pullCredit: {
      zh: '—— 尼尔·阿姆斯特朗，1969 年 7 月 20 日，协调世界时约 20 时 17 分（任务时间 102 时 45 分 58 秒）（中文为译文）',
      en: '— Neil Armstrong, July 20, 1969, about 20:17 UTC (mission time 102:45:58)',
    },
    landing: {
      zh: '着陆点位于静海（Mare Tranquillitatis）。接触灯亮于任务时间 102 时 45 分 40 秒。',
      en: 'The landing site was in the Sea of Tranquility (Mare Tranquillitatis). The contact light came on at mission time 102:45:40.',
    },
    schematicNote: {
      zh: '示意图，未按比例。高度与速度不是精确数值。',
      en: 'Schematic, not to scale. Altitude and speed are not exact values.',
    },
  },
  {
    id: 'surface',
    numeral: { zh: '五', en: 'V' },
    title: { zh: '月面的两个半小时', en: 'Two and a Half Hours on the Moon' },
    kicker: { zh: '脚印、旗帜与留下的仪器', en: 'Footprints, a flag, and the instruments they left' },
    paragraphs: [
      {
        zh: '舱门打开后，阿姆斯特朗先走出登月舱，于任务时间 109 时 24 分 15 秒（协调世界时 1969 年 7 月 21 日 2 时 56 分 15 秒）踏上月面。随后奥尔德林也走出舱门，两人在月面工作、收集样品、拍照，并架设了实验设备。',
        en: 'After the hatch opened, Armstrong stepped onto the surface at mission time 109:24:15 (02:56:15 UTC on July 21, 1969). Aldrin followed, and the two men worked on the surface, collected samples, took photographs and set up experiments.',
      },
      {
        zh: '他们还在月面竖起了一面美国国旗（任务时间约 110 时 9 分）。',
        en: 'They also planted an American flag on the surface, at about mission time 110:09.',
      },
    ],
    bigNumbers: [
      { value: '约 2.5 小时', zh: '舱外活动时间（2 小时 31 分）', en: 'Time outside the lander (2 h 31 min)' },
      { value: '约 21.5 公斤', zh: '带回地球的月球样品', en: 'Lunar samples returned to Earth' },
      { value: '约 21.6 小时', zh: '登月舱在月面停留的时间', en: 'Time the lander spent on the surface' },
    ],
    plaque: {
      zh: '这里，来自地球的人类第一次踏上了月球。1969 年 7 月。我们怀着和平的愿望而来，代表全人类。',
      en: 'Here men from the planet Earth first set foot upon the Moon. July 1969 A.D. We came in peace for all mankind.',
    },
    experiments: [
      { zh: '被动地震仪，记录月震。', en: 'A passive seismometer that recorded moonquakes.' },
      { zh: '激光角反射器，至今仍被天文台用于精确测量地月距离。', en: 'A laser retroreflector, still used by observatories to measure the Earth–Moon distance precisely.' },
      { zh: '太阳风收集器，收集来自太阳的粒子。', en: 'A solar wind collector that gathered particles from the Sun.' },
    ],
    aldrin: {
      zh: '奥尔德林（任务时间 109 时 43 分 24 秒）说：「壮丽的荒凉。」（Magnificent desolation）此前他说，「景色美极了！」，阿姆斯特朗接着说，「这里的景象真壮观。」',
      en: 'At mission time 109:43:24 Aldrin said, “Magnificent desolation.” Just before, he had said “Beautiful view!” and Armstrong answered “Magnificent sight out here.”',
    },
    photo: { id: 'bootprint', credit: { zh: 'NASA · AS11-40-5877', en: 'NASA · AS11-40-5877' }, alt: { zh: '月面松软尘土上的一枚靴印，细微的尘土纹理清晰可见。', en: 'A bootprint in the lunar soil, with fine dust texture visible.' } },
    photoCaption: { zh: '阿波罗 11 号留在月面土壤中的靴印。', en: 'A bootprint left in the lunar soil by Apollo 11.' },
  },
  {
    id: 'hop',
    numeral: { zh: '六', en: 'VI' },
    title: { zh: '月球上的跳跃', en: 'A Jump on the Moon' },
    kicker: { zh: '同样的起跳，不同的世界', en: 'The same jump, a different world' },
    paragraphs: [
      {
        zh: '月球的重力大约只有地球的六分之一。同样的起跳速度，在月球上可以跳得约六倍高，在空中停留的时间约长 2.45 倍。',
        en: 'Gravity on the Moon is about one sixth of Earth’s. With the same take-off speed, a jump there rises about six times higher and stays in the air about 2.45 times longer.',
      },
      {
        zh: '这就是宇航员在月面上显得如此轻快的原因。拖动下面的滑块，看看起跳速度如何改变两个世界里的跳跃。',
        en: 'That is why the astronauts seemed to float across the surface. Drag the slider below to see how take-off speed changes a jump on each world.',
      },
    ],
    link: {
      zh: '重力与距离平方的关系，可以在「太阳系如何运作」的牛顿一章中看到。',
      en: 'The inverse-square law of gravity behind this is explained in the Newton chapter of How the Solar System Works.',
    },
  },
  {
    id: 'home',
    numeral: { zh: '七', en: 'VII' },
    title: { zh: '回家', en: 'Coming Home' },
    kicker: { zh: '返回、再入与溅落', en: 'Return, re-entry and splashdown' },
    paragraphs: [
      {
        zh: '月面工作结束后，登月舱上升，与留在轨道上的指令舱会合并对接。随后，飞船点火，驶上返回地球的航线。',
        en: 'After the surface work, the ascent stage lifted off and rendezvoused and docked with the command module in lunar orbit. The spacecraft then fired its engine for the trip home.',
      },
      {
        zh: '再入大气层时，速度约为 11 km/s（约 36,194 英尺每秒）。入射角必须落在一个很窄的走廊里：太陡，减速过猛，乘员承受的过载与热量都会过大；太浅，飞船会像石子打水漂一样弹出大气层。',
        en: 'At the entry interface the spacecraft was travelling at about 11 km/s (about 36,194 feet per second). The entry angle had to fall within a narrow corridor: too steep and deceleration and heat would be too severe; too shallow and the capsule could skip back out of the atmosphere.',
      },
      {
        zh: '1969 年 7 月 24 日，指令舱溅落在太平洋。美国海军回收舰「大黄蜂号」（USS Hornet）是主要回收舰，三位航天员被接上甲板，随即进入移动隔离设施。',
        en: 'On July 24, 1969, the command module splashed down in the Pacific. The recovery ship USS Hornet was the primary recovery vessel, and the three men were moved into a mobile quarantine facility aboard her.',
      },
      {
        zh: '隔离期共计 21 天，从离开月面时开始计算，先在大黄蜂号上的移动隔离设施中，之后转入月球样品接收实验室，以防月球物质可能带来的污染。',
        en: 'The quarantine lasted 21 days, counted from their departure from the Moon: first in the mobile quarantine facility aboard the Hornet, then at the Lunar Receiving Laboratory, as a precaution against possible contamination from lunar material.',
      },
    ],
    reentryDesc: {
      zh: '再入走廊示意图，未按比例：过陡的路径会过热、过载；过浅的路径会弹出大气层；正确的路径在大气中减速后安全溅落。',
      en: 'Re-entry corridor, schematic and not to scale: too steep means overheating and high g-load; too shallow means skipping out of the atmosphere; the right path slows in the air and splashes down safely.',
    },
  },
  {
    id: 'legacy',
    numeral: { zh: '八', en: 'VIII' },
    title: { zh: '它留下了什么', en: 'What It Left Behind' },
    kicker: { zh: '十二个人，六次登月，和一条路', en: 'Twelve people, six landings, and a road' },
    paragraphs: [
      {
        zh: '阿波罗 11 号之后，阿波罗 12、14、15、16、17 号也先后登月。共有十二人在月面行走，分六次着陆，最后一次是 1972 年 12 月的阿波罗 17 号。整个阿波罗计划共带回约 382 公斤月球样品。',
        en: 'After Apollo 11, Apollo 12, 14, 15, 16 and 17 also landed on the Moon. Twelve people walked on its surface in six landings, the last one Apollo 17 in December 1972. The Apollo program returned about 382 kilograms of lunar samples in all.',
      },
      {
        zh: '此后，无人探测器也把月球样品带回了地球。中国的嫦娥五号于 2020 年 12 月 16 日带回约 1731 克月球正面样品，这是 1976 年苏联月球 24 号之后首次带回月球样品。嫦娥六号于 2024 年 6 月 25 日带回 1935.3 克月球背面样品，这是人类首次获得的背面样品。',
        en: 'Later, robotic missions also returned lunar samples. China’s Chang’e-5 brought back 1,731 grams from the near side on December 16, 2020, the first lunar sample return since the Soviet Luna 24 in 1976. Chang’e-6 returned 1,935.3 grams from the far side on June 25, 2024, the first far-side samples ever collected.',
      },
      {
        zh: '月球上那台激光角反射器，直到今天仍然被天文台用来测量地月距离。那些脚印也还在那里，因为月球上没有风雨，能把它们抹去。',
        en: 'The laser retroreflector left on the Moon is still used today to measure the Earth–Moon distance. The footprints are still there, because there is no wind or rain on the Moon to erase them.',
      },
    ],
    closing: {
      zh: '阿波罗 11 号的八天，不是一个人的成就，而是一整个系统的成就：设计者、工程师、地面控制员与三位航天员共同努力，把十年前的一个承诺变成了现实。',
      en: 'Apollo 11’s eight days were not one person’s achievement but a whole system’s: designers, engineers, flight controllers and three astronauts together turned a promise made a decade earlier into reality.',
    },
  },
];

export const sources = [
  { label: { zh: 'NASA · 阿波罗 11 号任务', en: 'NASA · Apollo 11 mission' }, url: 'https://www.nasa.gov/mission/apollo-11/' },
  { label: { zh: 'NASA · 阿波罗 11 号任务报告（1969 年 11 月）', en: 'NASA · Apollo 11 Mission Report (November 1969)' }, url: 'https://www.nasa.gov/wp-content/uploads/static/apollo50th/pdf/A11_MissionReport.pdf' },
  { label: { zh: 'NASA SP-4029 · 阿波罗 11 号月球轨道阶段', en: 'NASA SP-4029 · Apollo 11 Lunar Orbit Phase' }, url: 'https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_11g_Lunar_Orbit_Phase.htm' },
  { label: { zh: '阿波罗 11 号飞行日志（Apollo Lunar Surface Journal，ALSJ）', en: 'Apollo Lunar Surface Journal (ALSJ), Apollo 11' }, url: 'https://www.hq.nasa.gov/alsj/a11/a11.html' },
  { label: { zh: '月球与行星研究所（LPI）· 阿波罗 11 号', en: 'Lunar and Planetary Institute · Apollo 11' }, url: 'https://www.lpi.usra.edu/' },
  { label: { zh: 'NASA · 阿波罗计划（Apollo Program）', en: 'NASA · The Apollo Program' }, url: 'https://www.nasa.gov/mission/apollo-11/' },
  { label: { zh: 'NASA 图像库 · AS08-14-2383（地球升起）', en: 'NASA Image Library · AS08-14-2383 (Earthrise)' }, url: 'https://images.nasa.gov/details/AS08-14-2383' },
  { label: { zh: 'NASA 图像库 · S69-31740（阿波罗 11 号航天员）', en: 'NASA Image Library · S69-31740 (Apollo 11 crew)' }, url: 'https://images.nasa.gov/details/S69-31740' },
  { label: { zh: 'NASA 图像库 · AS11-40-5877（奥尔德林的靴印）', en: 'NASA Image Library · AS11-40-5877 (bootprint)' }, url: 'https://images.nasa.gov/details/AS11-40-5877' },
  { label: { zh: 'NASA 图像库 · AS11-44-6667（满月）', en: 'NASA Image Library · AS11-44-6667 (full Moon)' }, url: 'https://images.nasa.gov/details/AS11-44-6667' },
  { label: { zh: 'NASA 图像库 · S69-21783（阿波罗 11 号指令舱回收）', en: 'NASA Image Library · S69-21783 (Apollo 11 recovery)' }, url: 'https://images.nasa.gov/details/S69-21783' },
  { label: { zh: '中国政府网 · 嫦娥六号与嫦娥五号样品（2024 年 12 月）', en: 'Gov.cn · Chang’e-6 and Chang’e-5 samples (December 2024)' }, url: 'https://english.www.gov.cn/news/202412/29/content_WS67708530c6d0868f4e8ee57a.html' },
  { label: { zh: 'SpaceNews · 嫦娥六号月背样品 1935 克', en: 'SpaceNews · Chang’e-6 far-side samples, 1,935 grams' }, url: 'https://spacenews.com/china-gears-up-for-deep-space-missions-after-collecting-1935-grams-of-lunar-far-side-samples/' },
];
