/**
 * 画廊大图：480 / 720 / 1080 三档，并同时提供 AVIF（体积约为 WebP 的 40–60%）。
 * 720 这一档很重要——只给 480 和 1080 的话，中等屏幕会直接跳到 1080。
 */
export function galleryImage(photo) {
  const base = `/images/cosmos/galaxies/${photo.id}`;
  return {
    src: `${base}-1080.webp`,
    srcset: `${base}-480.webp 480w, ${base}-720.webp 720w, ${base}-1080.webp 1080w`,
    avifSrcset: `${base}-480.avif 480w, ${base}-720.avif 720w, ${base}-1080.avif 1080w`,
    width: 1080, height: photo.height,
  };
}

/**
 * 图版：400 / 768 / 1100（若原图更宽）/ 原宽。
 * AVIF 档位与 WebP 一一对应，避免窄屏上 AVIF 只有大图可选。
 */
export function plateImage(src, width, height) {
  const base = src.replace(/-\d+\.webp$/, '');
  const srcset = [`${base}-400.webp 400w`, `${base}-768.webp 768w`];
  const avifSrcset = [`${base}-400.avif 400w`, `${base}-768.avif 768w`];
  if (width > 1100) {
    srcset.push(`${base}-1100.webp 1100w`);
    avifSrcset.push(`${base}-1100.avif 1100w`);
  }
  srcset.push(`${src} ${width}w`);
  avifSrcset.push(`${src.replace(/\.webp$/, '.avif')} ${width}w`);
  return { src, width, height, srcset: srcset.join(', '), avifSrcset: avifSrcset.join(', ') };
}

export const messier66 = {
  id: 'messier-66', label: 'M66', name: '狮子座三重星系中的 M66', en: 'Messier 66 in the Leo Triplet', height: 748,
  description: '狮子座三重星系中最大的一座，旋臂不对称，明亮的核心看起来偏离中心。',
  descriptionEn: 'The largest galaxy in the Leo Triplet has uneven spiral arms and an apparently off-center core.',
  source: 'https://science.nasa.gov/image-detail/amf-f511dfbb-8969-4a41-a3ee-a0b0f12ce8c0/',
  credit: 'NASA, ESA and the Hubble Heritage (STScI/AURA)–ESA/Hubble Collaboration',
};

export const solarSystemGuideImage = {
  src: '/images/cosmos/solar-system-guide-1448.webp',
  srcset: '/images/cosmos/solar-system-guide-480.webp 480w, /images/cosmos/solar-system-guide-768.webp 768w, /images/cosmos/solar-system-guide-1448.webp 1448w',
  avifSrcset: '/images/cosmos/solar-system-guide-480.avif 480w, /images/cosmos/solar-system-guide-768.avif 768w, /images/cosmos/solar-system-guide-1448.avif 1448w',
  width: 1448,
  height: 1086,
};
export const tarantulaImage = {
  src: '/images/cosmos/tarantula-footer-1440.webp',
  srcset: '/images/cosmos/tarantula-footer-720.webp 720w, /images/cosmos/tarantula-footer-1440.webp 1440w, /images/cosmos/tarantula-footer-2232.webp 2232w',
  avifSrcset: '/images/cosmos/tarantula-footer-720.avif 720w, /images/cosmos/tarantula-footer-1440.avif 1440w, /images/cosmos/tarantula-footer-2232.avif 2232w',
  width: 2232,
  height: 1742,
};

export const navigationGuide = {
  id: 'navigation',
  image: galleryImage(messier66),
  route: 'space-navigation',
  photo: messier66.source,
  credit: messier66.credit,
};

export const skyGuides = [
  {
    id: 'solarSystem', image: solarSystemGuideImage,
    route: 'space-how-it-works',
  },
  navigationGuide,
  {
    id: 'gallery', image: tarantulaImage,
    route: 'space-gallery',
    photo: 'https://www.nasa.gov/wp-content/uploads/2023/01/webb-tarantula-neb.png',
    credit: 'NASA / ESA / CSA / STScI / Webb ERO Production Team',
  },
];
