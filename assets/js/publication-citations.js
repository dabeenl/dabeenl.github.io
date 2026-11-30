(() => {
  if (!window.ResizeObserver) return;
  const rows = Array.from(document.querySelectorAll('.pub-meta[data-short-venue]'))
    .filter(row => row.querySelector('.pub-resources') && row.dataset.shortVenue);
  if (!rows.length) return;

  for (const [index, row] of rows.entries()) {
    const citation = row.querySelector('.pub-citation');
    citation.id = `publication-citation-${index + 1}`;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'citation-toggle';
    toggle.setAttribute('aria-controls', citation.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', `Full citation, ${row.dataset.shortVenue}`);
    const label = document.createElement('span');
    label.textContent = row.dataset.shortVenue;
    toggle.append(label);
    toggle.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    row.prepend(toggle);
    row.classList.add('measured');
  }

  function fitCitations() {
    // Measure all full citations before changing the layout of any single row.
    rows.forEach(row => row.classList.remove('compact-citation'));
    const compact = rows.map(row => {
      const citation = row.querySelector('.pub-citation');
      return citation.scrollWidth > citation.clientWidth + 1;
    });
    rows.forEach((row, index) => row.classList.toggle('compact-citation', compact[index]));
  }

  const widths = new WeakMap();
  const observer = new ResizeObserver(entries => {
    let changed = false;
    for (const { target, contentRect } of entries) {
      if (widths.get(target) !== contentRect.width) {
        widths.set(target, contentRect.width);
        changed = true;
      }
    }
    if (changed) fitCitations();
  });
  rows.forEach(row => observer.observe(row));
  fitCitations();
  document.fonts?.ready.then(fitCitations);
})();
