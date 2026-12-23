/* Blue Banana Outfit Builder
   Aesthetic picker, the five product carousels, Randomise and Your Outfit for outfit-builder.html.
   main.js runs first and handles the header, menus, scrollers and cart drawer. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const builder = $('[data-builder]');
  const dataEl = $('#outfit-data');
  if (!builder || !dataEl) return;

  /* DEMO DATA in #outfit-data. Hand-off: feed it from the catalogue, in-stock products only. */
  const { styles: STYLES, products: PRODUCTS } = JSON.parse(dataEl.textContent);
  const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const form = $('[data-outfit]');
  const select = $('[data-style-select]');
  const tiles = $$('[data-style]');
  const totalEl = $('[data-outfit-total]');
  const errorEl = $('[data-outfit-error]');
  const addBtn = $('[data-outfit-add]');
  const statusEl = $('[data-builder-status]');

  const randomBtn = $('[data-randomise]');
  const randomNote = $('[data-random-note]');
  const walletBtns = $$('[data-wallet]');
  const KLARNA_MIN = 30; // £: same minimum as js/product.js (confirm with Klarna)

  let style = null;
  const sizes = new Map(); // chosen size by product id, kept while browsing

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
    node.append(...children);
    return node;
  }

  function priceNodes(product) {
    if (!product.was) return [el('span', { class: 'price' }, gbp.format(product.price))];
    return [
      el('span', { class: 'price price--sale' }, el('span', { class: 'sr-only' }, 'Now '), gbp.format(product.price)),
      ' ',
      el('s', { class: 'price price--was' }, el('span', { class: 'sr-only' }, 'was '), gbp.format(product.was)),
    ];
  }

  function announce(message) {
    statusEl.textContent = '';
    setTimeout(() => { statusEl.textContent = message; }, 50);
  }

  function productCard(id) {
    const product = PRODUCTS[id];
    const img = el('img', { src: product.img, width: '480', height: '480', alt: '', decoding: 'async' });
    if (product.img2) {
      img.setAttribute('sizes', '(max-width: 599px) 42vw, (max-width: 1179px) 28vw, 230px');
      img.setAttribute('srcset', `${product.img} 480w, ${product.img2} 840w`);
    }
    return el('li', { class: 'card' },
      el('a', { class: 'card__link', href: product.url },
        el('span', { class: 'card__media' }, img),
        el('span', { class: 'card__name' }, product.name),
        el('span', { class: 'card__price' }, ...priceNodes(product))));
  }

  /* ---------- Carousels ----------
     `index` is the chosen product. Arrows and Randomise set it, then scroll to it;
     a swipe scrolls first, and the product it settles on becomes the chosen one. If a scripted
     scroll is cut short, it's put back on the chosen product, so photo and summary always match.
     A locked carousel can't move: it keeps its product through Randomise and a change of aesthetic. */
  const slots = $$('[data-slot]').map((root) => {
    const key = root.dataset.slot;
    const track = $('[data-slot-track]', root);
    const countEl = $('[data-slot-count]', root);
    const pick = $(`[data-pick="${key}"]`);
    const lockBtn = $('[data-slot-lock]', root);
    const arrows = $$('[data-slot-prev], [data-slot-next]', root);
    const slot = {
      key,
      label: $('.slot__title', root).textContent,
      ids: [],
      index: 0,
      locked: false,
      check: $('.pick__check', pick),
      sizeSelect: $('[data-pick-size]', pick),
      get id() { return this.ids[this.index]; },
      get product() { return PRODUCTS[this.id]; },
    };

    const renderPick = () => {
      const { product, id, sizeSelect } = slot;
      $('[data-pick-name]', pick).textContent = product.name;
      $('[data-pick-price]', pick).replaceChildren(...priceNodes(product));
      const hasSizes = Boolean(product.sizes);
      sizeSelect.parentElement.hidden = !hasSizes;
      $('[data-pick-one]', pick).hidden = hasSizes;
      sizeSelect.removeAttribute('aria-invalid');
      sizeSelect.replaceChildren(
        new Option('Choose Size', ''),
        ...(product.sizes || []).map((size) => new Option(size, size)));
      sizeSelect.value = sizes.get(id) || '';
    };

    let swiped = false; // was the last scroll started by the customer?
    slot.align = (smooth) => {
      swiped = false;
      track.scrollTo({ left: slot.index * track.clientWidth, behavior: smooth && !reducedMotion.matches ? 'smooth' : 'instant' });
    };

    const renderCount = () => {
      countEl.textContent = slot.locked ? 'Locked' : `${slot.index + 1} / ${slot.ids.length}`;
    };

    slot.choose = (index) => {
      slot.index = index;
      renderCount();
      // Only the product on show can be reached by keyboard and screen readers.
      Array.from(track.children).forEach((card, i) => { card.inert = i !== index; });
      renderPick();
      updateTotal();
    };

    slot.load = (ids) => {
      // A locked product stays on show. If the new aesthetic doesn't include it, it goes first.
      const keep = slot.locked ? slot.id : null;
      const card = keep && track.children[slot.index];
      slot.ids = keep && !ids.includes(keep) ? [keep, ...ids] : ids;
      track.replaceChildren(...slot.ids.map((id) => (id === keep ? card : productCard(id))));
      slot.choose(keep ? slot.ids.indexOf(keep) : 0);
      slot.align(false);
    };

    lockBtn.addEventListener('click', () => {
      // Pressed mid-swipe: lock the product that's mostly on show
      const shown = Math.round(track.scrollLeft / track.clientWidth);
      if (!slot.locked && swiped && slot.ids[shown] && shown !== slot.index) slot.choose(shown);
      slot.locked = !slot.locked;
      slot.align(false);
      root.classList.toggle('is-locked', slot.locked);
      arrows.forEach((btn) => { btn.disabled = slot.locked; });
      $('use', lockBtn).setAttribute('href', slot.locked ? '#i-lock' : '#i-unlock');
      $('[data-lock-text]', lockBtn).textContent = slot.locked ? 'Unlock' : 'Lock';
      renderCount();
      updateRandomise();
      announce(`${slot.product.name} ${slot.locked ? 'locked in' : 'unlocked'}`);
    });

    slot.describe = () => `${slot.label}: ${slot.product.name}, ${gbp.format(slot.product.price)}`;

    const step = (delta) => {
      if (slot.locked) return;
      slot.choose((slot.index + delta + slot.ids.length) % slot.ids.length);
      slot.align(true);
      announce(slot.describe());
    };
    $('[data-slot-prev]', root).addEventListener('click', () => step(-1));
    $('[data-slot-next]', root).addEventListener('click', () => step(1));

    ['pointerdown', 'touchstart', 'wheel'].forEach((type) => {
      track.addEventListener(type, () => { swiped = true; }, { passive: true });
    });
    // Left and right keys on a product act like the arrows, and focus follows the product.
    track.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      step(e.key === 'ArrowLeft' ? -1 : 1);
      $('a', track.children[slot.index]).focus({ preventScroll: true });
    });

    let settleTimer = 0;
    let width = 0;
    track.addEventListener('scroll', () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (track.clientWidth !== width) return; // a resize, handled below
        if (!swiped) {
          if (Math.abs(track.scrollLeft - slot.index * width) > 2) slot.align(false);
          return;
        }
        const index = Math.round(track.scrollLeft / width);
        if (index === slot.index || !slot.ids[index]) return;
        slot.choose(index);
        announce(slot.describe());
      }, 160);
    }, { passive: true });
    new ResizeObserver(() => {
      if (track.clientWidth === width) return;
      width = track.clientWidth;
      slot.align(false);
    }).observe(track);

    slot.sizeSelect.addEventListener('change', () => {
      sizes.set(slot.id, slot.sizeSelect.value);
      slot.sizeSelect.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    });
    slot.check.addEventListener('change', () => {
      pick.classList.toggle('is-off', !slot.check.checked);
      slot.sizeSelect.disabled = !slot.check.checked;
      slot.sizeSelect.removeAttribute('aria-invalid');
      updateTotal();
    });
    // Browsers can restore an unticked box after a refresh, so start every piece ticked.
    slot.check.checked = true;
    return slot;
  });

  /* ---------- Your Outfit ---------- */
  function updateTotal() {
    const chosen = slots.filter((slot) => slot.check.checked && slot.ids.length);
    totalEl.textContent = gbp.format(chosen.reduce((sum, slot) => sum + slot.product.price, 0));
    addBtn.textContent = chosen.length === slots.length ? 'Add Outfit To Cart' : `Add ${chosen.length} Item${chosen.length === 1 ? '' : 's'} To Cart`;
    addBtn.disabled = chosen.length === 0;
    walletBtns.forEach((btn) => { btn.disabled = chosen.length === 0; });
    errorEl.textContent = '';

    const total = chosen.reduce((sum, slot) => sum + slot.product.price, 0);
    $('[data-klarna-split]').hidden = total < KLARNA_MIN;
    $('[data-klarna-plain]').hidden = total >= KLARNA_MIN;
    $('[data-klarna-min]').textContent = `£${KLARNA_MIN}`;
    $('[data-klarna-amount]').textContent = gbp.format(Math.floor(Math.round(total * 100) / 3) / 100);
  }

  // The ticked pieces, or null (with the error shown) if any still need a size
  function readyToBuy() {
    const chosen = slots.filter((slot) => slot.check.checked);
    const missing = chosen.filter((slot) => slot.product.sizes && !slot.sizeSelect.value);
    if (missing.length) {
      missing.forEach((slot) => slot.sizeSelect.setAttribute('aria-invalid', 'true'));
      const names = new Intl.ListFormat('en-GB').format(missing.map((slot) => slot.label.toLowerCase()));
      errorEl.textContent = `Please choose a size for: ${names}.`;
      missing[0].sizeSelect.focus();
      return null;
    }
    return chosen;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const chosen = readyToBuy();
    if (!chosen) return;
    // Hand-off: window.bbCart is the demo cart in main.js. Swap for the basket API.
    chosen.forEach(({ id, product, sizeSelect }) => {
      const size = product.sizes ? sizeSelect.value : '';
      window.bbCart.add({
        id, key: `${id}|${size}`, name: product.name, variant: size || undefined,
        price: product.price, was: product.was, image: product.img, url: product.url,
      });
    });
    window.bbCart.open();
  });

  // Hand-off: open the Apple Pay / Google Pay sheet for the ticked pieces. In this preview they go to checkout.
  walletBtns.forEach((btn) => btn.addEventListener('click', () => {
    if (readyToBuy()) window.location.href = 'checkout.html';
  }));

  /* ---------- Aesthetic ---------- */
  function setStyle(key) {
    style = key;
    select.value = key;
    // The themed version takes its colours from data-aesthetic (css/outfit-builder.css)
    builder.dataset.aesthetic = key;
    $$('[data-theme-icon]').forEach((icon) => icon.setAttribute('href', `#t-${key}`));
    tiles.forEach((tile) => tile.setAttribute('aria-pressed', String(tile.dataset.style === key)));
    $$('[data-style-name]').forEach((node) => { node.textContent = STYLES[key].name; });
    slots.forEach((slot) => slot.load(STYLES[key].slots[slot.key]));
    updateRandomise();
  }

  function changeStyle(key) {
    if (key === style) return;
    setStyle(key);
    // Keeps the choice on refresh, and lets a link open the builder on an aesthetic.
    const url = new URL(window.location.href);
    url.searchParams.set('style', key);
    history.replaceState(null, '', url);
    announce(`Showing ${STYLES[key].name} products`);
  }

  tiles.forEach((tile) => tile.addEventListener('click', () => changeStyle(tile.dataset.style)));
  select.addEventListener('change', () => changeStyle(select.value));

  /* ---------- Randomise: a different product in every unlocked carousel, from the chosen aesthetic only ---------- */
  function updateRandomise() {
    const free = slots.filter((slot) => !slot.locked).length;
    const number = ['', 'One', 'Two', 'Three', 'Four', 'Five'][free];
    randomBtn.disabled = free === 0;
    randomNote.textContent = free ? `${number} new ${STYLES[style].name} pick${free === 1 ? '' : 's'}` : 'Unlock a piece to randomise';
  }

  randomBtn.addEventListener('click', () => {
    const free = slots.filter((slot) => !slot.locked);
    free.forEach((slot) => {
      // Leaves out a piece kept from another aesthetic (see slot.load)
      const options = STYLES[style].slots[slot.key].filter((id) => id !== slot.id);
      if (!options.length) return;
      slot.choose(slot.ids.indexOf(options[Math.floor(Math.random() * options.length)]));
      slot.align(true);
    });
    announce(`New ${STYLES[style].name} outfit. ${free.map((slot) => slot.describe()).join('. ')}`);
  });

  /* ---------- PREVIEW ONLY: Original / Themed switch (?version=original) ---------- */
  const looks = $$('[data-builder-look]');
  function setVersion(version) {
    builder.dataset.version = version;
    looks.forEach((btn) => btn.setAttribute('aria-pressed', String(btn.dataset.builderLook === version)));
  }
  looks.forEach((btn) => btn.addEventListener('click', () => {
    setVersion(btn.dataset.builderLook);
    const url = new URL(window.location.href);
    if (btn.dataset.builderLook === 'original') url.searchParams.set('version', 'original');
    else url.searchParams.delete('version');
    history.replaceState(null, '', url);
  }));
  if (new URLSearchParams(window.location.search).get('version') === 'original') setVersion('original');
  /* ---------- end PREVIEW ONLY ---------- */

  const asked = new URLSearchParams(window.location.search).get('style');
  setStyle(Object.hasOwn(STYLES, asked || '') ? asked : Object.keys(STYLES)[0]);
})();
