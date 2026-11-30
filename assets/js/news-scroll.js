(() => {
  const list = document.querySelector('.news-scroll');
  const position = document.querySelector('.news-position');
  if (!list || !position || !window.ResizeObserver ||
      !CSS.supports('scrollbar-width', 'none') || !CSS.supports('selector(:has(*))')) return;

  function syncPosition() {
    position.value = Math.round(list.scrollTop);
    position.setAttribute('aria-valuetext', Math.round(100 * position.value / position.max) + '%');
  }

  function syncSize() {
    const overflow = list.scrollHeight - list.clientHeight;
    position.hidden = overflow <= 1;
    if (position.hidden) return;

    position.max = list.scrollHeight - list.clientHeight;
    const trackHeight = position.clientHeight;
    const thumbHeight = Math.min(trackHeight, Math.max(24, trackHeight * list.clientHeight / list.scrollHeight));
    position.style.setProperty('--thumb-height', thumbHeight + 'px');
    syncPosition();
  }

  position.addEventListener('input', () => { list.scrollTop = position.valueAsNumber; });
  list.addEventListener('scroll', syncPosition, { passive: true });
  const resize = new ResizeObserver(syncSize);
  resize.observe(list);
  resize.observe(list.querySelector('.home-updates'));
  syncSize();
})();
