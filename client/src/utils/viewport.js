// 共用观察器，一次进入后就释放资源引用。旧浏览器直接加载。
const pending = new Map();
let nearby;

export function whenNearby(element, load) {
  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }
  nearby ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const callback = pending.get(entry.target);
      nearby.unobserve(entry.target);
      pending.delete(entry.target);
      callback?.();
    }
  }, { rootMargin: navigator.connection?.saveData ? '120px 0px' : '400px 0px' });
  pending.set(element, load);
  nearby.observe(element);
  return () => {
    nearby.unobserve(element);
    pending.delete(element);
  };
}

// 循环装饰只在所在区块可见时播放，保留暂停时的相位。
let motion;
export const vPauseOffscreen = {
  mounted(el) {
    if (!('IntersectionObserver' in window)) return;
    motion ??= new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.classList.toggle('offscreen', !entry.isIntersecting);
    });
    motion.observe(el);
  },
  unmounted(el) {
    motion?.unobserve(el);
  },
};
