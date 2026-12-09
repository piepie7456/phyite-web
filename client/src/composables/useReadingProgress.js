import { onBeforeUnmount, onMounted, ref } from 'vue';

export function useReadingProgress() {
  const progressBar = ref(null);
  const hasStarted = ref(false);
  let frame = 0;
  let scrollRange = 0;
  let observer;

  function measureScrollRange() {
    const page = document.scrollingElement ?? document.documentElement;
    scrollRange = page.scrollHeight - page.clientHeight;
  }

  function update() {
    frame = 0;
    if (!observer) measureScrollRange();
    const progress = scrollRange > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollRange)) : 0;
    progressBar.value.style.transform = `scaleX(${progress})`;
    hasStarted.value = progress > 0.02;
  }

  function requestUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function onResize() {
    measureScrollRange();
    requestUpdate();
  }

  onMounted(() => {
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(onResize);
      observer.observe(document.body);
    }
    measureScrollRange();
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', onResize);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', requestUpdate);
    window.removeEventListener('resize', onResize);
    observer?.disconnect();
    if (frame) cancelAnimationFrame(frame);
  });

  return { progressBar, hasStarted };
}
