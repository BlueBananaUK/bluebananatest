/* Blue Banana One Step checkout (checkout.html)
   One-page checkout: express buttons, contact, delivery address with address
   finder, delivery methods with dates, payment (card, PayPal, Klarna: all paid
   on the provider's own page), billing
   address, terms, order summary with discount code / gift card, the "Phone
   Lines Open" box, and the order confirmation.
   Step by step: only Contact shows at first; each section appears once the one
   before it is filled in correctly.
   Delivery rules, demo data and checks are shared with the Multi-step checkout
   in js/checkout-core.js.
   No payment is taken: Place Order shows the confirmation after a short pause. */
(() => {
  'use strict';

  const C = window.BBCheckout;
  const { $, $$, gbp, plural, imageFor, el, icon } = C;

  const page = $('[data-checkout]');
  if (!page || !C) return;

  C.rememberVersion('one');
  const announce = C.announcer($('[data-announce]'));

  /* ---------- State ---------- */
  const loaded = C.loadCart();
  const cart = loaded.items;
  let discount = loaded.discount;
  let methods = [];
  let methodId = null;

  const form = $('[data-checkout-form]');
  const field = (name) => form.elements[name];
  const countrySelect = $('[data-country]');

  /* ---------- Empty cart ---------- */
  if (!cart.length) {
    page.classList.add('is-empty');
    form.hidden = true;
    $('[data-co-empty]').hidden = false;
    return;
  }

  /* ---------- Order summary: items ---------- */
  const itemsList = $('[data-items]');
  cart.forEach((item) => {
    const price = item.was
      ? el('p', { class: 'co-item__price' },
          el('span', { class: 'price price--sale' }, el('span', { class: 'sr-only', text: 'Now ' }), gbp.format(item.price * item.qty)),
          el('s', {}, el('span', { class: 'sr-only', text: 'was ' }), gbp.format(item.was * item.qty)))
      : el('p', { class: 'co-item__price', text: gbp.format(item.price * item.qty) });
    itemsList.append(el('li', { class: 'co-item' },
      el('div', { class: 'co-item__media' },
        el('img', { src: imageFor(item.id), alt: '', width: '64', height: '64', decoding: 'async' }),
        el('span', { class: 'co-item__qty' }, el('span', { class: 'sr-only', text: 'Quantity ' }), String(item.qty))),
      el('div', {},
        el('p', { class: 'co-item__name', text: item.name }),
        item.variant ? el('p', { class: 'co-item__variant', text: item.variant }) : null,
        item.footwear && C.FREE_DELIVERY_EXCLUDES_FOOTWEAR ? el('p', { class: 'co-item__note', text: 'Doesn’t count towards free delivery' }) : null),
      price));
  });

  /* ---------- Money ---------- */
  function totals() {
    const t = C.cartTotals(cart, discount);
    const method = methods.find((m) => m.id === methodId) || null;
    const delivery = method ? method.cost : null;
    return { ...t, method, delivery, total: t.subtotal - t.off + (delivery || 0) };
  }

  const out = {};
  ['count', 'subtotal', 'subtotal-2', 'saving-row', 'saving', 'discount-row', 'discount', 'code', 'method',
    'delivery', 'delivery-2', 'total', 'total-2', 'total-mini', 'vat'].forEach((key) => { out[key] = $(`[data-out-${key}]`); });
  const placeLabel = $('[data-place-label]');
  const klarnaSplit = $('[data-klarna-split]');

  function update() {
    const t = totals();
    out.count.textContent = `(${plural(t.count, 'item')})`;
    out.subtotal.textContent = gbp.format(t.subtotal);
    out['subtotal-2'].textContent = gbp.format(t.subtotal - t.off);
    out['saving-row'].hidden = t.saving <= 0;
    out.saving.textContent = `−${gbp.format(t.saving)}`;
    out['discount-row'].hidden = !discount;
    out.code.textContent = discount ? `(${discount.code})` : '';
    out.discount.textContent = `−${gbp.format(t.off)}`;
    out.method.textContent = t.method ? `(${t.method.name})` : '';
    const deliveryText = t.method ? (t.delivery === 0 ? 'Free' : gbp.format(t.delivery)) : (methods.length ? 'Choose method' : 'Enter address');
    out.delivery.textContent = deliveryText;
    out['delivery-2'].textContent = t.method ? deliveryText : '—';
    out.total.textContent = gbp.format(t.total);
    out['total-2'].textContent = gbp.format(t.total);
    out['total-mini'].textContent = gbp.format(t.total);
    out.vat.textContent = gbp.format(t.total - t.total / 1.2);
    klarnaSplit.textContent = gbp.format(Math.ceil((t.total / 3) * 100) / 100);

    const pay = form.elements.payment.value;
    placeLabel.textContent = pay === 'paypal' ? 'Continue to PayPal'
      : pay === 'klarna' ? 'Continue to Klarna'
      : 'Continue to Secure Payment';
    progress();
  }

  /* ---------- Delivery methods ---------- */
  const methodsBox = $('[data-methods]');
  const methodsList = $('[data-methods-list]');
  const methodsEmpty = $('[data-methods-empty]');
  const freeNote = $('[data-free-note]');
  const methodError = $('#method-error');

  function renderMethods() {
    const country = countrySelect.value;
    const ready = C.postcodeProblem(field('postcode').value, country) === '' && field('postcode').value.trim() !== ''
      || (C.countryRules(country).postcodeOptional && field('address1').value.trim() !== '');
    const t = totals();
    const freeStandard = country === 'GB' && t.freeStandard;

    methods = ready ? C.methodsFor(country).map((m) => ({ ...m, cost: m.standard && freeStandard ? 0 : m.price })) : [];

    methodsEmpty.hidden = ready;
    methodsBox.hidden = !ready;
    // Nothing is chosen at first: the customer picks a method, which brings up Payment.
    if (!methods.some((m) => m.id === methodId)) methodId = null;

    methodsList.replaceChildren(...methods.map((m) => {
      const input = el('input', { type: 'radio', name: 'shipping', value: m.id });
      input.checked = m.id === methodId;
      const price = m.cost === 0
        ? el('span', { class: 'co-option__price' }, el('s', { text: gbp.format(m.price) }), el('span', { class: 'is-free', text: 'Free' }))
        : el('span', { class: 'co-option__price', text: gbp.format(m.cost) });
      return el('label', { class: 'co-option' }, input,
        el('span', { class: 'co-option__body' },
          el('span', { class: 'co-radio', 'aria-hidden': 'true' }),
          el('span', { class: 'co-option__name' }, m.name, m.id === 'rmsd' ? el('span', { class: 'co-option__tag', text: 'Fastest' }) : null),
          price,
          el('span', { class: 'co-option__date' }, icon('truck'), m.text ? 'Delivery: ' : 'Expected delivery: ', el('strong', { text: C.dateText(m) }))));
    }));

    if (ready && country === 'GB') {
      freeNote.hidden = false;
      if (freeStandard) {
        freeNote.replaceChildren('You’ve unlocked ', el('strong', { text: 'Free Standard UK Delivery' }), '.');
      } else {
        freeNote.replaceChildren('Spend ', el('strong', { text: gbp.format(C.FREE_DELIVERY_THRESHOLD - t.qualifying) }),
          ' more (excluding footwear) for ', el('strong', { text: 'Free Standard UK Delivery' }), '.');
      }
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
    const t = totals();
    announce(`${t.method.name} selected. Total ${gbp.format(t.total)}.`);
  });

  /* ---------- Validation ---------- */
  const billingOn = () => !field('billing_same').checked;

  // Returns the problem with a field, or '' when it's fine. null means "don't check this one now".
  function problem(input) {
    const v = input.value.trim();
    switch (input.name) {
      case 'email': return C.emailProblem(v);
      case 'first_name': return v ? '' : 'Enter your first name';
      case 'last_name': return v ? '' : 'Enter your last name';
      case 'address1': return v ? '' : 'Enter your address';
      case 'city': return v ? '' : 'Enter your town or city';
      case 'county': return v || !input.required ? '' : `Enter your ${C.countryRules(countrySelect.value).county.toLowerCase()}`;
      case 'postcode': return C.postcodeProblem(v, countrySelect.value);
      case 'phone': return C.phoneProblem(v);
      case 'b_first_name': if (!billingOn()) return null; return v ? '' : 'Enter the first name for billing';
      case 'b_last_name': if (!billingOn()) return null; return v ? '' : 'Enter the last name for billing';
      case 'b_address1': if (!billingOn()) return null; return v ? '' : 'Enter your billing address';
      case 'b_city': if (!billingOn()) return null; return v ? '' : 'Enter your billing town or city';
      case 'b_postcode': if (!billingOn()) return null; return C.postcodeProblem(v, field('b_country').value);
      case 'terms': return input.checked ? '' : 'Tick to accept the Terms & Conditions and place your order';
      default: return null;
    }
  }

  function setError(input, message) {
    const box = input.id ? $(`#${input.id}-error`) : (input.name === 'terms' ? $('#terms-error') : null);
    const bad = Boolean(message);
    if (input.type === 'checkbox') $('[data-terms]').classList.toggle('is-invalid', bad);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (box) { box.textContent = message || ''; box.hidden = !bad; }
  }

  function check(input) {
    const message = problem(input);
    if (message === null) { setError(input, ''); return true; }
    setError(input, message);
    return message === '';
  }

  const checked = $$('input, select', form).filter((input) => problem(input) !== null || /^b_/.test(input.name));

  /* ---------- Address finder (combobox on Address line 1) ---------- */
  const finder = C.addressFinder({
    input: $('[data-lookup-input]'),
    list: $('[data-lookup-list]'),
    enabled: () => Boolean(C.countryRules(countrySelect.value).lookup),
    onPick(a) {
      field('address1').value = a.line1;
      field('address2').value = a.line2;
      field('city').value = a.city;
      field('county').value = a.county;
      field('postcode').value = a.postcode;
      ['address1', 'city', 'county', 'postcode'].forEach((name) => check(field(name)));
      renderMethods();
      announce(`Address filled in: ${a.line1}, ${a.city}, ${a.postcode}. Delivery options updated.`);
      (field('phone').value ? field('address1') : field('phone')).focus();
    },
  });

  form.addEventListener('focusout', (e) => {
    const input = e.target;
    if (!checked.includes(input) || input.type === 'checkbox') return;
    if (input.name === 'address1' && finder.owns(e.relatedTarget)) return;
    // Don't shout at an empty field the person has only tabbed through.
    if (input.value.trim() === '' && input.getAttribute('aria-invalid') !== 'true') return;
    check(input);
  });
  form.addEventListener('input', (e) => {
    const input = e.target;
    if (input.getAttribute('aria-invalid') === 'true') check(input);
    if (['postcode', 'address1'].includes(input.name)) renderMethods();
    progress();
  });
  form.addEventListener('change', (e) => {
    if (e.target.name === 'terms') check(e.target);
    progress();
  });

  /* ---------- Country ---------- */
  function applyCountry() {
    const rules = C.countryRules(countrySelect.value);
    $('[data-county-label]').textContent = rules.county;
    field('county').required = rules.countyRequired;
    $('[data-postcode-label]').textContent = rules.postcode;
    field('postcode').required = !rules.postcodeOptional;
    $('#address1-hint').hidden = !rules.lookup;
    finder.close();
    ['county', 'postcode'].forEach((name) => { if (field(name).getAttribute('aria-invalid') === 'true') check(field(name)); });
    renderMethods();
  }
  countrySelect.addEventListener('change', applyCountry);

  /* ---------- Payment ---------- */
  const panels = $$('[data-pay-panel]');
  $$('[data-pay-option]').forEach((radio) => radio.addEventListener('change', () => {
    panels.forEach((panel) => { panel.hidden = panel.dataset.payPanel !== radio.value; });
    update();
  }));

  // Billing address
  const billingSame = $('[data-billing-same]');
  const billing = $('[data-billing]');
  billingSame.addEventListener('change', () => {
    billing.hidden = billingSame.checked;
    if (billingSame.checked) $$('input', billing).forEach((input) => setError(input, ''));
    else field('b_first_name').focus();
  });

  /* ---------- Step by step ----------
     Only Contact shows at first. Each section appears once the one before it is
     filled in correctly: a valid email brings up Delivery, a complete address
     brings up Delivery Method, choosing a method brings up Payment, and a payment
     choice (plus the billing address, if it's different) brings up Place Order.
     A section stays once it has appeared, so nothing jumps away while someone
     goes back to change an earlier answer; Place Order checks everything again. */
  const stages = $$('[data-stage]', form);
  const addressNames = ['first_name', 'last_name', 'address1', 'city', 'county', 'postcode', 'phone'];
  const billingNames = ['b_first_name', 'b_last_name', 'b_address1', 'b_city', 'b_postcode'];
  const fine = (name) => !problem(field(name)); // '' (fine) or null (not needed)
  let reached = 0;

  function stageDone(stage) {
    switch (stage) {
      case 'contact': return fine('email');
      case 'delivery': return addressNames.every(fine) && methods.length > 0;
      case 'method': return Boolean(methodId);
      case 'payment': return Boolean(form.elements.payment.value) && (!billingOn() || billingNames.every(fine));
      default: return false;
    }
  }

  function progress() {
    let next = reached;
    while (next < stages.length - 1 && stageDone(stages[next].dataset.stage)) next += 1;
    if (next === reached) return;
    const shown = [];
    for (let i = reached + 1; i <= next; i += 1) {
      stages[i].hidden = false;
      stages[i].classList.add('is-revealed');
      shown.push(stages[i].querySelector('h2').textContent.trim());
    }
    reached = next;
    announce(`${shown.join(' and ')} now showing below.`);
  }

  stages.forEach((stage, i) => { if (i > 0) stage.hidden = true; });

  /* ---------- Express checkout (demo) ---------- */
  const expressMsg = $('[data-express-msg]');
  $$('[data-express]').forEach((button) => button.addEventListener('click', () => {
    expressMsg.textContent = `Preview only: the ${button.dataset.express} sheet opens here once it's connected, and fills in your delivery address for you.`;
  }));

  /* ---------- Discount code and gift card ---------- */
  const codeInput = $('#discount-code');
  const codeMsg = $('[data-code-msg]');
  $('[data-code-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const code = codeInput.value.trim().toUpperCase();
    codeMsg.className = 'code-form__msg';
    if (!code) {
      codeMsg.textContent = 'Enter a discount code.';
      codeMsg.classList.add('is-error');
      codeInput.setAttribute('aria-invalid', 'true');
      codeInput.focus();
      return;
    }
    const match = C.DEMO_CODES[code];
    if (!match) {
      codeMsg.textContent = `“${code}” isn't a valid code. Check it and try again.`;
      codeMsg.classList.add('is-error');
      codeInput.setAttribute('aria-invalid', 'true');
      return;
    }
    discount = { code, amount: match.amount };
    C.saveCart(cart, discount);
    codeInput.removeAttribute('aria-invalid');
    codeInput.value = '';
    codeMsg.textContent = `${code} applied: ${gbp.format(match.amount)} off.`;
    codeMsg.classList.add('is-success');
    renderMethods();
  });
  $('[data-code-remove]').addEventListener('click', () => {
    discount = null;
    C.saveCart(cart, discount);
    codeMsg.textContent = '';
    renderMethods();
    announce('Discount code removed.');
  });

  const giftInput = $('#gift-card');
  const giftMsg = $('[data-gift-msg]');
  $('[data-gift-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    giftMsg.className = 'code-form__msg is-error';
    giftInput.setAttribute('aria-invalid', 'true');
    giftMsg.textContent = giftInput.value.trim()
      ? 'We couldn’t find a gift card with that code. Check it and try again.'
      : 'Enter your gift card code.';
  });

  /* ---------- Phones and tablets: order summary toggle ---------- */
  const toggle = $('[data-summary-toggle]');
  const side = $('[data-summary]');
  toggle.addEventListener('click', () => {
    const open = !side.classList.contains('is-open');
    side.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    $('[data-summary-toggle-text]').textContent = open ? 'Hide Order Summary' : 'Show Order Summary';
  });

  C.phoneStatus($('[data-phone-status]'), $('[data-phone-status-text]'));

  /* ---------- MEETING DEMO: fill in demo details ---------- */
  $('[data-demo-fill]').addEventListener('click', () => {
    countrySelect.value = 'GB';
    applyCountry();
    Object.entries(C.DEMO_DETAILS).forEach(([name, value]) => { if (field(name)) field(name).value = value; });
    $$('input, select', form).forEach((input) => { if (checked.includes(input) && input.type !== 'checkbox') check(input); });
    renderMethods();
    if (!methodId && methods.length) { methodId = methods[0].id; renderMethods(); }
    announce('Demo details filled in.');
    field('terms').focus();
  });

  /* ---------- Place order ---------- */
  const formMsg = $('[data-form-msg]');
  const place = $('[data-place]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    finder.close();
    const bad = checked.filter((input) => !check(input));
    if (!methodId && methods.length) {
      methodError.textContent = 'Choose a delivery method';
      methodError.hidden = false;
      bad.push($('input[name="shipping"]', methodsList));
    } else if (!methodId) {
      // No delivery options yet means the address isn't complete; the postcode error says why.
      if (!bad.includes(field('postcode'))) bad.push(field('postcode'));
      setError(field('postcode'), C.postcodeProblem(field('postcode').value, countrySelect.value) || 'Enter your postcode to see delivery options');
    }
    if (bad.length) {
      bad.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      formMsg.hidden = false;
      formMsg.textContent = bad.length === 1 ? 'Please check the highlighted field above.' : `Please check the ${bad.length} highlighted fields above.`;
      bad[0].focus();
      return;
    }
    formMsg.hidden = true;

    // Hand-off: send the order and payment to the platform here, then show the confirmation
    // (or redirect to PayPal / Klarna and show it when they return).
    place.setAttribute('aria-busy', 'true');
    placeLabel.textContent = 'Placing Your Order…';
    setTimeout(showConfirmation, 1200);
  });

  function showConfirmation() {
    const t = totals();
    const pay = form.elements.payment.value;
    const address = [
      `${field('first_name').value.trim()} ${field('last_name').value.trim()}`,
      field('company').value.trim(),
      field('address1').value.trim(),
      field('address2').value.trim(),
      `${field('city').value.trim()}${field('county').value.trim() ? `, ${field('county').value.trim()}` : ''}`,
      field('postcode').value.trim().toUpperCase(),
      countrySelect.options[countrySelect.selectedIndex].text,
    ].filter(Boolean);

    $('[data-done-number]').textContent = C.orderNumber();
    $('[data-done-name]').textContent = `, ${field('first_name').value.trim()}`;
    $('[data-done-email]').textContent = field('email').value.trim();
    $('[data-done-address]').replaceChildren(...address.flatMap((line, i) => (i ? [el('br'), line] : [line])));
    $('[data-done-method]').replaceChildren(
      el('strong', { text: t.method.name }), ` (${t.delivery === 0 ? 'Free' : gbp.format(t.delivery)})`, el('br'),
      `${t.method.text ? 'Delivery' : 'Expected'}: ${C.dateText(t.method)}`);
    $('[data-done-payment]').textContent = pay === 'paypal' ? `PayPal · ${gbp.format(t.total)}`
      : pay === 'klarna' ? `Klarna, Pay in 3 · ${gbp.format(t.total)}`
      : `Card · ${gbp.format(t.total)}`; // Hand-off: the card provider can return the card type and last 4 digits

    form.hidden = true;
    page.classList.add('is-done');
    const done = $('[data-done]');
    done.hidden = false;
    document.title = 'Order Confirmed | Blue Banana';
    $('[data-co-title]').textContent = 'Order confirmed';

    // The cart is now empty; the header link goes back to the shop.
    $('.co-header__back').href = 'index.html';
    $('.co-header__back-label').textContent = 'Continue Shopping';
    $('.co-header__back-sr').textContent = 'Continue shopping';
    C.clearCart();

    window.scrollTo(0, 0);
    done.focus();
  }

  applyCountry();
})();
