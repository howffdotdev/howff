// Category filter for the story list. The buttons work without a build per
// category; the query string keeps a filtered view shareable.
const root = document.querySelector('[data-stories]');
if (root) {
  const buttons = [...root.querySelectorAll('[data-filter]')];
  const cards = [...root.querySelectorAll('[data-category]')];
  const empty = root.querySelector('[data-empty]');
  const known = new Set(buttons.map((button) => button.dataset.filter));

  function apply(filter, updateUrl) {
    const on = known.has(filter) ? filter : 'all';
    let visible = 0;
    for (const card of cards) {
      const show = on === 'all' || card.dataset.category === on;
      card.hidden = !show;
      if (show) visible += 1;
    }
    if (empty) empty.hidden = visible !== 0;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button.dataset.filter === on ? 'true' : 'false');
    }
    if (updateUrl) {
      const url = new URL(location.href);
      if (on === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', on);
      history.replaceState(null, '', url);
    }
  }

  apply(new URLSearchParams(location.search).get('category') || 'all', false);

  for (const button of buttons) {
    button.addEventListener('click', () => apply(button.dataset.filter, true));
  }
}
