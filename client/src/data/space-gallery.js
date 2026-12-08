import { messier66 } from './cosmos.js';

// 按 Nasa图源.txt 中「银河系图片」下的链接顺序排列。
export const galleryPhotos = [
  {
    id: 'ngc-4394', label: 'NGC 4394', name: '棒旋星系 NGC 4394', en: 'Barred Spiral Galaxy NGC 4394', height: 1116,
    description: '两条旋臂从中央恒星棒的两端向外伸展。',
    descriptionEn: 'Two spiral arms sweep out from the ends of a central bar of stars.',
    source: 'https://science.nasa.gov/missions/hubble/nasa-hubbles-new-view-of-ngc-4394-raises-the-bar/',
    credit: 'ESA/Hubble & NASA, E. Peng, D. Thilker and the MAUVE-HST Team',
  },
  {
    id: 'ngc-4731', label: 'NGC 4731', name: '棒旋星系 NGC 4731', en: 'Barred Spiral Galaxy NGC 4731', height: 1112,
    description: '明亮的中央棒两侧可见暗色尘埃带和粉红色的恒星形成区。',
    descriptionEn: 'Dark dust lanes and pink star-forming regions flank the bright central bar.',
    source: 'https://science.nasa.gov/image-detail/hubble-ngc4731-potw2422a/',
    credit: 'ESA/Hubble & NASA, D. Thilker',
  },
  {
    id: 'ngc-4654', label: 'NGC 4654', name: '室女座星系团中的 NGC 4654', en: 'Virgo Cluster Galaxy NGC 4654', height: 1013,
    description: '蓝白色恒星和红褐色尘埃带勾勒出旋臂。这个星系属于室女座星系团。',
    descriptionEn: 'Blue-white stars and reddish-brown dust trace the spiral arms of this Virgo Cluster galaxy.',
    source: 'https://science.nasa.gov/image-detail/ngc4654-1-v5f-final/',
    credit: 'NASA, ESA, and J. Lee (STScI); processing by Gladys Kober',
  },
  {
    id: 'ugc-11537', label: 'UGC 11537', name: '侧视旋涡星系 UGC 11537', en: 'Side-On Spiral Galaxy UGC 11537', height: 937,
    description: '从侧面看，明亮的星带与暗色尘埃交错穿过星系盘。',
    descriptionEn: 'Seen from the side, bright bands of stars alternate with dark dust across the disk.',
    source: 'https://esahubble.org/images/potw2146a/',
    credit: 'ESA/Hubble & NASA, A. Seth',
  },
  {
    id: 'rubins-galaxy', name: '鲁宾星系', en: 'Rubin’s Galaxy', height: 810,
    description: '这座巨大的旋涡星系也叫 UGC 2885。带十字光芒的亮星位于前景，属于我们的银河系。',
    descriptionEn: 'The huge spiral galaxy UGC 2885 sits behind bright foreground stars in our own Milky Way.',
    source: 'https://science.nasa.gov/asset/hubble/spiral-galaxy-ugc-2885/',
    credit: 'NASA, ESA, and B. Holwerda (University of Louisville)',
  },
  messier66,
  {
    id: 'n44', name: 'N44 超级气泡', en: 'N44 Superbubble', height: 859,
    description: '大麦哲伦云中的一片星云，发光的气体围绕着中央巨大的空腔。',
    descriptionEn: 'In this Large Magellanic Cloud nebula, glowing gas surrounds a vast central cavity.',
    source: 'https://science.nasa.gov/missions/hubble/nasas-hubble-spies-superbubble-scene/',
    credit: 'NASA, ESA/Hubble, D. Gouliermis',
  },
];
