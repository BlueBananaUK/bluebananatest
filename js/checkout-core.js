/* Blue Banana checkout: shared rules and helpers
   Used by both checkout versions: the One Step checkout (checkout.html,
   js/checkout.js) and the Multi-step checkout (checkout-steps.html,
   js/checkout-steps.js). Delivery rules, demo data and checks live here once,
   so the two versions always agree.
   Load this before the page's own checkout script. */
window.BBCheckout = (() => {
  'use strict';

  /* ---------- Settings ----------
     Hand-off: the same delivery rules as js/cart.js. Confirm them with the business. */
  const FREE_DELIVERY_THRESHOLD = 50;      // £, standard UK delivery
  const FREE_DELIVERY_EXCLUDES_FOOTWEAR = true;
  const DISPATCH_CUTOFF_HOUR = 14;         // weekday orders before 2pm go out the same day
  const STORAGE_KEY = 'bb-cart';           // written by js/cart.js
  const VERSION_KEY = 'bb-checkout-version'; // PREVIEW ONLY: which checkout the cart's buttons open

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
  const methodsFor = (country) => (country === 'GB' ? SHIPPING.GB : EU.includes(country) ? SHIPPING.EU : SHIPPING.WORLD);

  /* Labels and rules that change with the country (One Step checkout) */
  const COUNTRY = {
    GB: { county: 'County (optional)', countyRequired: false, postcode: 'Postcode', lookup: true },
    IE: { county: 'County', countyRequired: true, postcode: 'Eircode (optional)', postcodeOptional: true },
    US: { county: 'State', countyRequired: true, postcode: 'ZIP code' },
    CA: { county: 'Province', countyRequired: true, postcode: 'Postal code' },
    AU: { county: 'State / Territory', countyRequired: true, postcode: 'Postcode' },
  };
  const countryRules = (code) => COUNTRY[code] || { county: 'Region (optional)', countyRequired: false, postcode: 'Postcode' };

  /* Province lists for the Multi-step checkout's Province select (the live checkout's
     required "Province" dropdown). Countries without a list get a free-text Region field.
     Hand-off: use the platform's own province list so the values match Sylius. */
  const PROVINCES = {
    GB: {
      England: ['Bedfordshire', 'Berkshire', 'Bristol', 'Buckinghamshire', 'Cambridgeshire', 'Cheshire', 'City of London', 'Cornwall', 'Cumbria', 'Derbyshire', 'Devon', 'Dorset', 'Durham', 'East Riding of Yorkshire', 'East Sussex', 'Essex', 'Gloucestershire', 'Greater London', 'Greater Manchester', 'Hampshire', 'Herefordshire', 'Hertfordshire', 'Isle of Wight', 'Kent', 'Lancashire', 'Leicestershire', 'Lincolnshire', 'Merseyside', 'Norfolk', 'North Yorkshire', 'Northamptonshire', 'Northumberland', 'Nottinghamshire', 'Oxfordshire', 'Rutland', 'Shropshire', 'Somerset', 'South Yorkshire', 'Staffordshire', 'Suffolk', 'Surrey', 'Tyne and Wear', 'Warwickshire', 'West Midlands', 'West Sussex', 'West Yorkshire', 'Wiltshire', 'Worcestershire'],
      Scotland: ['Aberdeen City', 'Aberdeenshire', 'Angus', 'Argyll and Bute', 'City of Edinburgh', 'Clackmannanshire', 'Dumfries and Galloway', 'Dundee City', 'East Ayrshire', 'East Dunbartonshire', 'East Lothian', 'East Renfrewshire', 'Falkirk', 'Fife', 'Glasgow City', 'Highland', 'Inverclyde', 'Midlothian', 'Moray', 'Na h-Eileanan Siar', 'North Ayrshire', 'North Lanarkshire', 'Orkney Islands', 'Perth and Kinross', 'Renfrewshire', 'Scottish Borders', 'Shetland Islands', 'South Ayrshire', 'South Lanarkshire', 'Stirling', 'West Dunbartonshire', 'West Lothian'],
      Wales: ['Blaenau Gwent', 'Bridgend', 'Caerphilly', 'Cardiff', 'Carmarthenshire', 'Ceredigion', 'Conwy', 'Denbighshire', 'Flintshire', 'Gwynedd', 'Isle of Anglesey', 'Merthyr Tydfil', 'Monmouthshire', 'Neath Port Talbot', 'Newport', 'Pembrokeshire', 'Powys', 'Rhondda Cynon Taf', 'Swansea', 'Torfaen', 'Vale of Glamorgan', 'Wrexham'],
      'Northern Ireland': ['Antrim', 'Armagh', 'Down', 'Fermanagh', 'Londonderry', 'Tyrone'],
    },
    IE: ['Carlow', 'Cavan', 'Clare', 'Cork', 'Donegal', 'Dublin', 'Galway', 'Kerry', 'Kildare', 'Kilkenny', 'Laois', 'Leitrim', 'Limerick', 'Longford', 'Louth', 'Mayo', 'Meath', 'Monaghan', 'Offaly', 'Roscommon', 'Sligo', 'Tipperary', 'Waterford', 'Westmeath', 'Wexford', 'Wicklow'],
    US: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'],
    CA: ['Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador', 'Northwest Territories', 'Nova Scotia', 'Nunavut', 'Ontario', 'Prince Edward Island', 'Quebec', 'Saskatchewan', 'Yukon'],
    AU: ['Australian Capital Territory', 'New South Wales', 'Northern Territory', 'Queensland', 'South Australia', 'Tasmania', 'Victoria', 'Western Australia'],
  };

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

  /* MEETING DEMO: details for the "Fill In Demo Details" buttons. Remove before go-live.
     4111 1111 1111 1111 is the standard Visa test number. */
  const DEMO_DETAILS = {
    email: 'alex.morgan@example.com', first_name: 'Alex', last_name: 'Morgan',
    address1: 'Prince Albert House, Quimperle Way', address2: 'Liskeard Business Park',
    city: 'Liskeard', county: 'Cornwall', postcode: 'PL14 3US', phone: '01234 567890',
    card_number: '4111 1111 1111 1111', card_expiry: '12 / 29', card_cvc: '123', card_name: 'Alex Morgan',
  };

  /* ---------- Small helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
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
  function icon(name, cls = 'icon') {
    const span = document.createElement('span');
    span.innerHTML = `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
    return span.firstChild;
  }
  function announcer(node) {
    return (message) => {
      node.textContent = '';
      setTimeout(() => { node.textContent = message; }, 50);
    };
  }

  /* ---------- Cart ---------- */
  function loadCart() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.items)) return { items: saved.items, discount: saved.discount || null };
    } catch (e) { /* storage blocked: use the demo cart */ }
    return { items: DEMO_CART.map((item) => ({ ...item })), discount: null };
  }
  function saveCart(items, discount) {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ items, discount })); } catch (e) { /* ignore */ }
  }
  function clearCart() {
    try { sessionStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  }
  function cartTotals(items, discount) {
    const count = items.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
    const saving = items.reduce((sum, item) => sum + (item.was ? item.qty * (item.was - item.price) : 0), 0);
    const qualifying = items
      .filter((item) => !(FREE_DELIVERY_EXCLUDES_FOOTWEAR && item.footwear))
      .reduce((sum, item) => sum + item.qty * item.price, 0);
    const off = discount ? Math.min(discount.amount, subtotal) : 0;
    return { count, subtotal, saving, qualifying, off, freeStandard: qualifying >= FREE_DELIVERY_THRESHOLD };
  }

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
  const SHORT_DATE = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
  const LONG_DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  // style 'short': "Sat 5 Dec – Mon 7 Dec" (One Step). style 'long': "5 December 2026 - 7 December 2026" (live wording).
  function dateText(method, style = 'short') {
    if (method.text) return method.text;
    const fmt = style === 'long' ? LONG_DATE : SHORT_DATE;
    const sent = dispatchDay(new Date());
    const first = addDeliveryDays(sent, method.days[0], method.saturday);
    const last = addDeliveryDays(sent, method.days[1], method.saturday);
    if (first.getTime() === last.getTime()) return fmt.format(first);
    return style === 'long' ? `${fmt.format(first)} - ${fmt.format(last)}` : `${fmt.format(first)} – ${fmt.format(last)}`;
  }

  /* ---------- Checks ---------- */
  const UK_POSTCODE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
  function postcodeProblem(value, country) {
    const v = value.trim();
    const rules = countryRules(country);
    if (!v) return rules.postcodeOptional ? '' : `Enter your ${rules.postcode.toLowerCase().replace(' (optional)', '')}`;
    if (country === 'GB' && !UK_POSTCODE.test(v)) return 'Enter a real UK postcode, like PL14 3US';
    if (country === 'US' && !/^\d{5}(-\d{4})?$/.test(v)) return 'Enter a 5-digit ZIP code';
    if (v.length < 3) return `Enter your ${rules.postcode.toLowerCase().replace(' (optional)', '')}`;
    return '';
  }
  function emailProblem(value) {
    const v = value.trim();
    if (!v) return 'Enter your email address';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address like name@example.com';
  }
  const digits = (v) => v.replace(/\D/g, '');
  function phoneProblem(value) {
    const v = value.trim();
    if (!v) return 'Enter your phone number';
    const n = digits(v).length;
    return n >= 10 && n <= 15 ? '' : 'Enter a phone number, like 07700 900123';
  }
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

  /* ---------- Address finder (combobox) ----------
     opts: input, list, enabled() -> bool, onPick(address) */
  function addressFinder({ input, list, enabled = () => true, onPick }) {
    let results = [];
    let active = -1;
    const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const idBase = `${list.id || 'address-results'}-option`;

    function close() {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
    }
    function open() {
      const q = squash(input.value);
      if (!enabled() || q.length < 3) { close(); return; }
      results = DEMO_ADDRESSES.filter((a) => squash(`${a.line1} ${a.line2} ${a.city} ${a.postcode}`).includes(q)
        || squash(a.postcode).startsWith(q));
      if (!results.length && !/\d/.test(q)) { close(); return; }
      list.replaceChildren(...(results.length ? results.map((a, i) => el('li', {
        id: `${idBase}-${i}`, role: 'option', 'aria-selected': 'false', 'data-index': String(i),
      }, icon('pin'), el('span', {}, el('strong', { text: a.line1 }), el('span', { text: `${a.line2}, ${a.city}, ${a.postcode}` }))))
        : [el('li', { class: 'co-lookup__none', role: 'option', 'aria-disabled': 'true', 'aria-selected': 'false' },
          'No matches in the demo address list. Try PL14 3US, or carry on typing your address.')]));
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      active = -1;
    }
    function highlight(index) {
      const options = $$('[role="option"][data-index]', list);
      if (!options.length) return;
      active = (index + options.length) % options.length;
      options.forEach((o, i) => o.setAttribute('aria-selected', String(i === active)));
      input.setAttribute('aria-activedescendant', options[active].id);
      options[active].scrollIntoView({ block: 'nearest' });
    }
    function pick(index) {
      const a = results[index];
      if (!a) return;
      close();
      onPick(a);
    }

    input.addEventListener('input', open);
    input.addEventListener('keydown', (e) => {
      if (list.hidden) {
        if (e.key === 'ArrowDown') { open(); highlight(0); e.preventDefault(); }
        return;
      }
      if (e.key === 'ArrowDown') { highlight(active + 1); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { highlight(active - 1); e.preventDefault(); }
      else if (e.key === 'Enter' && active > -1) { pick(active); e.preventDefault(); }
      else if (e.key === 'Escape') { close(); e.preventDefault(); }
    });
    input.addEventListener('blur', () => setTimeout(close, 150));
    // mousedown, so the pick happens before the input's blur closes the list
    list.addEventListener('mousedown', (e) => {
      const option = e.target.closest('[data-index]');
      if (!option) return;
      e.preventDefault();
      pick(Number(option.dataset.index));
    });
    return { close, owns: (node) => list.contains(node) };
  }

  /* ---------- Phone lines: open or closed right now (UK time) ---------- */
  function phoneStatus(status, text) {
    if (!status || !text) return;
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
  }

  /* ---------- PREVIEW ONLY: remember which checkout version was viewed last ----------
     The cart's Checkout buttons (js/main.js) open the version saved here. */
  function rememberVersion(version) {
    try { localStorage.setItem(VERSION_KEY, version); } catch (e) { /* ignore */ }
  }

  function orderNumber() {
    return `BB${String(Math.floor(1000000 + Math.random() * 9000000))}`;
  }

  return {
    FREE_DELIVERY_THRESHOLD, FREE_DELIVERY_EXCLUDES_FOOTWEAR, SHIPPING, EU, PROVINCES,
    DEMO_CODES, DEMO_DETAILS,
    $, $$, gbp, plural, imageFor, el, icon, announcer,
    loadCart, saveCart, clearCart, cartTotals,
    methodsFor, dateText, countryRules,
    postcodeProblem, emailProblem, phoneProblem, digits, cardBrand, luhn,
    addressFinder, phoneStatus, rememberVersion, orderNumber,
  };
})();
