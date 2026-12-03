/* Blue Banana checkout (checkout.html)
   One-page checkout: express buttons, contact, delivery address with address
   finder, delivery methods with dates, payment (card, PayPal, Klarna), billing
   address, terms, order summary with discount code / gift card, the "Phone
   Lines Open" box, and the order confirmation.
   No payment is taken: Place Order shows the confirmation after a short pause. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const page = $('[data-checkout]');
  if (!page) return;

  /* ---------- Settings ----------
     Hand-off: the same delivery rules as js/cart.js. Confirm them with the business. */
  const FREE_DELIVERY_THRESHOLD = 50;      // £, standard UK delivery
  const FREE_DELIVERY_EXCLUDES_FOOTWEAR = true;
  const DISPATCH_CUTOFF_HOUR = 14;         // weekday orders before 2pm go out the same day
  const STORAGE_KEY = 'bb-cart';           // written by js/cart.js

  /* Delivery methods. UK names and prices are from the live checkout (3 Dec 2026).
     `days` is [earliest, latest] delivery days after dispatch; `saturday` says whether
     Saturday counts as a delivery day.
     Hand-off: the international methods and prices are DEMO placeholders. Take every
     method, price and date from the platform's shipping rules. */
  const SHIPPING = {
    GB: [
      { id: 'rm48', name: 'Royal Mail 48 Tracked', price: 4.99, days: [2, 3], saturday: true, standard: true },
      { id: 'rm24', name: 'Royal Mail 24 Tracked', price: 5.99, days: [1, 2], saturday: true },
      { id: 'rmsd', name: 'Royal Mail Special Next Day Delivery by 1pm', price: 19.99, days: [1, 1], saturday: false },
    ],
    EU: [
      { id: 'intl-tracked', name: 'International Tracked', price: 12.99, text: '3 to 5 working days', demo: true },
    ],
    WORLD: [
      { id: 'intl-tracked', name: 'International Tracked', price: 16.99, text: '5 to 10 working days', demo: true },
    ],
  };
  const EU = ['IE', 'FR', 'DE', 'IT', 'ES', 'NL'];

  /* Labels and rules that change with the country */
  const COUNTRY = {
    GB: { county: 'County (optional)', countyRequired: false, postcode: 'Postcode', lookup: true },
    IE: { county: 'County', countyRequired: true, postcode: 'Eircode (optional)', postcodeOptional: true },
    US: { county: 'State', countyRequired: true, postcode: 'ZIP code' },
    CA: { county: 'Province', countyRequired: true, postcode: 'Postal code' },
    AU: { county: 'State / Territory', countyRequired: true, postcode: 'Postcode' },
  };
  const countryRules = (code) => COUNTRY[code] || { county: 'Region (optional)', countyRequired: false, postcode: 'Postcode' };

  /* DEMO DATA: the same four items as the cart page, used when the cart page
     hasn't saved a cart in this tab. Replace with the platform's checkout API. */
  const DEMO_CART = [
    { id: 'killstar-chapel-iris-dress', name: 'Killstar Chapel Iris Dress (Black)', variant: 'Size: S', price: 67.99, qty: 1 },
    { id: 'dr-martens-vegan-1460-black-boots', name: 'Dr Martens Vegan 1460 Boots (Black Felix Rub Off)', variant: 'Size: UK 6', price: 124.99, was: 127.99, qty: 1, footwear: true },
    { id: 'plasma-gold-hinged-segment-ring', name: 'Blue Banana Plasma Gold 1.2mm Hinged Segment Ring (Gold)', variant: 'Gauge: 1.2mm', price: 5.99, was: 8.99, qty: 1 },
    { id: 'pro-pierce-ultimate-advanced-aftercare-solution', name: 'Pro Pierce Ultimate Advanced Aftercare Solution', variant: 'Size: 100ml', price: 7.99, qty: 1 },
  ];
  const DEMO_CODES = { DRMARTENS10: { amount: 10 } };

  /* DEMO address finder results. Hand-off: connect the UK address lookup the live
     checkout uses. The demo only knows the Blue Banana head office. */
  const DEMO_ADDRESSES = [
    { line1: 'Prince Albert House, Quimperle Way', line2: 'Liskeard Business Park', city: 'Liskeard', county: 'Cornwall', postcode: 'PL14 3US' },
  ];

  /* MEETING DEMO: details for the "Fill In Demo Details" button. Remove before go-live.
     4111 1111 1111 1111 is the standard Visa test number. */
  const DEMO_DETAILS = {
    email: 'alex.morgan@example.com', first_name: 'Alex', last_name: 'Morgan',
    address1: 'Prince Albert House, Quimperle Way', address2: 'Liskeard Business Park',
    city: 'Liskeard', county: 'Cornwall', postcode: 'PL14 3US', phone: '01234 567890',
    card_number: '4111 1111 1111 1111', card_expiry: '12 / 29', card_cvc: '123', card_name: 'Alex Morgan',
  };

  const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
  const shortDay = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  const imageFor = (id) => `images/products/${id}-480.jpg`;

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (value === false || value == null) return;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else node.setAttribute(key, value === true ? '' : value);
    });
    node.append(...children.filter((child) => child != null));
    return node;
  }
  const icon = (name, cls = 'icon') => {
    const span = document.createElement('span');
    span.innerHTML = `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
    return span.firstChild;
  };

  const announcer = $('[data-announce]');
  function announce(message) {
    announcer.textContent = '';
    setTimeout(() => { announcer.textContent = message; }, 50);
  }

  /* ---------- State ---------- */
  function loadCart() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.items)) return saved;
    } catch (e) { /* storage blocked: use the demo cart */ }
    return { items: DEMO_CART.map((item) => ({ ...item })), discount: null };
  }
  function saveCart() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ items: cart, discount })); } catch (e) { /* ignore */ }
  }

  const loaded = loadCart();
  const cart = loaded.items;
  let discount = loaded.discount || null;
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
        item.footwear && FREE_DELIVERY_EXCLUDES_FOOTWEAR ? el('p', { class: 'co-item__note', text: 'Doesn’t count towards free delivery' }) : null),
      price));
  });

  /* ---------- Delivery dates ---------- */
  const isWeekday = (d) => d.getDay() >= 1 && d.getDay() <= 5;
  function dispatchDay(now) {
    const day = new Date(now);
    if (!(isWeekday(day) && day.getHours() < DISPATCH_CUTOFF_HOUR)) {
      do day.setDate(day.getDate() + 1); while (!isWeekday(day));
    }
    return day;
  }
  // Hand-off: bank holidays aren't handled; the platform should supply delivery dates.
  function addDeliveryDays(from, count, saturday) {
    const day = new Date(from);
    let left = count;
    while (left > 0) {
      day.setDate(day.getDate() + 1);
      const dow = day.getDay();
      if (dow !== 0 && (saturday || dow !== 6)) left -= 1;
    }
    return day;
  }
  function dateText(method) {
    if (method.text) return method.text;
    const sent = dispatchDay(new Date());
    const first = addDeliveryDays(sent, method.days[0], method.saturday);
    const last = addDeliveryDays(sent, method.days[1], method.saturday);
    return first.getTime() === last.getTime() ? shortDay.format(first) : `${shortDay.format(first)} – ${shortDay.format(last)}`;
  }

  /* ---------- Money ---------- */
  function totals() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
    const saving = cart.reduce((sum, item) => sum + (item.was ? item.qty * (item.was - item.price) : 0), 0);
    const qualifying = cart
      .filter((item) => !(FREE_DELIVERY_EXCLUDES_FOOTWEAR && item.footwear))
      .reduce((sum, item) => sum + item.qty * item.price, 0);
    const off = discount ? Math.min(discount.amount, subtotal) : 0;
    const method = methods.find((m) => m.id === methodId) || null;
    const delivery = method ? method.cost : null;
    const total = subtotal - off + (delivery || 0);
    return { count, subtotal, saving, qualifying, off, method, delivery, total };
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
    const deliveryText = t.method ? (t.delivery === 0 ? 'Free' : gbp.format(t.delivery)) : 'Enter address';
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
      : `Pay ${gbp.format(t.total)} Securely`;
  }

  /* ---------- Delivery methods ---------- */
  const methodsBox = $('[data-methods]');
  const methodsList = $('[data-methods-list]');
  const methodsEmpty = $('[data-methods-empty]');
  const freeNote = $('[data-free-note]');

  function renderMethods() {
    const country = countrySelect.value;
    const ready = postcodeProblem(field('postcode').value, country) === '' && field('postcode').value.trim() !== ''
      || (countryRules(country).postcodeOptional && field('address1').value.trim() !== '');
    const t = totals();
    const freeStandard = country === 'GB' && t.qualifying >= FREE_DELIVERY_THRESHOLD;

    const list = country === 'GB' ? SHIPPING.GB : EU.includes(country) ? SHIPPING.EU : SHIPPING.WORLD;
    methods = ready ? list.map((m) => ({ ...m, cost: m.standard && freeStandard ? 0 : m.price })) : [];

    methodsEmpty.hidden = ready;
    methodsBox.hidden = !ready;
    if (!methods.some((m) => m.id === methodId)) methodId = methods.length ? methods[0].id : null;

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
          el('span', { class: 'co-option__date' }, icon('truck'), m.text ? 'Delivery: ' : 'Expected delivery: ', el('strong', { text: dateText(m) }))));
    }));

    if (ready && country === 'GB') {
      freeNote.hidden = false;
      if (freeStandard) {
        freeNote.replaceChildren('You’ve unlocked ', el('strong', { text: 'Free Standard UK Delivery' }), '.');
      } else {
        freeNote.replaceChildren('Spend ', el('strong', { text: gbp.format(FREE_DELIVERY_THRESHOLD - t.qualifying) }),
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
    update();
    const t = totals();
    announce(`${t.method.name} selected. Total ${gbp.format(t.total)}.`);
  });

  /* ---------- Country ---------- */
  function applyCountry() {
    const code = countrySelect.value;
    const rules = countryRules(code);
    $('[data-county-label]').textContent = rules.county;
    field('county').required = rules.countyRequired;
    $('[data-postcode-label]').textContent = rules.postcode;
    field('postcode').required = !rules.postcodeOptional;
    $('#address1-hint').hidden = !rules.lookup;
    closeLookup();
    ['county', 'postcode'].forEach((name) => { if (field(name).getAttribute('aria-invalid') === 'true') check(field(name)); });
    renderMethods();
  }
  countrySelect.addEventListener('change', applyCountry);

  /* ---------- Validation ---------- */
  const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
  function postcodeProblem(value, country) {
    const v = value.trim();
    const rules = countryRules(country);
    if (!v) return rules.postcodeOptional ? '' : `Enter your ${rules.postcode.toLowerCase()}`;
    if (country === 'GB' && !UK_POSTCODE.test(v)) return 'Enter a real UK postcode, like PL14 3US';
    if (country === 'US' && !/^\d{5}(-\d{4})?$/.test(v)) return 'Enter a 5-digit ZIP code';
    if (v.length < 3) return `Enter your ${rules.postcode.toLowerCase()}`;
    return '';
  }

  const digits = (v) => v.replace(/\D/g, '');
  function cardBrand(number) {
    const n = digits(number);
    if (/^3[47]/.test(n)) return 'American Express';
    if (/^4/.test(n)) return 'Visa';
    if (/^(5[1-5]|2[2-7])/.test(n)) return 'Mastercard';
    if (/^(50|5[6-9]|6)/.test(n)) return 'Maestro';
    return 'Card';
  }
  function luhn(number) {
    let sum = 0;
    let double = false;
    for (let i = number.length - 1; i >= 0; i -= 1) {
      let d = Number(number[i]);
      if (double) { d *= 2; if (d > 9) d -= 9; }
      sum += d;
      double = !double;
    }
    return sum % 10 === 0;
  }

  const billingOn = () => !field('billing_same').checked;
  const cardOn = () => form.elements.payment.value === 'card';

  // Returns the problem with a field, or '' when it's fine. null means "don't check this one now".
  function problem(input) {
    const v = input.value.trim();
    switch (input.name) {
      case 'email':
        if (!v) return 'Enter your email address';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address like name@example.com';
      case 'first_name': return v ? '' : 'Enter your first name';
      case 'last_name': return v ? '' : 'Enter your last name';
      case 'address1': return v ? '' : 'Enter your address';
      case 'city': return v ? '' : 'Enter your town or city';
      case 'county': return v || !input.required ? '' : `Enter your ${countryRules(countrySelect.value).county.toLowerCase()}`;
      case 'postcode': return postcodeProblem(v, countrySelect.value);
      case 'phone': {
        const n = digits(v).length;
        if (!v) return 'Enter your phone number';
        return n >= 10 && n <= 15 ? '' : 'Enter a phone number, like 07700 900123';
      }
      case 'card_number': {
        if (!cardOn()) return null;
        const n = digits(v);
        if (!n) return 'Enter your card number';
        return n.length >= 13 && n.length <= 19 && luhn(n) ? '' : 'Check your card number';
      }
      case 'card_expiry': {
        if (!cardOn()) return null;
        const m = v.match(/^(\d{2})\s*\/\s*(\d{2})$/);
        if (!m) return 'Enter the expiry date as MM / YY';
        const month = Number(m[1]);
        const year = 2000 + Number(m[2]);
        if (month < 1 || month > 12) return 'Enter a month from 01 to 12';
        const now = new Date();
        return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1) ? '' : 'This card has expired';
      }
      case 'card_cvc': {
        if (!cardOn()) return null;
        const need = cardBrand(field('card_number').value) === 'American Express' ? 4 : 3;
        return digits(v).length === need ? '' : `Enter the ${need}-digit security code`;
      }
      case 'card_name': if (!cardOn()) return null; return v ? '' : 'Enter the name on your card';
      case 'b_first_name': if (!billingOn()) return null; return v ? '' : 'Enter the first name for billing';
      case 'b_last_name': if (!billingOn()) return null; return v ? '' : 'Enter the last name for billing';
      case 'b_address1': if (!billingOn()) return null; return v ? '' : 'Enter your billing address';
      case 'b_city': if (!billingOn()) return null; return v ? '' : 'Enter your billing town or city';
      case 'b_postcode': if (!billingOn()) return null; return postcodeProblem(v, field('b_country').value);
      case 'terms': return input.checked ? '' : 'Tick to accept the Terms & Conditions and place your order';
      default: return null;
    }
  }

  function setError(input, message) {
    const box = $(`#${input.id}-error`) || (input.name === 'terms' ? $('#terms-error') : null);
    const bad = Boolean(message);
    if (input.type === 'checkbox') $('[data-terms]').classList.toggle('is-invalid', bad);
    else input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (input.type === 'checkbox') input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    if (box) { box.textContent = message || ''; box.hidden = !bad; }
  }

  function check(input) {
    const message = problem(input);
    if (message === null) { setError(input, ''); return true; }
    setError(input, message);
    return message === '';
  }

  const checked = $$('input, select', form).filter((input) => problem(input) !== null || /^(card_|b_)/.test(input.name));

  form.addEventListener('focusout', (e) => {
    const input = e.target;
    if (!checked.includes(input) || input.type === 'checkbox') return;
    if (input.name === 'address1' && lookupList.contains(e.relatedTarget)) return;
    // Don't shout at an empty field the person has only tabbed through.
    if (input.value.trim() === '' && input.getAttribute('aria-invalid') !== 'true') return;
    check(input);
  });
  form.addEventListener('input', (e) => {
    const input = e.target;
    if (input.getAttribute('aria-invalid') === 'true') check(input);
    if (['postcode', 'address1'].includes(input.name)) renderMethods();
  });
  form.addEventListener('change', (e) => {
    if (e.target.name === 'terms') check(e.target);
  });

  /* ---------- Address finder (combobox on Address line 1) ---------- */
  const lookupInput = $('[data-lookup-input]');
  const lookupList = $('[data-lookup-list]');
  let lookupResults = [];
  let activeIndex = -1;
  const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

  function closeLookup() {
    lookupList.hidden = true;
    lookupInput.setAttribute('aria-expanded', 'false');
    lookupInput.removeAttribute('aria-activedescendant');
    activeIndex = -1;
  }

  function openLookup() {
    const q = squash(lookupInput.value);
    if (!countryRules(countrySelect.value).lookup || q.length < 3) { closeLookup(); return; }
    lookupResults = DEMO_ADDRESSES.filter((a) => squash(`${a.line1} ${a.line2} ${a.city} ${a.postcode}`).includes(q)
      || squash(a.postcode).startsWith(q));
    if (!lookupResults.length && !/\d/.test(q)) { closeLookup(); return; }

    lookupList.replaceChildren(...(lookupResults.length ? lookupResults.map((a, i) => el('li', {
      id: `address-option-${i}`, role: 'option', 'aria-selected': 'false', 'data-index': String(i),
    }, icon('pin'), el('span', {}, el('strong', { text: a.line1 }), el('span', { text: `${a.line2}, ${a.city}, ${a.postcode}` }))))
      : [el('li', { class: 'co-lookup__none', role: 'option', 'aria-disabled': 'true', 'aria-selected': 'false' },
        'No matches in the demo address list. Try PL14 3US, or carry on typing your address.')]));
    lookupList.hidden = false;
    lookupInput.setAttribute('aria-expanded', 'true');
    activeIndex = -1;
  }

  function highlight(index) {
    const options = $$('[role="option"][data-index]', lookupList);
    if (!options.length) return;
    activeIndex = (index + options.length) % options.length;
    options.forEach((o, i) => o.setAttribute('aria-selected', String(i === activeIndex)));
    lookupInput.setAttribute('aria-activedescendant', options[activeIndex].id);
    options[activeIndex].scrollIntoView({ block: 'nearest' });
  }

  function pickAddress(index) {
    const a = lookupResults[index];
    if (!a) return;
    field('address1').value = a.line1;
    field('address2').value = a.line2;
    field('city').value = a.city;
    field('county').value = a.county;
    field('postcode').value = a.postcode;
    closeLookup();
    ['address1', 'city', 'county', 'postcode'].forEach((name) => check(field(name)));
    renderMethods();
    announce(`Address filled in: ${a.line1}, ${a.city}, ${a.postcode}. Delivery options updated.`);
    field('phone').value ? lookupInput.focus() : field('phone').focus();
  }

  lookupInput.addEventListener('input', openLookup);
  lookupInput.addEventListener('keydown', (e) => {
    if (lookupList.hidden) {
      if (e.key === 'ArrowDown') { openLookup(); highlight(0); e.preventDefault(); }
      return;
    }
    if (e.key === 'ArrowDown') { highlight(activeIndex + 1); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { highlight(activeIndex - 1); e.preventDefault(); }
    else if (e.key === 'Enter' && activeIndex > -1) { pickAddress(activeIndex); e.preventDefault(); }
    else if (e.key === 'Escape') { closeLookup(); e.preventDefault(); }
  });
  lookupInput.addEventListener('blur', () => setTimeout(closeLookup, 150));
  // mousedown, so the pick happens before the input's blur closes the list
  lookupList.addEventListener('mousedown', (e) => {
    const option = e.target.closest('[data-index]');
    if (!option) return;
    e.preventDefault();
    pickAddress(Number(option.dataset.index));
  });

  /* ---------- Payment ---------- */
  const panels = $$('[data-pay-panel]');
  $$('[data-pay-option]').forEach((radio) => radio.addEventListener('change', () => {
    panels.forEach((panel) => { panel.hidden = panel.dataset.payPanel !== radio.value; });
    if (radio.value !== 'card') $$('[data-pay-panel="card"] input').forEach((input) => setError(input, ''));
    update();
  }));

  // Card number in groups (4-6-5 for Amex), expiry as MM / YY
  const cardNumber = $('[data-card-number]');
  cardNumber.addEventListener('input', () => {
    const n = digits(cardNumber.value).slice(0, 19);
    const groups = cardBrand(n) === 'American Express' ? [4, 6, 5] : [4, 4, 4, 4, 3];
    const parts = [];
    let at = 0;
    groups.forEach((size) => { if (at < n.length) { parts.push(n.slice(at, at + size)); at += size; } });
    cardNumber.value = parts.join(' ');
  });
  const cardExpiry = $('[data-card-expiry]');
  cardExpiry.addEventListener('input', (e) => {
    let n = digits(cardExpiry.value).slice(0, 4);
    if (n.length === 1 && Number(n) > 1) n = `0${n}`;
    const deleting = e.inputType && e.inputType.startsWith('delete');
    cardExpiry.value = n.length > 2 || (n.length === 2 && !deleting) ? `${n.slice(0, 2)} / ${n.slice(2)}` : n;
  });
  $('[data-card-cvc]').addEventListener('input', (e) => { e.target.value = digits(e.target.value).slice(0, 4); });

  // Billing address
  const billingSame = $('[data-billing-same]');
  const billing = $('[data-billing]');
  billingSame.addEventListener('change', () => {
    billing.hidden = billingSame.checked;
    if (billingSame.checked) $$('input', billing).forEach((input) => setError(input, ''));
    else field('b_first_name').focus();
  });

  /* ---------- Express checkout (demo) ---------- */
  const expressMsg = $('[data-express-msg]');
  $$('[data-express]').forEach((button) => button.addEventListener('click', () => {
    expressMsg.textContent = `Preview only: the ${button.dataset.express} sheet opens here once it's connected, and fills in your delivery address for you.`;
  }));

  /* ---------- Discount code and gift card ---------- */
  const codeForm = $('[data-code-form]');
  const codeInput = $('#discount-code');
  const codeMsg = $('[data-code-msg]');
  codeForm.addEventListener('submit', (e) => {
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
    const match = DEMO_CODES[code];
    if (!match) {
      codeMsg.textContent = `“${code}” isn't a valid code. Check it and try again.`;
      codeMsg.classList.add('is-error');
      codeInput.setAttribute('aria-invalid', 'true');
      return;
    }
    discount = { code, amount: match.amount };
    saveCart();
    codeInput.removeAttribute('aria-invalid');
    codeInput.value = '';
    codeMsg.textContent = `${code} applied: ${gbp.format(match.amount)} off.`;
    codeMsg.classList.add('is-success');
    renderMethods();
  });
  $('[data-code-remove]').addEventListener('click', () => {
    discount = null;
    saveCart();
    codeMsg.textContent = '';
    renderMethods();
    announce('Discount code removed.');
  });

  const giftForm = $('[data-gift-form]');
  const giftInput = $('#gift-card');
  const giftMsg = $('[data-gift-msg]');
  giftForm.addEventListener('submit', (e) => {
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

  /* ---------- Phone lines: open or closed right now (UK time) ---------- */
  (function phoneStatus() {
    const status = $('[data-phone-status]');
    const text = $('[data-phone-status-text]');
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const minutes = Number(parts.hour) * 60 + Number(parts.minute);
    const weekday = !['Sat', 'Sun'].includes(parts.weekday);
    const open = weekday && minutes >= 8 * 60 + 30 && minutes < 16 * 60 + 30;
    status.classList.toggle('is-open', open);
    if (open) { text.textContent = 'Phone Lines Open'; return; }
    const reopen = weekday && minutes < 8 * 60 + 30 ? 'today' : (parts.weekday === 'Fri' || !weekday ? 'Monday' : 'tomorrow');
    text.textContent = `Phone Lines Closed · Open ${reopen} at 08:30`;
  })();

  /* ---------- MEETING DEMO: fill in demo details ---------- */
  $('[data-demo-fill]').addEventListener('click', () => {
    countrySelect.value = 'GB';
    applyCountry();
    Object.entries(DEMO_DETAILS).forEach(([name, value]) => { if (field(name)) field(name).value = value; });
    $$('input, select', form).forEach((input) => { if (checked.includes(input) && input.type !== 'checkbox') check(input); });
    renderMethods();
    announce('Demo details filled in.');
    field('terms').focus();
  });

  /* ---------- Place order ---------- */
  const formMsg = $('[data-form-msg]');
  const place = $('[data-place]');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    closeLookup();
    const bad = checked.filter((input) => !check(input));
    if (!methodId) {
      // No delivery options yet means the address isn't complete; the postcode error says why.
      if (!bad.includes(field('postcode'))) bad.push(field('postcode'));
      setError(field('postcode'), postcodeProblem(field('postcode').value, countrySelect.value) || 'Enter your postcode to see delivery options');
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
    const number = `BB${String(Math.floor(1000000 + Math.random() * 9000000))}`;
    const address = [
      `${field('first_name').value.trim()} ${field('last_name').value.trim()}`,
      field('company').value.trim(),
      field('address1').value.trim(),
      field('address2').value.trim(),
      `${field('city').value.trim()}${field('county').value.trim() ? `, ${field('county').value.trim()}` : ''}`,
      field('postcode').value.trim().toUpperCase(),
      countrySelect.options[countrySelect.selectedIndex].text,
    ].filter(Boolean);

    $('[data-done-number]').textContent = number;
    $('[data-done-name]').textContent = `, ${field('first_name').value.trim()}`;
    $('[data-done-email]').textContent = field('email').value.trim();
    $('[data-done-address]').replaceChildren(...address.flatMap((line, i) => (i ? [el('br'), line] : [line])));
    $('[data-done-method]').replaceChildren(
      el('strong', { text: t.method.name }), ` (${t.delivery === 0 ? 'Free' : gbp.format(t.delivery)})`, el('br'),
      `${t.method.text ? 'Delivery' : 'Expected'}: ${dateText(t.method)}`);
    $('[data-done-payment]').textContent = pay === 'paypal' ? `PayPal · ${gbp.format(t.total)}`
      : pay === 'klarna' ? `Klarna, Pay in 3 · ${gbp.format(t.total)}`
      : `${cardBrand(field('card_number').value)} ending ${digits(field('card_number').value).slice(-4)} · ${gbp.format(t.total)}`;

    form.hidden = true;
    page.classList.add('is-done');
    const done = $('[data-done]');
    done.hidden = false;
    document.title = 'Order Confirmed | Blue Banana';
    $('[data-co-title]').textContent = 'Order confirmed';

    // The cart is now empty; the header link goes back to the shop.
    const back = $('.co-header__back');
    back.href = 'index.html';
    $('.co-header__back-label').textContent = 'Continue Shopping';
    $('.co-header__back-sr').textContent = 'Continue shopping';
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }

    window.scrollTo(0, 0);
    done.focus();
  }

  applyCountry();
})();
