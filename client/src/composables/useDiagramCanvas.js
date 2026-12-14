import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

const frameInterval = 1000 / 30;
export function useDiagramCanvas({ draw, advance, autoplay = () => true, maxPixels = 480_000, threshold = 0 }) {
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
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function render() {
    if (visible && size) draw(context, elapsed, size);
  }

  function resize() {
    if (!visible) return;
    const element = canvas.value;
    const { width, height } = element.getBoundingClientRect();
    if (!width || !height) return;
    context ??= element.getContext('2d', { alpha: false });
    if (!context) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(maxPixels / (width * height)));
    if (size?.w === width && size.h === height && size.dpr === dpr) return render();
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
    playing.value = autoplay() && !reducedMotion.matches;
  }

  function onMotionChange() {
    if (reducedMotion.matches) playing.value = false;
  }

  watch(playing, syncPlayback);

  onMounted(() => {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas.value);
    if ('IntersectionObserver' in window) {
      intersection = new IntersectionObserver(entries => {
        const entry = entries[entries.length - 1];
        visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
        if (visible) resize();
        syncPlayback();
      }, { threshold });
      intersection.observe(canvas.value);
    } else {
      visible = true;
      resize();
    }
    document.addEventListener('visibilitychange', syncPlayback);
    reducedMotion.addEventListener('change', onMotionChange);
    // A paused diagram needs a redraw when the web font replaces the fallback.
    document.fonts?.ready.then(() => {
      if (canvas.value && visible) render();
    });
    setAutoplay();
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frameId);
    intersection?.disconnect();
    resizeObserver?.disconnect();
    document.removeEventListener('visibilitychange', syncPlayback);
    reducedMotion.removeEventListener('change', onMotionChange);
  });

  return { canvas, playing, rate, render, seek, setAutoplay };
}
