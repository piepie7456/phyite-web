import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

const frameInterval = 1000 / 30;
const maxPixels = 480_000;

export function useDiagramCanvas({ draw, advance, autoplay = () => true }) {
  const canvas = ref(null);
  const playing = ref(false);
  const rate = ref(1);
  let context;
  let size;
  let visible = false;
  let frameId = 0;
  let nextPaint = 0;
  let lastPaint = null;
  let elapsed = 0;
  let intersection;
  let resizeObserver;

  function render() {
    if (size) draw(context, elapsed, size);
  }

  function resize() {
    if (!visible) return;
    const element = canvas.value;
    const { width, height } = element.getBoundingClientRect();
    if (!width || !height) return;
    context ??= element.getContext('2d', { alpha: false });
    if (!context) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(maxPixels / (width * height)));
    if (size?.w === width && size.h === height && size.dpr === dpr) return;
    size = { w: width, h: height, dpr };
    element.width = Math.max(1, Math.round(width * dpr));
    element.height = Math.max(1, Math.round(height * dpr));
    context.setTransform(element.width / width, 0, 0, element.height / height, 0, 0);
    render();
  }

  function animate(now) {
    if (now >= nextPaint - 1) {
      const dt = lastPaint === null ? 0 : Math.min((now - lastPaint) / 1000, .1) * rate.value;
      nextPaint = Math.max((lastPaint === null ? now : nextPaint) + frameInterval, now + 1);
      lastPaint = now;
      elapsed += dt;
      advance(elapsed, dt);
      render();
    }
    frameId = requestAnimationFrame(animate);
  }

  function syncPlayback() {
    if (context && playing.value && visible && !document.hidden) {
      if (!frameId) frameId = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frameId);
      frameId = 0;
      lastPaint = null;
      nextPaint = 0;
    }
  }

  function seek(time) {
    elapsed = time;
  }

  function setAutoplay() {
    playing.value = autoplay() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  watch(playing, syncPlayback);

  onMounted(() => {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas.value);
    if ('IntersectionObserver' in window) {
      intersection = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) resize();
        syncPlayback();
      });
      intersection.observe(canvas.value);
    } else {
      visible = true;
      resize();
    }
    document.addEventListener('visibilitychange', syncPlayback);
    setAutoplay();
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frameId);
    intersection?.disconnect();
    resizeObserver?.disconnect();
    document.removeEventListener('visibilitychange', syncPlayback);
  });

  return { canvas, playing, rate, render, seek, setAutoplay };
}
