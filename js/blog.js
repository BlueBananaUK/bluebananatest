/* Blue Banana Main Blog Page (blog.html)
   - Posts: 12 at a time with Load More, in the live blog's order.
     Once every post on the page shows, Older Posts links to the next page of the live blog.
   - Topic pills filter the posts on the page. The choice is kept in the URL (?topic=piercing) so it
     can be linked to. A filtered view ends with "View All N [Topic] Posts", linking to the category.
   Without JavaScript every post shows and the pills are hidden (see css/blog.css .no-js).
   Loads after main.js, which runs the header, newsletter, footer and cart drawer. */
(() => {
  const root = document.querySelector('[data-blog]');
  if (!root) return;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Header height: so scrolling back to the list stops under the sticky header ---------- */
  const header = $('#site-header');
  const setOffsets = () => {
    if (header) document.documentElement.style.setProperty('--header-h', `${header.offsetHeight}px`);
  };
  setOffsets();
  if ('ResizeObserver' in window && header) new ResizeObserver(setOffsets).observe(header);

  /* ---------- Posts ---------- */
  const PAGE = 12;
  const section = $('#latest');
  const grid = $('[data-post-grid]', root);
  const tiles = $$('[data-post]', grid);
  const pills = $$('[data-cat]', root);
  const status = $('[data-blog-status]', root);
  const fill = $('[data-blog-fill]', root);
  const more = $('[data-blog-more]', root);
  const older = $('[data-blog-older]', root);
  const catLink = $('[data-blog-cat-link]', root);
  const empty = $('[data-blog-empty]', root);
  const emptyLabel = $('[data-blog-empty-label]', root);
  if (!grid || !tiles.length) return;

  const pillFor = (key) => pills.find((p) => p.dataset.cat === key);
  let topic = 'all';
  let pages = 1;

  const matches = (el) => topic === 'all' || el.dataset.cats.split(' ').includes(topic);

  function render(animateFrom = -1) {
    const list = tiles.filter(matches);
    const shown = Math.min(list.length, PAGE * pages);
    tiles.forEach((el) => { el.hidden = true; el.classList.remove('is-new'); });
    list.forEach((el, i) => {
      el.hidden = i >= shown;
      if (!el.hidden && animateFrom >= 0 && i >= animateFrom && !reduceMotion.matches) el.classList.add('is-new');
    });

    const pill = pillFor(topic);
    const label = topic === 'all' ? 'Posts' : `${pill.dataset.label} Posts`;
    const allShown = shown >= list.length;

    status.textContent = list.length ? `Viewing ${shown} of ${list.length} ${label}` : '';
    fill.style.width = list.length ? `${(shown / list.length) * 100}%` : '0%';
    fill.parentElement.hidden = !list.length;
    more.hidden = allShown;
    older.hidden = !(topic === 'all' && allShown);

    // Filtered: link to the whole category (it holds older posts too)
    if (topic !== 'all' && allShown) {
      catLink.hidden = false;
      catLink.href = pill.dataset.url;
      catLink.textContent = `View All ${pill.dataset.total} ${pill.dataset.label} Posts`;
    } else {
      catLink.hidden = true;
    }

    empty.hidden = list.length > 0;
    if (!list.length) emptyLabel.textContent = pill.dataset.label;
    return shown;
  }

  function setTopic(key, { scroll = true } = {}) {
    if (!pillFor(key)) key = 'all';
    topic = key;
    pages = 1;
    pills.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.cat === key)));
    render();

    // Phones: bring the chosen pill into view in the swipeable bar (without scrolling the page)
    const row = pills[0].closest('ul');
    const chosen = pillFor(key).parentElement;
    const left = chosen.offsetLeft - row.offsetLeft;
    if (left < row.scrollLeft || left + chosen.offsetWidth > row.scrollLeft + row.clientWidth) {
      row.scrollTo({ left: left - (row.clientWidth - chosen.offsetWidth) / 2, behavior: scroll && !reduceMotion.matches ? 'smooth' : 'auto' });
    }

    const url = new URL(window.location.href);
    if (key === 'all') url.searchParams.delete('topic');
    else url.searchParams.set('topic', key);
    history.replaceState(history.state, '', url);

    // If the top of the list is under the sticky header, bring it back into view
    if (scroll && section.getBoundingClientRect().top < (header ? header.offsetHeight : 0)) {
      section.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
    }
  }

  pills.forEach((pill) => pill.addEventListener('click', () => setTopic(pill.dataset.cat)));

  /* Mouse drag to scroll the pill row (as the taxon page's sub taxon pills). Touch and trackpads
     scroll it natively. */
  const pillRow = pills[0] && pills[0].closest('ul');
  if (pillRow) {
    let drag = null;
    pillRow.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: pillRow.scrollLeft, moved: false };
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) { drag.moved = true; pillRow.classList.add('is-dragging'); }
      pillRow.scrollLeft = drag.left - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!drag) return;
      const { moved } = drag;
      drag = null;
      // The pills ignore the pointer while .is-dragging is on, so the release after a drag isn't a click
      if (moved) window.setTimeout(() => pillRow.classList.remove('is-dragging'), 0);
    });
  }

  more.addEventListener('click', () => {
    const before = tiles.filter((el) => !el.hidden).length;
    pages += 1;
    render(before);
    // Keep keyboard users in the list: focus the first new post
    const next = tiles.filter((el) => !el.hidden)[before];
    const link = next && $('a', next);
    if (link && more.hidden) link.focus({ preventScroll: true });
  });

  setTopic(new URLSearchParams(window.location.search).get('topic') || 'all', { scroll: false });
})();
