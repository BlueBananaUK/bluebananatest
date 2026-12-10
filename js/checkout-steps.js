/* Blue Banana Multi-step checkout (checkout-steps.html)
   The live checkout's four steps on one page:
     1 Address   billing address (+ a different shipping address if wanted)
     2 Shipping  Royal Mail 48 / 24 / Special Delivery with expected dates
     3 Payment   Sagepay, Mollie (Card + Apple & Google Pay, or Klarna), PayPal
     4 Complete  summary of the order, Terms & Conditions, mailing list, Place Order
   Each step has its own address (#address, #shipping, #payment, #complete), so the
   browser's Back button moves between steps. What's been typed is kept for this tab
   (sessionStorage 'bb-checkout-steps'), so a reload doesn't lose it.
   Delivery rules, demo data and checks are shared with the One Step checkout in
   js/checkout-core.js.
   No payment is taken: Place Order shows the confirmation after a short pause. */
(() => {
  'use strict';

  const C = window.BBCheckout;
  const page = document.querySelector('[data-steps]');
  if (!page || !C) return;
  const { $, $$, gbp, el, icon, imageFor } = C;

  C.rememberVersion('multi');
  const announce = C.announcer($('[data-announce]'));
  const STATE_KEY = 'bb-checkout-steps';
  const STEPS = ['address', 'shipping', 'payment', 'complete'];

  /* ---------- Cart ---------- */
  const loaded = C.loadCart();
  const cart = loaded.items;
  const discount = loaded.discount;
  const form = $('[data-steps-form]');
  const field = (name) => form.elements[name];

  if (!cart.length) {
    page.classList.add('is-empty');
    form.hidden = true;
    $('[data-co-empty]').hidden = false;
    return;
  }

  /* ---------- Address forms: the same fields twice, billing (b) and shipping (s) ---------- */
  const template = $('#address-fields').innerHTML;
  $$('[data-address-slot]').forEach((slot) => {
    const p = slot.dataset.addressSlot;
    const html = template.replaceAll('{P}', p).replaceAll('{A}', p === 'b' ? 'billing ' : 'shipping ');
    const holder = document.createElement('template');
    holder.innerHTML = html;
    slot.replaceWith(holder.content);
  });
  const addr = (p, name) => field(`${p}_${name}`);
  const shipDifferent = $('[data-ship-different]');
  const shipBox = $('[data-ship-address]');
  const deliveryPrefix = () => (shipDifferent.checked ? 's' : 'b');
  const deliveryCountry = () => addr(deliveryPrefix(), 'country').value;

  const PROVINCE_LABEL = { GB: 'County', IE: 'County', US: 'State', CA: 'Province', AU: 'State / Territory' };

  // Fill the Province select for the chosen country, or swap to a free-text Region
  function applyCountry(p) {
    const country = addr(p, 'country').value;
    const select = addr(p, 'province');
    const region = addr(p, 'region');
    const list = C.PROVINCES[country];
    const keep = select.value;

    select.closest('.co-field').hidden = !list;
    select.disabled = !list;
    region.closest('.co-field').hidden = Boolean(list);
    region.disabled = Boolean(list);
    if (list) {
      const option = (name) => el('option', { value: name, text: name });
      select.replaceChildren(el('option', { value: '', text: 'Select' }),
        ...(Array.isArray(list) ? list.map(option)
          : Object.entries(list).map(([group, names]) => el('optgroup', { label: group }, ...names.map(option)))));
      select.value = keep;
      if (select.value !== keep) select.value = '';
      $(`label[for="${p}-province"]`).textContent = PROVINCE_LABEL[country] || 'Province';
    }
    $(`label[for="${p}-postcode"]`).textContent = C.countryRules(country).postcode;
    // Hand-off: the demo address finder only knows UK addresses.
    $(`#${p}-lookup`).closest('.co-field').hidden = country !== 'GB';
    [select, addr(p, 'postcode')].forEach((input) => { if (input.getAttribute('aria-invalid') === 'true') check(input); });
  }

  /* ---------- Checks ---------- */
  function problem(input) {
    // Fields in a hidden box (the shipping address when it's off) don't count; hidden step panels do.
    if (input.disabled || input.closest('[hidden]:not([data-step])')) return null;
    const v = input.value.trim();
    const m = input.name.match(/^([bs])_(.+)$/);
    const name = m ? m[2] : input.name;
    const p = m ? m[1] : 'b';
    const forShipping = p === 's' ? ' for shipping' : '';
    switch (name) {
      case 'email': return C.emailProblem(v);
      case 'first_name': return v ? '' : `Enter the first name${forShipping}`;
      case 'last_name': return v ? '' : `Enter the last name${forShipping}`;
      case 'street': return v ? '' : `Enter the street address${forShipping}`;
      case 'city': return v ? '' : `Enter the town or city${forShipping}`;
      case 'province': return v ? '' : `Choose the ${$(`label[for="${p}-province"]`).textContent.toLowerCase()}${forShipping}`;
      case 'postcode': return C.postcodeProblem(v, addr(p, 'country').value);
      case 'phone': return C.phoneProblem(v);
      case 'terms': return input.checked ? '' : 'Accept the Terms & Conditions to place your order';
      default: return null;
    }
  }
  function setError(input, message) {
    const box = $(`#${input.id}-error`);
    const bad = Boolean(message);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (box) { box.textContent = message || ''; box.hidden = !bad; }
  }
  function check(input) {
    const message = problem(input);
    setError(input, message || '');
    return !message;
  }
  const inputsIn = (panel) => $$('input, select', panel).filter((input) => problem(input) !== null || input.getAttribute('aria-invalid') === 'true');

  form.addEventListener('focusout', (e) => {
    const input = e.target;
    if (!input.name || input.type === 'checkbox' || input.type === 'radio' || /_lookup$/.test(input.name)) return;
    if (input.value.trim() === '' && input.getAttribute('aria-invalid') !== 'true') return;
    check(input);
  });
  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') check(e.target);
    save();
  });
  form.addEventListener('change', (e) => {
    const t = e.target;
    if (/^[bs]_country$/.test(t.name)) applyCountry(t.name[0]);
    if (t.name === 'province' || /_province$/.test(t.name)) check(t);
    if (t.name === 'terms') check(t);
    save();
  });

  /* ---------- Address finder: "Lookup Address" fills in the fields below it ---------- */
  ['b', 's'].forEach((p) => {
    C.addressFinder({
      input: $(`#${p}-lookup`),
      list: $(`#${p}-lookup-results`),
      enabled: () => addr(p, 'country').value === 'GB',
      onPick(a) {
        addr(p, 'street').value = a.line1;
        addr(p, 'line2').value = a.line2;
        addr(p, 'city').value = a.city;
        addr(p, 'province').value = a.county;
        addr(p, 'postcode').value = a.postcode;
        addr(p, 'lookup').value = '';
        ['street', 'city', 'province', 'postcode'].forEach((name) => check(addr(p, name)));
        save();
        announce(`Address filled in: ${a.line1}, ${a.city}, ${a.postcode}.`);
        (addr(p, 'phone').value ? addr(p, 'street') : addr(p, 'phone')).focus();
      },
    });
  });

  shipDifferent.addEventListener('change', () => {
    shipBox.hidden = !shipDifferent.checked;
    if (shipDifferent.checked) addr('s', 'first_name').focus();
    else $$('input, select', shipBox).forEach((input) => setError(input, ''));
  });

  /* ---------- Money ---------- */
  let methods = [];
  let methodId = null;
  let current = 'address';
  let reached = 0; // furthest step that can be opened

  function totals() {
    const t = C.cartTotals(cart, discount);
    const method = methods.find((m) => m.id === methodId) || null;
    const shipping = method ? method.price : 0;
    // Live rule: free standard UK delivery is taken off at the final step
    const free = method && method.standard && deliveryCountry() === 'GB' && t.freeStandard ? method.price : 0;
    const freeShown = free > 0 && STEPS.indexOf(current) === 3;
    return { ...t, method, shipping, free, freeShown, total: t.subtotal - t.off + shipping - (freeShown ? free : 0) };
  }
  const payName = () => ({ sagepay: 'Sagepay', mollie: 'Mollie', paypal: 'PayPal' }[form.elements.payment.value] || 'Sagepay');

  const out = {};
  ['cart', 'discount-row', 'discount', 'code', 'ship-row', 'ship', 'free-row', 'free', 'total'].forEach((key) => { out[key] = $(`[data-out-${key}]`); });
  function update() {
    const t = totals();
    out.cart.textContent = gbp.format(t.subtotal);
    out['discount-row'].hidden = !discount;
    out.code.textContent = discount ? `(${discount.code})` : '';
    out.discount.textContent = `−${gbp.format(t.off)}`;
    out['ship-row'].hidden = !t.method;
    out.ship.textContent = gbp.format(t.shipping);
    out['free-row'].hidden = !t.freeShown;
    out.free.textContent = `−${gbp.format(t.free)}`;
    out.total.textContent = gbp.format(t.total);
  }

  /* ---------- Step 2: delivery methods for the delivery country ---------- */
  const methodsList = $('[data-methods-list]');
  const methodError = $('#cs-method-error');
  const freeNote = $('[data-free-note]');

  function loadMethods() {
    methods = C.methodsFor(deliveryCountry());
    if (!methods.some((m) => m.id === methodId)) methodId = null;
  }
  function renderMethods() {
    loadMethods();
    methodsList.replaceChildren(...methods.map((m) => {
      const input = el('input', { type: 'radio', name: 'shipping', value: m.id, 'aria-describedby': 'cs-method-error' });
      input.checked = m.id === methodId;
      return el('label', { class: 'cs-choice' }, input,
        el('span', { class: 'cs-choice__body' },
          el('span', { class: 'co-radio', 'aria-hidden': 'true' }),
          el('span', { class: 'cs-choice__text' },
            el('span', { class: 'cs-choice__name', text: m.name }),
            el('span', { class: 'cs-choice__date' }, icon('truck'), m.text ? 'Delivery: ' : 'Expected delivery: ',
              el('strong', { text: C.dateText(m, 'long') }))),
          el('span', { class: 'cs-choice__price', text: gbp.format(m.price) })));
    }));

    const p = deliveryPrefix();
    const countrySelect = addr(p, 'country');
    $('[data-ship-to]').replaceChildren('Delivering to ', el('strong', {
      text: [addr(p, 'postcode').value.trim().toUpperCase(), countrySelect.options[countrySelect.selectedIndex].text].filter(Boolean).join(', '),
    }), '.');

    const t = C.cartTotals(cart, discount);
    if (deliveryCountry() === 'GB') {
      freeNote.hidden = false;
      freeNote.replaceChildren(...(t.freeStandard
        ? ['Your order qualifies for ', el('strong', { text: 'Free Standard Delivery' }), ': Royal Mail 48 Tracked is discounted at the final checkout step.']
        : ['Spend ', el('strong', { text: gbp.format(C.FREE_DELIVERY_THRESHOLD - t.qualifying) }), ' more (excluding footwear) for ',
          el('strong', { text: 'Free Standard Delivery' }), ', discounted at the final checkout step.']));
    } else {
      freeNote.hidden = true;
    }
    update();
  }
  methodsList.addEventListener('change', (e) => {
    if (e.target.name !== 'shipping') return;
    methodId = e.target.value;
    methodError.hidden = true;
    update();
    save();
    announce(`${totals().method.name} selected. Shipping ${gbp.format(totals().shipping)}.`);
  });

  /* ---------- Step 3: payment ---------- */
  const mollieRadio = $('[data-pay][value="mollie"]');
  $$('[data-pay]').forEach((radio) => radio.addEventListener('change', () => {
    // Choosing Mollie picks Card if no Mollie method is chosen yet; leaving it clears the choice
    if (radio.value === 'mollie' && !form.elements.mollie_method.value) $('[data-mollie][value="card"]').checked = true;
    if (radio.value !== 'mollie') $$('[data-mollie]').forEach((r) => { r.checked = false; });
    save();
  }));
  $$('[data-mollie]').forEach((radio) => radio.addEventListener('change', () => {
    mollieRadio.checked = true;
    save();
  }));

  /* ---------- Step 4: summary of your order ---------- */
  function addressLines(p) {
    const v = (name) => (addr(p, name) && !addr(p, name).disabled ? addr(p, name).value.trim() : '');
    const country = addr(p, 'country');
    return [
      v('company') ? el('strong', { text: v('company') }) : null,
      `${v('first_name')} ${v('last_name')}`,
      v('phone'),
      v('street'),
      v('line2'),
      [v('city'), v('postcode').toUpperCase()].filter(Boolean).join(', '),
      v('province') || v('region'),
      el('span', { class: 'cs-address__country', text: country.options[country.selectedIndex].text }),
    ].filter(Boolean);
  }
  const withBreaks = (lines) => lines.flatMap((line, i) => (i ? [el('br'), line] : [line]));

  function renderReview() {
    $('[data-review-billing]').replaceChildren(...withBreaks(addressLines('b')));
    $('[data-review-shipping]').replaceChildren(...withBreaks(addressLines(deliveryPrefix())));

    $('[data-review-lines]').replaceChildren(...cart.map((item) => el('tr', {},
      el('td', {}, el('div', { class: 'cs-line' },
        el('div', { class: 'co-item__media' }, el('img', { src: imageFor(item.id), alt: '', width: '64', height: '64', decoding: 'async' })),
        el('div', {},
          el('p', { class: 'cs-line__name', text: item.name }),
          item.variant ? el('p', { class: 'cs-line__variant', text: item.variant }) : null))),
      el('td', {}, gbp.format(item.price),
        item.was ? el('s', { class: 'price--was' }, el('span', { class: 'sr-only', text: 'was ' }), gbp.format(item.was)) : null),
      el('td', {}, el('span', { class: 'cs-qty-label', text: 'Qty ' }), String(item.qty)),
      el('td', {}, gbp.format(item.price * item.qty)))));

    const t = totals();
    const row = (label, value, cls) => el('div', { class: cls || null }, el('dt', {}, ...[].concat(label)), el('dd', { text: value }));
    $('[data-review-totals]').replaceChildren(...[
      row('Subtotal', gbp.format(t.subtotal)),
      discount ? row(`Discount (${discount.code})`, `−${gbp.format(t.off)}`, 'is-saving') : null,
      row(`Shipping (${t.method.name})`, gbp.format(t.shipping)),
      t.freeShown ? row('Free standard delivery', `−${gbp.format(t.free)}`, 'is-saving') : null,
      row([`Total (${payName()}): `, el('span', { text: 'incl. VAT' })], gbp.format(t.total), 'cs-totals__total'),
    ].filter(Boolean));

    $('[data-review-free]').replaceChildren(
      el('strong', { text: `Spend £${C.FREE_DELIVERY_THRESHOLD} And Get Free Standard Delivery` }),
      t.freeShown ? 'Your order qualifies, so it’s been taken off above. Excludes footwear.'
        : '*Discounted at the final checkout step. Excludes footwear.');
  }

  /* ---------- Steps ---------- */
  const tabs = $$('[data-step-tab]');
  const panels = $$('[data-step]');
  const STEP_NAMES = { address: 'Address', shipping: 'Shipping', payment: 'Payment', complete: 'Complete' };

  // Can this step be opened? Every step before it must be complete.
  function stepOk(step, show = false) {
    const panel = $(`[data-step="${step}"]`);
    if (step === 'shipping') {
      loadMethods();
      if (!methodId && show) { methodError.textContent = 'Choose how you’d like your order delivered'; methodError.hidden = false; }
      return Boolean(methodId) ? [] : [methodsList.querySelector('input') || methodsList];
    }
    if (step === 'payment') return [];
    const bad = inputsIn(panel).filter((input) => (show ? !check(input) : problem(input)));
    return bad;
  }
  function allowed(index) {
    for (let i = 0; i < index; i += 1) if (stepOk(STEPS[i]).length) return false;
    return index <= reached;
  }

  function show(step, { focus = true } = {}) {
    current = step;
    const index = STEPS.indexOf(step);
    panels.forEach((panel) => { panel.hidden = panel.dataset.step !== step; });
    tabs.forEach((tab, i) => {
      const button = $('button', tab);
      const done = page.classList.contains('is-done') || (i < reached && i !== index && !stepOk(STEPS[i]).length);
      tab.classList.toggle('is-current', i === index && !page.classList.contains('is-done'));
      tab.classList.toggle('is-done', done);
      button.disabled = i === index || !allowed(i) || page.classList.contains('is-done');
      if (i === index) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current');
      $('[data-step-state]', tab).textContent = i === index ? ', current step' : done ? ', completed' : '';
    });
    if (step === 'shipping') renderMethods();
    if (step === 'complete') renderReview();
    update();
    document.title = `${STEP_NAMES[step]} | Checkout | Blue Banana`;
    if (focus) {
      const bar = $('[data-steps-bar]');
      if (bar.getBoundingClientRect().top < 0) bar.scrollIntoView({ block: 'start' });
      $(`[data-step="${step}"] [tabindex="-1"]`).focus({ preventScroll: true });
      announce(`Step ${index + 1} of 4: ${STEP_NAMES[step]}`);
    }
    save();
  }

  function go(step) {
    if (location.hash !== `#${step}`) location.hash = step; // hashchange calls show()
    else show(step);
  }
  window.addEventListener('hashchange', () => {
    if (page.classList.contains('is-done')) return;
    const step = location.hash.slice(1);
    const index = STEPS.indexOf(step);
    if (index === -1) return;
    if (!allowed(index)) { history.replaceState(null, '', `#${current}`); return; }
    show(step);
  });

  // Next: check this step, then move on
  $$('[data-next]').forEach((button) => button.addEventListener('click', () => {
    const index = STEPS.indexOf(current);
    const panel = $(`[data-step="${current}"]`);
    const msg = $('[data-step-msg]', panel);
    const bad = stepOk(current, true);
    if (bad.length) {
      if (current !== 'shipping') {
        msg.hidden = false;
        msg.textContent = bad.length === 1 ? 'Please check the highlighted field above.' : `Please check the ${bad.length} highlighted fields above.`;
      }
      bad[0].focus();
      return;
    }
    msg.hidden = true;
    reached = Math.max(reached, index + 1);
    go(STEPS[index + 1]);
  }));
  $$('[data-goto]').forEach((button) => button.addEventListener('click', () => go(button.dataset.goto)));

  /* ---------- Keep what's been typed (this tab only) ---------- */
  function save() {
    const values = {};
    $$('input, select', form).forEach((input) => {
      if (!input.name || /_lookup$/.test(input.name) || input.name === 'terms') return;
      if (input.type === 'radio') { if (input.checked) values[input.name] = input.value; }
      else if (input.type === 'checkbox') values[input.name] = input.checked;
      else values[input.name] = input.value;
    });
    try { sessionStorage.setItem(STATE_KEY, JSON.stringify({ values, methodId, reached })); } catch (e) { /* ignore */ }
  }
  function restore() {
    let saved;
    try { saved = JSON.parse(sessionStorage.getItem(STATE_KEY)); } catch (e) { saved = null; }
    if (!saved || !saved.values) return;
    const v = saved.values;
    ['b', 's'].forEach((p) => {
      if (v[`${p}_country`]) addr(p, 'country').value = v[`${p}_country`];
      applyCountry(p);
    });
    Object.entries(v).forEach(([name, value]) => {
      const input = field(name);
      if (!input || /_country$/.test(name)) return;
      if (input instanceof RadioNodeList || input.type === 'radio') {
        const radio = $(`input[name="${name}"][value="${value}"]`, form);
        if (radio) radio.checked = true;
      } else if (input.type === 'checkbox') input.checked = Boolean(value);
      else input.value = value;
    });
    shipBox.hidden = !shipDifferent.checked;
    methodId = saved.methodId || null;
    reached = Math.min(Number(saved.reached) || 0, 3);
  }

  /* ---------- MEETING DEMO: fill in demo details ---------- */
  $('[data-demo-fill]').addEventListener('click', () => {
    const d = C.DEMO_DETAILS;
    addr('b', 'country').value = 'GB';
    applyCountry('b');
    field('email').value = d.email;
    Object.entries({ first_name: d.first_name, last_name: d.last_name, street: d.address1, line2: d.address2, city: d.city, province: d.county, postcode: d.postcode, phone: d.phone })
      .forEach(([name, value]) => { addr('b', name).value = value; check(addr('b', name)); });
    check(field('email'));
    save();
    if (current !== 'address') go('address');
    announce('Demo details filled in. Press Next to choose shipping.');
    $('[data-step="address"] [data-next]').focus();
  });

  /* ---------- Phone lines ---------- */
  C.phoneStatus($('[data-phone-status]'), $('[data-phone-status-text]'));

  /* ---------- Place order ---------- */
  const place = $('[data-place]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (current !== 'complete') { $(`[data-step="${current}"] [data-next]`).click(); return; }
    const msg = $('[data-step="complete"] [data-step-msg]');
    if (!check(field('terms'))) {
      msg.hidden = false;
      msg.textContent = 'Please accept the Terms & Conditions to place your order.';
      field('terms').focus();
      return;
    }
    msg.hidden = true;
    // Hand-off: create the order, then send the customer to Sagepay, Mollie or PayPal to pay,
    // and show the confirmation when they come back.
    place.setAttribute('aria-busy', 'true');
    $('[data-place-label]').textContent = 'Placing Your Order…';
    setTimeout(showConfirmation, 1200);
  });

  function showConfirmation() {
    const t = totals();
    const p = deliveryPrefix();
    const mollie = form.elements.mollie_method.value;
    $('[data-done-number]').textContent = C.orderNumber();
    $('[data-done-name]').textContent = `, ${addr('b', 'first_name').value.trim()}`;
    $('[data-done-email]').textContent = field('email').value.trim();
    $('[data-done-address]').replaceChildren(...withBreaks(addressLines(p).filter((line) => line !== addr(p, 'phone').value.trim())));
    $('[data-done-method]').replaceChildren(
      el('strong', { text: t.method.name }), ` (${t.freeShown ? 'Free' : gbp.format(t.shipping)})`, el('br'),
      `${t.method.text ? 'Delivery' : 'Expected'}: ${C.dateText(t.method, 'long')}`);
    const paidWith = form.elements.payment.value === 'paypal' ? 'PayPal'
      : form.elements.payment.value === 'mollie' ? (mollie === 'klarna' ? 'Klarna (via Mollie)' : 'Card, Apple Pay or Google Pay (via Mollie)')
      : 'Card (via Sagepay)';
    $('[data-done-payment]').textContent = `${paidWith} · ${gbp.format(t.total)}`;

    page.classList.add('is-done');
    form.hidden = true;
    show('complete', { focus: false });
    const done = $('[data-done]');
    done.hidden = false;
    document.title = 'Order Confirmed | Blue Banana';
    C.clearCart();
    try { sessionStorage.removeItem(STATE_KEY); } catch (e) { /* ignore */ }
    window.scrollTo(0, 0);
    done.focus();
  }

  /* ---------- Start ---------- */
  ['b', 's'].forEach(applyCountry);
  restore();
  loadMethods();
  const wanted = STEPS.indexOf(location.hash.slice(1));
  let start = 0;
  for (let i = Math.max(wanted, 0); i > 0; i -= 1) if (allowed(i)) { start = i; break; }
  history.replaceState(null, '', `#${STEPS[start]}`);
  show(STEPS[start], { focus: false });
})();
