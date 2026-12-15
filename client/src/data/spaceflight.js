import { achievementsImages } from './achievements-images.js';

const pair = (zh, en) => ({ zh, en });

function plate(name, width, height, slide, zh, en) {
  return {
    src: '/images/cosmos/course/' + name + '.webp', width, height,
    alt: pair(zh, en), caption: pair(zh, en), slide,
  };
}

const furtherReading = [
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
];

export const spaceflight = [
  {
    id: 'orbit', label: pair('第一宇宙速度', 'Orbital speed'), date: pair('牛顿的思想实验', 'Newton’s thought experiment'),
    title: pair('卫星为何总在下落，却没有落地？', 'Why does a falling satellite miss Earth?'),
    intro: pair('想象在很高的山顶把一个小球水平抛出。它飞得越快，落点越远。如果小球每向前飞一段，地表恰好也弯下去同样的距离，它就会一直绕着地球下落。', 'Imagine throwing a ball horizontally from a high mountain. The faster it travels, the farther it goes. At just the right speed the ground curves away as quickly as the ball falls. The ball is in orbit.'),
    text: pair('忽略空气阻力和地球自转，把地球看作球体。圆轨道上，地球引力提供向心力。把轨道半径 r 取为地球半径，就得到约 7.9 km/s 的第一宇宙速度。试着调高轨道，看看圆轨道速度怎样变化。', 'Assume a spherical, non-rotating Earth with no air resistance. Gravity supplies the centripetal force. For an orbit at Earth’s radius, the ideal circular speed is about 7.9 km/s. Raise the altitude to see how this speed changes.'),
    source: 'https://science.nasa.gov/solar-system/orbits-and-keplers-laws/',
  },
  {
    id: 'equation', label: pair('火箭方程', 'Rocket equation'), date: pair('飞行原理 Ⅰ', 'Flight physics I'),
    title: pair('真空里没有空气，火箭靠什么加速？', 'How can a rocket accelerate in a vacuum?'),
    intro: pair('想象你穿着冰鞋站在光滑的冰面上，把球向后抛，你就会向前滑。火箭也一样。它把推进剂变成高速向后喷出的气体，气体获得向后的动量，火箭就获得向前的动量。整个过程不需要周围有空气。', 'Imagine standing on skates on smooth ice. Throw a ball backwards and you glide forwards. A rocket expels gas in much the same way. The gas gains backward momentum and the rocket gains forward momentum. No surrounding air is needed.'),
    text: pair('火箭一边加速一边变轻。以相同的相对速度喷出同样少量的气体，越轻的火箭获得的速度增量越大。把整个燃烧过程中每一小段的增量加起来，就得到齐奥尔科夫斯基火箭方程。', 'The rocket gets lighter as it accelerates. Expelling the same small amount of gas at the same relative speed gives a lighter rocket a larger change in velocity. Adding up these changes over the burn gives the Tsiolkovsky rocket equation.'),
    source: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/',
  },
  {
    id: 'stages', label: pair('多级火箭', 'Multistage rockets'), date: pair('飞行原理 Ⅱ', 'Flight physics II'),
    title: pair('为什么要在途中分离？', 'Why leave part of the rocket behind?'),
    intro: pair('第一级工作时，要带着上面级、上面级的推进剂和卫星一起加速。第一级的推进剂耗尽后，空贮箱和发动机仍有质量。如果把它们带到轨道上，第二级就得花一部分推进剂来加速这些已经用不上的设备。', 'The first stage accelerates the upper stage, its propellant and the satellite together. Once the first stage runs out of propellant, its empty tanks and engines still have mass. Carrying them to orbit would mean spending some of the second stage’s propellant on equipment that has finished its job.'),
    text: pair('如果忽略分离时微小的推力，分离前后卫星的速度几乎不变。好处在第二级点火后才显现。同样多的推进剂用来推动更轻的飞行器，能带来更大的速度增量。', 'Ignoring the small impulse at separation, the satellite’s speed hardly changes when the first stage detaches. The benefit comes during the next burn. The same amount of propellant gives a lighter spacecraft a larger change in velocity.'),
    source: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/flight-to-orbit/',
  },
  {
    id: 'sputnik', label: pair('首颗人造卫星', 'Sputnik 1'), date: '1957.10.04',
    title: pair('来自轨道的“哔、哔”声', 'A signal from orbit'),
    intro: pair('1957 年 10 月 4 日，苏联发射了世界上第一颗人造地球卫星“斯普特尼克 1 号”。这颗金属球直径 58 厘米，质量 83.6 千克，沿椭圆轨道绕地球一周约需 98 分钟。', 'On October 4, 1957, the Soviet Union launched Sputnik 1, Earth’s first artificial satellite. The sphere measured 58 cm across, weighed 83.6 kg and took about 98 minutes to complete an elliptical orbit.'),
    text: pair('卫星经过上空时，地面的无线电爱好者能听到一连串短促的信号。它一直在引力作用下向地球下落，但它向前飞得足够快，弯曲的地表也在它下方不断退去。', 'Radio amateurs could hear a series of short beeps as it passed overhead. Gravity kept pulling Sputnik down, but it moved forward fast enough for Earth’s surface to curve away beneath it.'),
    source: 'https://www.nasa.gov/history/dawn-of-the-space-age/',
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
    id: 'lunar-science', label: pair('月面科学考察', 'Lunar science'), date: '1969 – 1972',
    title: pair('登上月球以后，怎样研究它？', 'What could crews learn on the Moon?'),
    intro: pair('阿波罗计划共完成六次载人登月，十二名航天员踏上月球。他们采集岩石和月壤，布设仪器记录月震。带回来的样品让研究者能在地球上测定岩石的年龄。', 'Six Apollo landings put twelve astronauts on the Moon. They collected rocks and soil and installed instruments to record moonquakes. Scientists could date the samples back on Earth.'),
    text: pair('后几次任务还带去了月球车。航天员可以离开登月舱，前往相距较远的地点，比较不同地貌中的岩石。', 'On later missions, lunar rovers carried crews farther from the lander so they could compare rocks from different landscapes.'),
    image: plate('lunar-rover', 1060, 783, 33, '停在月面上的阿波罗月球车', 'An Apollo rover on the lunar surface'),
    source: 'https://www.nasa.gov/specials/apollo50th/missions.html',
  },
  {
    id: 'voyager', label: pair('旅行者计划', 'Voyager'), date: '1977 · 2012 · 2018',
    title: pair('飞出日球层，进入星际空间', 'Beyond the heliosphere'),
    intro: pair('1977 年，旅行者 2 号和 1 号先后启程。两艘探测器都飞掠了木星和土星，2 号还造访了天王星和海王星。借助行星引力，它们踏上了飞离太阳系的旅程。', 'Both Voyagers launched in 1977 and flew past Jupiter and Saturn. Voyager 2 also visited Uranus and Neptune. Gravitational encounters with the planets sent the probes on paths out of the solar system.'),
    text: pair('1 号在 2012 年、2 号在 2018 年穿过日球层顶，进入星际空间。它们已飞出太阳风吹出的巨大“气泡”，但如果把遥远的奥尔特云也算在内，它们还没有完全飞出太阳系。', 'Voyager 1 crossed the heliopause in 2012 and Voyager 2 in 2018. Both are in interstellar space, beyond the bubble blown by the solar wind. If we include the distant Oort Cloud, both are still inside the solar system.'),
    source: 'https://science.nasa.gov/mission/voyager/frequently-asked-questions/',
    image: achievementsImages.voyagerModel,
    aside: pair('旅行者 1 号在 1979 年飞掠木星，1980 年飞掠土星。行星引力使探测器的路径弯曲。由于行星本身也在绕太阳运动，探测器可从行星的轨道运动中获得能量，相对太阳的速度随之增大。这就是引力弹弓效应。', 'Voyager 1 passed Jupiter in 1979 and Saturn in 1980. Gravity bent its path. Because the planets also move around the Sun, the probe could gain a little of their orbital energy and speed up relative to the Sun. This is a gravity assist.'),
    more: 'https://science.nasa.gov/learn/basics-of-space-flight/primer/',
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
    id: 'shenzhou', label: pair('东方红与神舟', 'Dong Fang Hong and Shenzhou'), date: '1970 · 2003 · 2008',
    title: pair('从传回一首乐曲到送人上太空', 'From a radio melody to human spaceflight'),
    intro: pair('1970 年，东方红一号把《东方红》的乐曲从太空传回地球。中国第一颗人造地球卫星进入了轨道。', 'In 1970, China’s first satellite, Dong Fang Hong 1, transmitted the melody of The East Is Red from orbit.'),
    text: pair('2003 年，杨利伟乘神舟五号进入太空并安全返回。2008 年，神舟七号航天员翟志刚完成了中国首次太空出舱活动。', 'In 2003, Yang Liwei flew aboard Shenzhou 5 and returned safely. In 2008, Zhai Zhigang made China’s first spacewalk during Shenzhou 7.'),
    image: plate('shenzhou', 1060, 730, 36, '神舟五号飞船中的杨利伟', 'Yang Liwei aboard Shenzhou 5'),
    publisher: 'CMSA', source: 'https://www.cmse.gov.cn/',
  },
  {
    id: 'tiangong', label: pair('天宫与北斗', 'Tiangong and BeiDou'), date: '2020 · 2022',
    title: pair('从地面定位到在轨实验', 'Navigation on Earth and experiments in orbit'),
    intro: pair('2020 年，北斗三号全球卫星导航系统建成开通。接收机利用多颗卫星发来的信号，计算自己所在的位置和时间。', 'In 2020 the BeiDou-3 global navigation system entered service. Receivers use signals from multiple satellites to calculate position and time.'),
    text: pair('2022 年，天宫空间站完成基本构型建造。试着从图中认出“T”字形结构。天和核心舱位于中间，问天、梦天两个实验舱分列两侧。', 'Tiangong reached its basic configuration in 2022. Look for the T shape, with the Tianhe core flanked by the Wentian and Mengtian laboratory modules.'),
    image: plate('tiangong', 800, 800, 37, '中国空间站的三舱构型', 'The three modules of Tiangong'),
    publisher: 'CMSA', source: 'https://www.cmse.gov.cn/',
  },
  {
    id: 'deep-space', label: pair('嫦娥与天问', 'Chang’e and Tianwen'), date: '2007 – 2024',
    title: pair('月球背面的样品和火星上的车辙', 'Far-side samples and tracks on Mars'),
    intro: pair('从绕月到着陆，再到把样品带回地球，嫦娥系列一步步扩大了探测范围。2007 年嫦娥一号绕月，2019 年嫦娥四号首次在月背软着陆，2024 年嫦娥六号首次带回月背样品。', 'Chang’e 1 orbited the Moon in 2007. Chang’e 4 made the first far-side soft landing in 2019. In 2024, Chang’e 6 brought the first samples from the far side back to Earth.'),
    text: pair('天问一号在一次任务中完成了环绕火星、着陆和巡视探测。2021 年，祝融号火星车驶上火星表面，开始近距离观察地形和岩石。', 'Tianwen 1 combined a Mars orbiter, a lander and a rover in one mission. In 2021 Zhurong drove onto Mars to study its terrain and rocks up close.'),
    image: plate('zhurong', 600, 412, 38, '祝融号火星车', 'The Zhurong rover'),
    publisher: 'CNSA', source: 'https://www.cnsa.gov.cn/n6758823/n6758844/n10518102/n10518147/c10565180/content.html',
  },
  {
    id: 'starship', label: pair('星舰', 'Starship'), date: '2023.11.18',
    title: pair('星舰有多大？', 'How big is Starship?'),
    intro: pair('2023 年 11 月 18 日，SpaceX 的星舰系统第二次综合试飞，成为有史以来抵达太空的最大火箭。据吉尼斯世界纪录，这次试飞的火箭高 121 米，直径 9 米，加满推进剂后重约 5,000 吨。', 'On its second integrated flight, on 18 November 2023, SpaceX’s Starship became the largest rocket ever to reach space. Guinness World Records lists that vehicle at 121 metres tall, 9 metres wide and about 5,000 tonnes fully fuelled.'),
    text: pair('这个高度包括下方的“超级重型”助推器和上方的“星舰”飞船。它同样采用多级火箭的分离原理，设计目标是让两级都能返回并再次飞行。', 'That height includes the Super Heavy booster below and the Starship spacecraft above. The two stages separate in flight. The design goal is to bring both stages back and fly them again.'),
    source: 'https://www.guinnessworldrecords.com/world-records/largest-rocket',
    publisher: 'Guinness World Records',
  },
  {
    id: 'reuse', label: pair('回收与复飞', 'Recovery and reuse'), date: '2015 – 2024',
    title: pair('落回地面，还是由发射塔接住？', 'Land on a pad or return to the tower?'),
    intro: pair('2015 年，SpaceX 的猎鹰 9 号首次实现一级陆地回收。2016 年，一级成功降落在海上平台。2017 年，一枚已经执行过任务的一级火箭再次升空。', 'A Falcon 9 first stage landed on land in 2015 and another landed on a floating platform in 2016. In 2017, SpaceX flew a previously recovered first stage again.'),
    text: pair('2024 年 10 月 13 日，星舰第五次试飞。返回发射场的超级重型助推器首次由发射塔机械臂接住。', 'On October 13, 2024, during Starship’s fifth flight test, tower arms caught a returning Super Heavy booster for the first time.'),
    image: plate('landing', 533, 800, 40, '一级火箭垂直着陆', 'A first stage landing vertically'),
    publisher: 'SpaceX', source: 'https://www.spacex.com/launches/starship-flight-5/',
  },
  {
    id: 'recovery', label: pair('中国的两种回收方式', 'Recovery in China'), date: '2026.07 · 2026.08',
    title: pair('海上网系捕获与陆地着陆', 'A recovery net at sea and a landing on land'),
    intro: pair('7 月 10 日，长征十号乙把卫星送入预定轨道，火箭一级由“领航者”号回收船上的网系捕获。', 'On July 10, Long March 10B delivered its satellites into orbit. A net on the recovery ship Linghangzhe caught the first stage.'),
    text: pair('8 月 19 日，朱雀三号遥二运载火箭的一级在陆地回收场着陆，二级将卫星送入预定轨道。', 'On August 19, the first stage of Zhuque 3 Y2 landed at a ground recovery site. The second stage delivered its satellite into orbit.'),
    image: plate('ship', 1060, 596, 41, '海上回收船与网系', 'The recovery ship and its capture net'),
    publisher: 'CNSA', source: 'https://www.cnsa.gov.cn/n6758823/n6758838/c10761540/content.html',
    more: 'https://www.news.cn/20260819/c985736a354d4e2495f61ec39c53a1de/c.html',
  },
  ...furtherReading,
];
