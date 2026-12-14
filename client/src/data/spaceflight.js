import { achievementsImages } from './achievements-images.js';

const pair = (zh, en) => ({ zh, en });

export const spaceflight = [
  {
    id: 'v2', label: pair('V-2 火箭', 'V-2 rocket'), date: '1946.10.24',
    title: pair('第一次从太空看地球', 'The first view of Earth from space'),
    intro: pair('黑暗的天空下，一道明亮的弧线横穿画面。1946 年，一台相机随 V-2 火箭升到约 105 公里高空，拍下了人类第一张从太空看地球的照片。', 'A bright arc cuts across a black sky. In 1946 a camera aboard a V-2 rocket captured the first photograph of Earth from space, about 105 km above the ground.'),
    text: pair('V-2 原是纳粹德国在二战期间研制的武器。战后，科学家用它研究高层大气。这次飞行越过了太空边界，却很快落回地面。要绕地球飞行，还得有足够大的水平速度。', 'Nazi Germany developed the V-2 as a weapon during World War II. After the war, scientists used it to study the upper atmosphere. This flight reached space but fell back to Earth. Staying in orbit takes enough sideways speed.'),
    source: 'https://www.nasa.gov/history/90-years-of-our-changing-views-of-earth/',
    image: {
      src: '/images/cosmos/spaceflight/earth-1946.webp', width: 765, height: 605,
      alt: pair('黑白照片中地球的弧形边缘和云层', 'Earth’s curved horizon and clouds in black and white'),
      caption: pair('从太空拍摄的第一张地球照片', 'First photograph of Earth from space'),
      credit: 'White Sands Missile Range / APL',
    },
  },
  {
    id: 'equation', label: pair('火箭方程', 'Rocket equation'), date: pair('飞行原理 Ⅰ', 'Flight physics I'),
    title: pair('质量比翻倍，速度增量也翻倍吗？', 'Does doubling the mass ratio double Δv?'),
    intro: pair('火箭向后喷出气体，自身就向前加速。即使在真空中，这种动量交换也能发生。齐奥尔科夫斯基火箭方程描述了火箭在理想条件下能获得的速度增量。', 'A rocket gains forward momentum by expelling gas backwards, even in a vacuum. The Tsiolkovsky rocket equation describes the change in velocity it can achieve under ideal conditions.'),
    text: pair('忽略重力和阻力，设有效排气速度 vₑ 恒定，m₀ 和 m₁ 分别是燃烧前后的总质量。质量比越大，速度增量 Δv 越大。但新增的推进剂也要跟着加速，所以收益按对数增长。', 'Here vₑ is constant effective exhaust velocity, and m₀ and m₁ are total mass before and after the burn. We ignore gravity and drag. Extra propellant must itself be accelerated, so the gain in velocity grows only logarithmically with the mass ratio.'),
    source: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/',
  },
  {
    id: 'stages', label: pair('多级火箭', 'Staging'), date: pair('飞行原理 Ⅱ', 'Flight physics II'),
    title: pair('为什么要在途中分离？', 'Why leave part of the rocket behind?'),
    intro: pair('想象一座空油箱。它已经不能提供推进剂，却仍然需要被加速。多级运载火箭把旅程分成几段，每一级完成任务后就与上面级分离。', 'Imagine an empty tank. It has no more propellant to give, yet it still needs to be accelerated. A multistage launch vehicle splits the journey into parts and sheds each lower stage when its work is done.'),
    text: pair('分离后，上面级带着卫星继续加速，不必再拖着第一级的空贮箱和发动机。各级贡献的理想速度增量可以相加，卫星最终获得绕地球飞行所需的速度。', 'The upper stage accelerates the satellite without carrying the empty tanks and engines of the first stage. The ideal velocity changes of successive stages add up, helping the satellite reach orbital speed.'),
    source: 'https://www.nasa.gov/aeronautics/aeronautics-stem/bga/flight-to-orbit/',
  },
  {
    id: 'sputnik', label: pair('首颗人造卫星', 'Sputnik 1'), date: '1957.10.04',
    title: pair('来自轨道的“哔、哔”声', 'A signal from orbit'),
    intro: pair('1957 年 10 月 4 日，苏联发射了世界上第一颗人造地球卫星“斯普特尼克 1 号”。这颗伸出四根天线的金属球，最初每隔约 96 分钟就绕地球一圈。', 'On 4 October 1957, the Soviet Union launched Sputnik 1, the first artificial satellite of Earth. The metal sphere with four antennas initially circled Earth about once every 96 minutes.'),
    text: pair('卫星经过上空时，地面的无线电爱好者能听到一连串短促的信号。它一直在引力作用下向地球下落，但它向前飞得足够快，弯曲的地表也在它下方不断退去。', 'Radio amateurs could hear a series of short beeps as it passed overhead. Gravity kept pulling Sputnik down, but it moved forward fast enough for Earth’s surface to curve away beneath it.'),
    source: 'https://www.nasa.gov/history/sputnik/sputorig.html',
    image: achievementsImages.sputnikModel,
  },
  {
    id: 'vostok', label: pair('加加林与东方 1 号', 'Gagarin · Vostok 1'), date: '1961.04.12',
    title: pair('一个人，绕地球一圈', 'One person, one orbit'),
    intro: pair('1961 年 4 月 12 日，苏联航天员尤里·加加林乘“东方 1 号”升空，成为第一个进入太空的人，也是第一个绕地球飞行的人。', 'On 12 April 1961, Soviet cosmonaut Yuri Gagarin lifted off aboard Vostok 1. He became the first person in space and the first to orbit Earth.'),
    text: pair('把人送入轨道后，还有一个问题。人能否经受失重，再穿过大气层安全返航？从升空到加加林平安着陆，答案在 108 分钟后揭晓。', 'The flight lasted 108 minutes from launch to safe landing. Gagarin had experienced weightlessness, travelled back through the atmosphere and returned safely to Earth.'),
    source: 'https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/',
    image: {
      src: '/images/cosmos/spaceflight/gagarin.webp', width: 1080, height: 974,
      alt: pair('加加林戴着头盔，身穿航天服', 'Yuri Gagarin wearing his flight helmet and spacesuit'),
      caption: pair('尤里·加加林', 'Yuri Gagarin'), credit: 'NASA',
    },
  },
  {
    id: 'apollo', label: pair('阿波罗 11 号', 'Apollo 11'), date: '1969.07.20–21 UTC',
    title: pair('人类第一次踏上月球', 'The first footsteps on the Moon'),
    intro: pair('世界时 1969 年 7 月 20 日，“鹰”号登月舱在月球静海着陆。几小时后，已是 7 月 21 日，尼尔·阿姆斯特朗走下舷梯，在月面迈出了人类的第一步。', 'On 20 July 1969 UTC, the lunar module Eagle touched down in the Sea of Tranquility. A few hours later, on 21 July UTC, Neil Armstrong descended the ladder and took humanity’s first step on the Moon.'),
    text: pair('巴兹·奥尔德林随后走上月面。两人采集岩石、布设实验仪器时，迈克尔·柯林斯独自驾驶“哥伦比亚”号指令舱绕月飞行，等待队友归来。', 'Buzz Aldrin followed. As the pair collected rocks and set up experiments, Michael Collins orbited the Moon alone in the command module Columbia, awaiting their return.'),
    source: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html',
    image: {
      src: '/images/cosmos/apollo-moonwalk.webp', width: 1920, height: 1288,
      avifSrcset: '/images/cosmos/apollo-moonwalk-480.avif 480w, /images/cosmos/apollo-moonwalk-small.avif 900w, /images/cosmos/apollo-moonwalk-1440.avif 1440w',
      srcset: '/images/cosmos/apollo-moonwalk-480.webp 480w, /images/cosmos/apollo-moonwalk-small.webp 900w, /images/cosmos/apollo-moonwalk-1440.webp 1440w',
      alt: pair('奥尔德林站在布满脚印的月面', 'Buzz Aldrin standing on the Moon among footprints'),
      caption: pair('奥尔德林在月面', 'Aldrin on the Moon'), credit: 'NASA / Neil Armstrong',
      sourceUrl: 'https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=5903&mission=AS11&roll=40',
    },
  },
  {
    id: 'voyager', label: pair('旅行者计划', 'Voyager'), date: '1977 · 2012 · 2018',
    title: pair('飞出日球层，进入星际空间', 'Beyond the heliosphere'),
    intro: pair('1977 年，旅行者 2 号和 1 号先后启程。两艘探测器都飞掠了木星和土星，2 号还造访了天王星和海王星。借助行星引力，它们踏上了飞离太阳系的旅程。', 'Both Voyagers launched in 1977 and flew past Jupiter and Saturn. Voyager 2 also visited Uranus and Neptune. Gravitational encounters with the planets sent the probes on paths out of the solar system.'),
    text: pair('1 号在 2012 年、2 号在 2018 年穿过日球层顶，进入星际空间。它们已飞出太阳风吹出的巨大“气泡”，但如果把遥远的奥尔特云也算在内，它们还没有完全飞出太阳系。', 'Voyager 1 crossed the heliopause in 2012 and Voyager 2 in 2018. Both are in interstellar space, beyond the bubble blown by the solar wind. If we include the distant Oort Cloud, both are still inside the solar system.'),
    source: 'https://science.nasa.gov/mission/voyager/frequently-asked-questions/',
    image: achievementsImages.voyagerModel,
  },
  {
    id: 'iss', label: pair('国际空间站', 'Space station'), date: '1998 · 2000',
    title: pair('在轨道上安家', 'A home in orbit'),
    intro: pair('1998 年，国际空间站的第一个舱段升空。此后，多国团队把实验舱、生活舱和太阳能帆板分批送入轨道，在太空中拼装起一座实验室。', 'The first module of the International Space Station launched in 1998. International teams assembled a laboratory in orbit, delivering research modules, living quarters and solar arrays on separate flights.'),
    text: pair('2000 年 11 月 2 日，首批常驻乘组抵达，此后站内一直有人生活。航天员和空间站一起绕地球自由下落，在这种微重力环境中，他们可以观察液滴怎样聚合，也能研究人体如何适应长期失重。', 'The first resident crew arrived on 2 November 2000. People have lived aboard ever since. The crew and station fall freely around Earth together. In this microgravity laboratory astronauts study everything from merging droplets to how the body adapts to weightlessness.'),
    source: 'https://www.nasa.gov/wp-content/uploads/2022/06/167130main_assembly.pdf#page=8',
    image: achievementsImages.issOrbit,
  },
  {
    id: 'starship', label: pair('星舰', 'Starship'), date: '2023.11.18',
    title: pair('星舰有多大？', 'How big is Starship?'),
    intro: pair('2023 年 11 月 18 日，SpaceX 的星舰系统第二次综合试飞，成为有史以来抵达太空的最大火箭。据吉尼斯世界纪录，这次试飞的火箭高 121 米，直径 9 米，加满推进剂后重约 5,000 吨。', 'On its second integrated flight, on 18 November 2023, SpaceX’s Starship became the largest rocket ever to reach space. Guinness World Records lists that vehicle at 121 metres tall, 9 metres wide and about 5,000 tonnes fully fuelled.'),
    text: pair('这个高度包括下方的“超级重型”助推器和上方的“星舰”飞船。它同样采用多级火箭的分离原理，设计目标是让两级都能返回并再次飞行。', 'That height includes the Super Heavy booster below and the Starship spacecraft above. The two stages separate in flight. The design goal is to bring both stages back and fly them again.'),
    source: 'https://www.guinnessworldrecords.com/world-records/largest-rocket',
  },
];
