(() => {
  const tools = document.querySelector('.bibliography-tools');
  const search = document.getElementById('paper-search');
  const reset = document.getElementById('paper-reset');
  const status = document.getElementById('paper-status');
  const buttons = tools.querySelectorAll('[data-filter]');
  const sections = document.querySelectorAll('#paper-results .pub-section');
  let type = 'all';

  function normalize(text) {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }

  const papers = Array.from(document.querySelectorAll('#paper-results .pub'), element => {
    const citation = Array.from(element.querySelectorAll('.pub-title, .pub-authors, .pub-meta'), field => field.textContent);
    return {
      element,
      number: element.querySelector('.pub-num'),
      inCategory: true,
      index: normalize([element.dataset.type, element.dataset.year, ...citation].join(' '))
    };
  });

  // Number the entire category before applying the text search.
  function selectType(value) {
    type = value;
    let number = 0;
    for (let i = papers.length - 1; i >= 0; i--) {
      const paper = papers[i];
      paper.inCategory = type === 'all' || type === paper.element.dataset.type ||
        (type === 'conference' && paper.element.hasAttribute('data-conference'));
      if (paper.inCategory && paper.number) {
        number++;
        paper.number.textContent = number + '.';
      }
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(type === button.dataset.filter));
    update();
  }

  function update() {
    const words = normalize(search.value).split(' ').filter(Boolean);
    let found = 0;
    for (const { element, index, inCategory } of papers) {
      element.hidden = !(inCategory && words.every(word => index.includes(word)));
      if (!element.hidden) found++;
    }
    for (const section of sections) section.hidden = !section.querySelector('.pub:not([hidden])');
    status.textContent = found === 0 ? 'No matching publications.' : found + (found === 1 ? ' entry' : ' entries');
    reset.hidden = type === 'all' && !search.value;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => selectType(button.dataset.filter));
  }
  search.addEventListener('input', update);
  reset.addEventListener('click', () => {
    search.value = '';
    selectType('all');
    search.focus();
  });
  selectType('all');
  tools.hidden = false;
})();
