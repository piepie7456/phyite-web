export const earthset = {
  src: '/images/cosmos/earthset.webp',
  srcset: [
    '/images/cosmos/earthset-640.webp 640w',
    '/images/cosmos/earthset-small.webp 960w',
    '/images/cosmos/earthset-1440.webp 1440w',
    '/images/cosmos/earthset.webp 2160w',
  ].join(', '),
  // 首图同时提供 AVIF：同样观感下约少传 30%，是这一页的 LCP。
  avifSrcset: [
    '/images/cosmos/earthset-640.avif 640w',
    '/images/cosmos/earthset-small.avif 960w',
    '/images/cosmos/earthset-1440.avif 1440w',
    '/images/cosmos/earthset.avif 2160w',
  ].join(', '),
  sizes: '(max-width: 720px) 100vw, max(74vw, 915px)',
};
