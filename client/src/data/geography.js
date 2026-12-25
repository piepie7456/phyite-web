export const landscapes = [
  {
    image: 'highlands',
    title: ['高地 · 云雾与山谷', 'Highlands · Mist and valleys'],
    alt: ['夕阳穿过云层，照亮绿色山谷里蜿蜒的公路', 'Sunlight breaks through clouds above a winding road in a green valley.'],
  },
  {
    image: 'lake',
    title: ['山地 · 高山湖泊', 'Mountains · Alpine lake'],
    alt: ['群山环抱着碧绿色的湖面，几艘小船散落其间', 'Small boats on a turquoise lake surrounded by mountains.'],
  },
  {
    image: 'forest',
    title: ['山地 · 森林与山脊', 'Mountains · Forested ridges'],
    alt: ['斜射的阳光下，森林覆盖的山脊层层延伸', 'Sunlit, wooded ridges recede into the distance.'],
  },
];

export const topics = [
  {
    image: 'buttes',
    alt: ['红色荒漠中散布着几座顶端平坦的孤峰', 'Flat-topped rock towers rise above a red desert.'],
    name: ['地形地貌', 'Landforms'],
    question: ['荒漠中的孤峰是怎样形成的？', 'How do desert rock towers form?'],
    explanation: [
      '留意远处孤峰的顶部。那条平坦的轮廓，保留着古老岩层的形状。雨水沿裂缝下渗，风化使岩石破碎，暴雨形成的径流又把碎屑带走。顶部较耐侵蚀的岩层像帽子一样保护着下方的岩石，周围的地面逐渐降低，孤峰便显露出来。',
      'Look at the flat skyline of each tower. It preserves the shape of an old rock layer. Water seeps into cracks, weathering breaks the rock apart, and storm runoff carries fragments away. A resistant layer caps the softer rock below. As the surrounding land wears down, isolated towers emerge.',
    ],
    quiz: ['如果顶部的硬岩层崩落，下方岩层会怎样？', 'What happens when the resistant cap falls away?'],
    options: [['更容易被侵蚀', 'Erosion speeds up'], ['更难被侵蚀', 'Erosion slows down']],
    correct: 0,
    reason: ['失去保护后，较软的岩层会直接暴露在风雨中。', 'The softer rock is now exposed directly to wind and rain.'],
  },
  {
    image: 'clouds',
    alt: ['湖畔的山峰被低云遮住，山脚仍清晰可见', 'Low clouds hide the peaks above a clear lakeshore.'],
    name: ['天气与气候', 'Weather & climate'],
    question: ['云为什么常常缠绕在山腰？', 'Why do clouds hug mountains?'],
    explanation: [
      '从湖面往上看，山坡在半空中隐去了。湿润的空气遇到山坡，被迫抬升。高处气压较低，空气膨胀、降温，达到饱和时，水汽凝结成细小的水滴。只要湿空气源源不断地吹来，云就能留在山腰，即使风一直在吹。',
      'Follow the slope up from the lake until it disappears. Moist air blowing against the mountain rises. As pressure drops, the air expands and cools. At saturation, water vapor condenses into tiny droplets. A steady supply of moist air can keep a cloud in place even as wind blows through it.',
    ],
    quiz: ['气温相同，哪股空气沿山坡上升时更早形成云？', 'At the same starting temperature, which rising air forms clouds sooner?'],
    options: [['较干燥的空气', 'Drier air'], ['较湿润的空气', 'More humid air']],
    correct: 1,
    reason: ['空气越接近饱和，需要降温的幅度就越小。', 'Air closer to saturation needs less cooling before droplets form.'],
  },
  {
    image: 'city',
    alt: ['高楼夹着笔直的街道，远处的路面逐渐收窄', 'A straight street between tall buildings narrows in the distance.'],
    name: ['人文地理', 'Human geography'],
    question: ['高楼之间的街道为什么像峡谷？', 'What makes a street an urban canyon?'],
    explanation: [
      '把两侧的楼房想象成谷壁，把车道和人行道看作谷底。楼越高、街道越窄，从地面能看到的天空就越少。这样的街道白天常有大片阴影。到了晴朗的夜晚，路面向外辐射的热量有一部分被墙面吸收，街道可能比开阔地降温更慢。',
      'Imagine the buildings as valley walls and the roadway as the valley floor. Taller buildings and narrower streets leave less sky in view. The street is often shaded by day. On clear nights, walls absorb some of the heat radiated by the pavement, so the street can cool more slowly than open ground.',
    ],
    quiz: ['楼高不变，怎样让街道中央的行人看到更多天空？', 'With building heights fixed, how can pedestrians see more sky?'],
    options: [['加大两排楼之间的距离', 'Move the rows of buildings farther apart'], ['缩小两排楼之间的距离', 'Move the rows closer together']],
    correct: 0,
    reason: ['两侧楼房离行人越远，遮挡的天空就越少。', 'From farther away, the buildings block less of the sky.'],
  },
  {
    image: 'lake',
    alt: landscapes[1].alt,
    name: ['湖泊与水循环', 'Lakes & water'],
    question: ['没有下雨，湖水也会上涨吗？', 'Can a lake rise on a dry day?'],
    explanation: [
      '把目光从小船移向远处的山谷。落在山里的雪可以储存几个月，等到天气转暖，融水再沿溪流汇入湖泊。地下水也可能从湖底补给湖水。要判断水位的变化，得把一段时间内流入和流出的水量放在一起比较，还要算上直接落在湖面的雨和蒸发掉的水。',
      'Look past the boats to the mountains. Snow can stay there for months before a warm spell sends meltwater down streams into the lake. Groundwater can also enter through the lake bed. To predict the change in water level, compare all gains and losses over the same period, including rain on the lake and evaporation.',
    ],
    quiz: ['一天内流入 8 万立方米水，流出 5 万，蒸发 1 万，其他收支为零。湖水增加了多少？', 'A lake gains 80,000 m³ in a day, drains 50,000 m³ and loses 10,000 m³ to evaporation. What is the net gain?'],
    options: [['3 万立方米', '30,000 m³'], ['2 万立方米', '20,000 m³']],
    correct: 1,
    reason: ['蒸发也是支出，8 − 5 − 1 = 2（万立方米）。', 'Evaporation counts as a loss too. 80,000 − 50,000 − 10,000 = 20,000 m³.'],
  },
  {
    image: 'forest',
    alt: landscapes[2].alt,
    name: ['流域与分水岭', 'Watersheds'],
    question: ['相隔几步的雨滴，会流向同一条河吗？', 'Can nearby raindrops reach different rivers?'],
    explanation: [
      '沿着照片中明暗交界的山脊走一走。假设两滴雨分别落在山脊两侧，都沿地表向低处流，它们可能进入不同的溪谷。把汇入同一个出口的区域圈起来，就得到这个出口上游的流域。相邻流域的边界叫分水岭。选择更下游的出口，两条小溪也可能同属一个更大的流域。',
      'Trace the ridge between light and shade. Raindrops landing on opposite slopes may run downhill into different streams. All the land draining to a chosen outlet forms its catchment. The boundary between neighboring catchments is a drainage divide. Choose an outlet below the confluence and both streams belong to one larger catchment.',
    ],
    quiz: ['要在地形图上追踪两条溪谷之间的分水岭，先找哪里？', 'Where would you look first for the divide between two valleys?'],
    options: [['两谷之间的山脊', 'The ridge between them'], ['一条溪流的河床', 'The bed of one stream']],
    correct: 0,
    reason: ['山脊两边的地面向不同方向倾斜，谷底则汇集来水。', 'Slopes fall away on either side of a ridge. Valley floors collect runoff.'],
  },
  {
    image: 'highlands',
    alt: landscapes[0].alt,
    name: ['交通与地形', 'Transport & terrain'],
    question: ['山路为什么要绕弯？', 'Why do mountain roads wind?'],
    explanation: [
      '在画面里找出山脚的公路，再想象一条直通山顶的路。两条路线如果起点和终点相同，需要克服的高差就相同。公路沿着山坡迂回，可以用更长的水平距离换取更小的平均纵坡。实际选线还要考虑转弯半径、山体稳定性和施工成本。',
      'Find the road below the ridge and imagine a shortcut straight up the slope. Routes with the same endpoints have the same net rise. Winding across a hillside spreads that climb over a longer horizontal distance, reducing the average grade. Engineers also consider bend radius, slope stability and cost.',
    ],
    quiz: ['一段山路上升 100 米，沿路线量得水平距离 2 千米。平均坡度是多少？', 'A road climbs 100 m over a horizontal run of 2 km along the route. What is its average grade?'],
    options: [['10%', '10%'], ['5%', '5%']],
    correct: 1,
    reason: ['将距离统一成米，高差除以水平距离，100 ÷ 2,000 × 100% = 5%。', 'Divide rise by horizontal run in the same units. 100 ÷ 2,000 × 100% = 5%.'],
  },
];

// Unsplash source photographs, resized and served locally.
// https://unsplash.com/license
// clouds  https://images.unsplash.com/photo-1470770841072-f978cf4d019e
// buttes  https://images.unsplash.com/photo-1509316785289-025f5b846b35
// highlands  https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05
// city  https://images.unsplash.com/photo-1519501025264-65ba15a82390
// lake  https://images.unsplash.com/photo-1501785888041-af3ef285b470
// forest  https://images.unsplash.com/photo-1469474968028-56623f02e42e

// 沿河五站。坐标使用 RiverLandscape 的 1200 × 420 画布。
export const riverStops = [
  {
    x: 167, y: 122,
    short: ['源头', 'Source'],
    name: ['雪山源头', 'Snowfields'],
    title: ['山脚晴了，河水为什么还会变多？', 'Why can a river rise under clear skies?'],
    text: ['冬天积在高山上的雪把水暂时留在了山里。到了暖季，融雪沿岩缝和山沟流下，细小的支流逐渐汇成河流。山脚没有降雨，上游的融水仍然可能让河流涨水。', 'Winter snow stores water high in the mountains. As the air warms, meltwater trickles through cracks and gullies. Small streams join the river, raising its flow even when the foothills stay dry.'],
    prompt: ['如果春天回暖提前，融雪补给的高峰可能怎样变化？', 'What might an earlier spring thaw do to the peak of snowmelt runoff?'],
    reveal: ['积雪量相近时，融雪高峰可能提前。到了夏末，山上剩下的积雪也可能更少。', 'With a similar snowpack, peak runoff can come earlier, leaving less snow to melt in late summer.'],
  },
  {
    x: 349, y: 256,
    short: ['冲积扇', 'Fan'],
    name: ['山前冲积扇', 'Alluvial fan'],
    title: ['山口为什么铺开一把扇子？', 'What spreads a fan across the foothills?'],
    text: ['河流冲出狭窄的山谷，坡度变缓，水流向两边散开。水流搬不动的砂石逐渐堆积，河道也会被抬高或堵塞。一次次洪水改走不同的路线，留下扇形的堆积体。', 'As the stream leaves the narrow valley, the slope eases and water spreads out. Sediment builds up until it raises or blocks a channel. Successive floods take different paths, building a fan of deposits.'],
    prompt: ['从扇顶走向扇缘，更容易在哪里找到大砾石？', 'Where would you look for large pebbles, near the apex or the outer edge?'],
    reveal: ['通常在靠近山口的扇顶。较粗的颗粒往往先沉积，细沙和泥可以被带得更远。', 'Start at the apex near the valley mouth. Coarse particles often settle first, while sand and silt travel farther.'],
  },
  {
    x: 578, y: 259,
    short: ['河曲', 'Bend'],
    name: ['平原河曲', 'Meanders'],
    title: ['河道为什么会越弯越明显？', 'How does a river bend grow?'],
    text: ['看河道中间的连续弯道。水流通常在外弯附近冲刷河岸，在内弯较慢的水域留下泥沙。一边后退，一边堆积，河道的位置便慢慢移动。图中弯道内侧的浅黄色区域是沙洲。', 'Follow the bends across the plain. Water tends to erode the outer bank and leave sediment in slower water on the inside. As one bank retreats and the other grows, the channel migrates. Pale sand marks the inside bars.'],
    prompt: ['两个弯道逐渐靠近，洪水从中间抄了近路，旧河道会怎样？', 'What if a flood cuts straight across the narrow neck of a bend?'],
    reveal: ['泥沙可能封住旧河道的两端，留下弯月形的牛轭湖。', 'Sediment can seal both ends of the abandoned bend, leaving a crescent-shaped oxbow lake.'],
  },
  {
    x: 780, y: 233,
    short: ['聚落', 'Town'],
    name: ['滨河聚落', 'Riverside town'],
    title: ['为什么农田临河，房屋却建在高处？', 'Why farm the low ground and build higher up?'],
    text: ['河水漫出河槽时，水流减慢，细泥落在两岸，形成较平坦的洪泛平原。这里取水方便，也容易遭受淹没。图中的聚落选在较高的台地，沿道路与河岸和农田相连。', 'When a river spills over its banks, slower water lays fine sediment across the floodplain. This flat land is easy to irrigate but can flood. Here, a road connects fields and riverbanks to a settlement on a higher terrace.'],
    prompt: ['如果只看枯水季的河岸线，选址时可能遗漏什么？', 'What might a map of the dry-season river miss?'],
    reveal: ['它看不出洪水能到达哪里。还要对照历史洪水范围、地面高程和排水条件。', 'It misses how far floodwater can reach. Historical flood extents, ground elevation and drainage add important context.'],
  },
  {
    x: 994, y: 306,
    short: ['三角洲', 'Delta'],
    name: ['河口三角洲', 'Delta'],
    title: ['河流到了海边，为什么又分成几股？', 'Why does a river split near the sea?'],
    text: ['河水进入开阔海域后散开，携带的泥沙逐渐沉积。河口的沙坝和新生陆地让水流绕行，形成多条分流河道。沿着图中的蓝色水道，可以找到几个不同的入海口。', 'River water spreads into the sea and drops sediment. New bars and islands divert the flow into branching channels called distributaries. Trace the blue branches to find several outlets.'],
    prompt: ['每条入海的河流都会形成三角洲吗？', 'Does every river build a delta?'],
    reveal: ['不一定。如果海浪和潮流搬走泥沙的速度赶得上河流的补给，河口就很难持续向海推进。', 'No. If waves and tides remove sediment as quickly as it arrives, a delta struggles to grow seaward.'],
  },
];

// 用于比较季节变化的北半球教学样本，非气象站实测值。
export const climates = [
  {
    name: ['热带雨林', 'Tropical rainforest'],
    temp: [26, 26, 27, 27, 27, 27, 26, 26, 26, 26, 26, 26],
    rain: [240, 190, 230, 220, 200, 160, 145, 150, 180, 220, 245, 260],
    clue: ['先找最矮的蓝柱。即使是最少雨的月份，降水量仍超过 100 毫米。再看橙线，全年月均温只相差 1°C。', 'Find the shortest blue bar. Even the driest month gets over 100 mm of rain. The orange line varies by just 1°C all year.'],
    task: ['如果只看气温，能分辨哪个月雨水最多吗？', 'Can temperature alone tell you which month is wettest?'],
    answer: ['不能。七月和十二月的平均气温都是 26°C，十二月的降水却比七月多 115 毫米。', 'No. July and December both average 26°C, but December gets 115 mm more rain.'],
  },
  {
    name: ['地中海气候', 'Mediterranean'],
    temp: [10, 11, 13, 16, 20, 24, 27, 27, 24, 20, 15, 11],
    rain: [92, 75, 60, 43, 24, 9, 3, 7, 31, 68, 99, 110],
    clue: ['橙线升到最高处时，蓝柱几乎贴着底线。这里夏季炎热干燥，冬季温和多雨，最热的时段和最多雨的时段相隔约半年。', 'The blue bars almost disappear as the orange line peaks. Hot, dry summers alternate with mild, wet winters. Heat and rainfall peak about half a year apart.'],
    task: ['如果要收集雨水用于夏季灌溉，哪个季节适合蓄水？', 'When would you collect rainwater for summer irrigation?'],
    answer: ['冬季。十二月至次年二月共有 277 毫米降水，六月至八月只有 19 毫米。', 'In winter. December through February brings 277 mm of rain, compared with only 19 mm in June through August.'],
  },
  {
    name: ['温带季风', 'Temperate monsoon'],
    temp: [-5, -2, 5, 14, 20, 24, 27, 25, 20, 13, 5, -3],
    rain: [4, 6, 12, 24, 40, 82, 185, 150, 50, 25, 10, 5],
    clue: ['橙线和蓝柱在夏季一起升高，七月既最热又最多雨。到了冬季，月平均气温降至零度以下，降水也明显减少。', 'Temperature and rainfall rise together in summer. July is both hottest and wettest. In winter, monthly temperatures fall below freezing and precipitation drops.'],
    task: ['七月同样是 27°C，怎样区分这里和地中海气候样本？', 'Both this sample and the Mediterranean one reach 27°C in July. How do they differ?'],
    answer: ['比较蓝柱。这里七月降水 185 毫米，地中海气候样本只有 3 毫米。再看一月，这里的平均气温低了 15°C。', 'Compare the bars. July brings 185 mm here and just 3 mm in the Mediterranean sample. January is also 15°C colder here.'],
  },
];
