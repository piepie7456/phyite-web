// 观察点坐标相对于 valley.webp 原图，以百分比表示。
export const observations = [
  {
    id: 'egret', x: 46, y: 30,
    title: ['白鹭', 'Egret'],
    text: ['白鹭飞过林梢，常在浅水处落脚。长腿让它能涉水前行，尖长的喙能迅速捕住小鱼。', 'Egrets often land in the shallows. Long legs let them wade, and a swift jab of the bill can catch a fish.'],
  },
  {
    id: 'stream', x: 53, y: 76,
    title: ['林间溪流', 'Woodland stream'],
    text: ['溪水绕过石头，在背水面留下缓流区。小鱼可以躲在那里，少花些力气就能停在原处。', 'Behind a rock, water flows more slowly. A small fish can hold its position there with less effort.'],
  },
  {
    id: 'deer', x: 79, y: 51,
    title: ['梅花鹿', 'Sika deer'],
    text: ['林缘的阳光照到地面，禾草和灌木长出嫩叶。梅花鹿在这里取食，附近的树林又提供了隐蔽处。', 'Sunlight at the forest edge helps grasses and shrubs grow. Sika deer feed on the new shoots and find cover among nearby trees.'],
  },
];

// 每条食物链只展示当地食物网中一条可能的能量传递路径。
export const habitats = [
  {
    id: 'forest',
    name: ['森林', 'Forest'],
    alt: ['一只赤狐站在长满青苔的岩石上。', 'A red fox stands on a mossy rock.'],
    question: ['树冠下，谁在利用阳光？', 'Who gets the light beneath the canopy?'],
    story: ['抬头看，树冠截住了大部分阳光。低头看，耐阴的蕨类在微弱的光线下也能生长。橡树落下的果实为林下的小动物提供食物，赤狐也会来这里寻找猎物。', 'The canopy catches much of the light, yet shade-tolerant ferns still grow below. Acorns fall to the forest floor, feeding small animals. Red foxes come here to hunt them.'],
    start: ['橡树的果实', 'Acorns'], end: ['赤狐', 'Red fox'],
    choices: [['蚜虫', 'Aphid'], ['林鼠', 'Wood mouse'], ['啄木鸟', 'Woodpecker']],
    correct: 1,
    hint: ['找一种会把橡子藏起来过冬的小型哺乳动物。', 'Look for a small mammal that stores acorns for winter.'],
    reason: ['林鼠吃橡子，赤狐捕食林鼠。橡树储存在种子里的能量就这样传递下去。', 'Wood mice eat acorns and red foxes hunt the mice. Some of the energy stored in the seeds passes along the chain.'],
  },
  {
    id: 'wetland',
    name: ['湿地', 'Wetland'],
    alt: ['一只白鹭在芦苇与睡莲之间涉水。', 'An egret wades among reeds and water lilies.'],
    question: ['白鹭为什么在浅水里踱步？', 'Why do egrets wade in shallow water?'],
    story: ['白鹭在浅水里慢慢挪步，时不时停下来盯着水面。水下的茎叶间藏着小鱼和虾。水位变化时，白鹭够得着的猎物也会随之变化。', 'An egret takes slow steps and pauses to watch the water. Fish and shrimp shelter among submerged stems. As the water level changes, so does the prey within reach of its bill.'],
    start: ['附着藻类', 'Algae'], end: ['白鹭', 'Egret'],
    choices: [['淡水虾', 'Freshwater shrimp'], ['芦苇', 'Reed'], ['蜻蜓成虫', 'Adult dragonfly']],
    correct: 0,
    hint: ['谁能在水下刮食藻类，又能被白鹭捕获？', 'Which animal can graze on algae underwater and be caught by an egret?'],
    reason: ['有些淡水虾会刮食石头上的藻类。白鹭在浅水中捕虾，从中获得能量。', 'Some freshwater shrimp graze on algae growing on stones. Egrets get energy by catching the shrimp.'],
  },
  {
    id: 'grassland',
    name: ['草原', 'Grassland'],
    alt: ['两只斑马在金色草原上低头吃草。', 'Two zebras graze in golden grass.'],
    question: ['草被吃掉后，怎么又长高了？', 'How does grass grow back after grazing?'],
    story: ['许多禾草的叶片从靠近基部的位置生长。斑马咬掉叶尖后，只要生长部位还在，水分和养分也充足，草就能继续长高。反复过度啃食仍会让草地难以恢复。', 'Many grasses grow from near the base of each leaf. When zebras bite off the tips, the growing tissue can survive. Given water and nutrients, leaves grow back, though heavy grazing can slow recovery.'],
    start: ['禾草', 'Grass'], end: ['狮子', 'Lion'],
    choices: [['秃鹫', 'Vulture'], ['猎豹', 'Cheetah'], ['斑马', 'Zebra']],
    correct: 2,
    hint: ['看看画面中哪种动物正低头吃草。', 'Which animal in the painting is grazing?'],
    reason: ['斑马啃食禾草，狮子捕食斑马。食物链中的箭头从食物指向取食者。', 'Zebras graze on grass and lions hunt zebras. Each arrow points from food to consumer.'],
  },
  {
    id: 'reef',
    name: ['珊瑚礁', 'Coral reef'],
    alt: ['小丑鱼在海葵的触手间游动。', 'A clownfish swims among the tentacles of an anemone.'],
    question: ['小丑鱼躲在哪里？', 'Where does a clownfish hide?'],
    story: ['小丑鱼身边摆动的是海葵的触手。触手上的刺细胞能挡住许多捕食者，小丑鱼却能在合适的海葵里穿行。它排出的含氮废物又能为海葵体内的共生藻提供养分。', 'The waving tentacles belong to a sea anemone. Its stinging cells deter many predators, but a clownfish can shelter in a compatible host. Nitrogen in the fish’s waste helps nourish algae living inside the anemone.'],
    start: ['浮游植物', 'Phytoplankton'], end: ['小丑鱼', 'Clownfish'],
    choices: [['海草', 'Seagrass'], ['浮游动物', 'Zooplankton'], ['海龟', 'Sea turtle']],
    correct: 1,
    hint: ['找随水漂流、能吃微小藻类的小动物。', 'Look for small drifting animals that feed on microscopic algae.'],
    reason: ['小丑鱼以海葵为庇护所，也会捕食水中的浮游动物。庇护关系和取食关系可以同时存在。', 'An anemone offers shelter, while drifting zooplankton provide food. Shelter and feeding are different links in the reef community.'],
  },
];
