/* Blue Banana My Account pages (account*.html)
   - Phone Lines Open / Closed from the opening times (UK time), same rule as the login page and checkout
   - Show / Hide password buttons
   - Form checks with the error under each field (profile, change password, address)
   - Address book: add, edit, delete (with Undo) and set as default
   - Order history: filter by status or search, show / hide order details
   - Gift cards: copy the code
   - PREVIEW ONLY: ?state=empty / ?state=unverified switches the page to its empty or unverified view

   Hand-off: in this preview nothing is sent to the live site. Each form's submit handler has a
   PREVIEW ONLY block that stops the post and shows a note instead; delete those blocks so the
   forms post to the real Sylius account routes (see the Hand-off comments in each page). */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- PREVIEW ONLY: demo / empty / unverified views ---------- */
  const params = new URLSearchParams(location.search);
  const state = params.get('state') || 'demo';
  // Markup shows the demo view by default (other views carry the hidden attribute), so pages read
  // right without JavaScript. Views that don't match are taken out of the page.
  $$('[data-state]').forEach((node) => {
    if (node.dataset.state.split(' ').includes(state)) node.hidden = false;
    else node.remove();
  });
  $$('[data-preview-state]').forEach((link) => {
    if (link.dataset.previewState === state) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });

  /* ---------- Account menu: keep the current page in view in the phone strip ---------- */
  const current = $('.account-nav__link[aria-current="page"]');
  if (current && window.matchMedia('(max-width: 899.98px)').matches) {
    const list = current.closest('.account-nav__list');
    list.scrollLeft = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2;
  }

  /* ---------- Phone lines: open or closed right now (UK time) ----------
     Same rule as js/login.js and phoneStatus() in js/checkout-core.js: Monday to Friday, 08:30 to 16:30. */
  const status = $('[data-phone-status]');
  const statusText = $('[data-phone-status-text]');
  if (status && statusText) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const minutes = Number(parts.hour) * 60 + Number(parts.minute);
    const weekday = !['Sat', 'Sun'].includes(parts.weekday);
    const open = weekday && minutes >= 8 * 60 + 30 && minutes < 16 * 60 + 30;
    status.classList.toggle('is-open', open);
    if (open) {
      statusText.textContent = 'Phone Lines Open';
    } else {
      const reopen = weekday && minutes < 8 * 60 + 30 ? 'today' : (parts.weekday === 'Fri' || !weekday ? 'Monday' : 'tomorrow');
      statusText.textContent = `Phone Lines Closed · Open ${reopen} at 08:30`;
    }
  }

  /* ---------- Show / Hide password (the buttons only appear with JavaScript) ---------- */
  $$('[data-password-toggle]').forEach((toggle) => {
    const input = document.getElementById(toggle.getAttribute('aria-controls'));
    const text = $('[data-password-toggle-text]', toggle);
    const icon = $('use', toggle);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const showing = input.type === 'text';
      input.type = showing ? 'password' : 'text';
      toggle.setAttribute('aria-pressed', String(!showing));
      text.textContent = showing ? 'Show' : 'Hide';
      icon.setAttribute('href', showing ? '#i-eye' : '#i-eye-off');
      input.focus();
    });
  });

  /* ---------- Field checks ----------
     Each field's rules come from its attributes: required, type="email" / "tel", data-postcode,
     data-minlength, data-match (another field's id) and data-differs (another field's id).
     data-required-msg overrides the "Enter your …" message. */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const UK_POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

  function labelFor(field) {
    const label = document.querySelector(`label[for="${field.id}"]`);
    return label ? label.textContent.replace(/\s*\(optional\)\s*/i, '').trim().toLowerCase() : 'this';
  }

  function problem(field) {
    const value = field.value.trim();
    if (field.required && !value) return field.dataset.requiredMsg || `Enter your ${labelFor(field)}`;
    if (!value) return '';
    if (field.type === 'email' && !EMAIL_RE.test(value)) return 'Enter an email address, like name@example.com';
    if (field.type === 'tel' && value.replace(/[^\d]/g, '').length < 10) return 'Enter a phone number, like 01234 567890';
    if ('postcode' in field.dataset) {
      const country = field.form && field.form.querySelector('[data-country]');
      if ((!country || country.value === 'GB') && !UK_POSTCODE_RE.test(value)) return 'Enter a UK postcode, like PL14 3US';
    }
    if (field.dataset.minlength && field.value.length < Number(field.dataset.minlength)) {
      return `Use at least ${field.dataset.minlength} characters`;
    }
    if (field.dataset.match) {
      const other = document.getElementById(field.dataset.match);
      if (other && other.value !== field.value) return 'The passwords don’t match';
    }
    if (field.dataset.differs) {
      const other = document.getElementById(field.dataset.differs);
      if (other && other.value && other.value === field.value) return 'Choose a password that’s different from your current one';
    }
    return '';
  }

  function show(field, message) {
    const error = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (!error) return;
    error.textContent = message;
    error.hidden = !message;
  }

  function checkedFields(form) {
    return $$('input, select, textarea', form).filter((f) => f.id && f.type !== 'hidden' && f.type !== 'checkbox');
  }

  function watch(form) {
    checkedFields(form).forEach((field) => {
      field.addEventListener('blur', () => {
        if (field.value || field.getAttribute('aria-invalid') === 'true') show(field, problem(field));
      });
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') show(field, problem(field));
      });
    });
  }

  // Returns true when every field is fine; otherwise shows the errors and focuses the first one
  function validate(form) {
    let firstBad = null;
    checkedFields(form).forEach((field) => {
      const message = problem(field);
      show(field, message);
      if (message && !firstBad) firstBad = field;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function clearErrors(form) {
    checkedFields(form).forEach((field) => show(field, ''));
  }

  function busy(button, on, label) {
    const text = $('[data-submit-text]', button) || button;
    if (on) {
      button.dataset.label = text.textContent;
      button.setAttribute('aria-busy', 'true');
      text.textContent = label;
    } else {
      button.removeAttribute('aria-busy');
      text.textContent = button.dataset.label;
    }
  }

  function setAlert(box, message, kind) {
    if (!box) return;
    $('[data-alert-text]', box).textContent = message;
    box.classList.toggle('acc-alert--success', kind === 'success');
    box.classList.toggle('acc-alert--error', kind === 'error');
    box.hidden = false;
    box.focus();
  }

  /* ---------- Profile and Change Password forms ---------- */
  $$('[data-account-form]').forEach((form) => {
    const alertBox = $('[data-form-alert]', form);
    const submit = $('[type="submit"]', form);
    watch(form);

    form.addEventListener('input', () => { if (alertBox) alertBox.hidden = true; });

    form.addEventListener('submit', (e) => {
      if (!validate(form)) {
        e.preventDefault();
        if (alertBox) alertBox.hidden = true;
        return;
      }

      /* ---------- PREVIEW ONLY: don't send the form ---------- */
      e.preventDefault();
      busy(submit, true, 'Saving…');
      setTimeout(() => {
        busy(submit, false);
        setAlert(alertBox, form.dataset.successMsg || 'Your changes have been saved.', 'success');
        if (form.dataset.accountForm === 'password') {
          form.reset();
          $$('[data-rule]', form).forEach((rule) => rule.classList.remove('is-met'));
        }
      }, 700);
      /* ---------- end PREVIEW ONLY ---------- */
    });
  });

  /* ---------- New password rules, ticked off as you type ---------- */
  const newPassword = $('[data-password-rules]');
  if (newPassword) {
    const rules = {
      length: (v) => v.length >= Number(newPassword.dataset.minlength || 8),
      mixed: (v) => /[a-z]/i.test(v) && /\d/.test(v),
    };
    newPassword.addEventListener('input', () => {
      $$('[data-rule]').forEach((li) => li.classList.toggle('is-met', rules[li.dataset.rule](newPassword.value)));
    });
  }

  /* ---------- Toast (same as the cart page's undo toast) ---------- */
  const toast = $('[data-toast]');
  const toastText = $('[data-toast-text]');
  const toastUndo = $('[data-toast-undo]');
  let undoState = null;
  let toastTimer = 0;

  function showToast(message, restore) {
    if (!toast) return;
    undoState = restore || null;
    toastText.textContent = message;
    toastUndo.hidden = !restore;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, restore ? 7000 : 4000);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    if (toast) toast.hidden = true;
    undoState = null;
  }
  if (toast) {
    toastUndo.addEventListener('click', () => {
      const restore = undoState;
      hideToast();
      if (restore) restore();
    });
    $('[data-toast-close]').addEventListener('click', hideToast);
  }

  /* ---------- Address book ----------
     Hand-off: each action should call the live routes (Sylius defaults):
       add     POST /en_GB/account/address-book/add
       edit    PUT  /en_GB/account/address-book/{id}/edit
       delete  DELETE /en_GB/account/address-book/{id}
       default PATCH /en_GB/account/address-book/{id}/set-as-default
     In this preview the changes only happen on the page. */
  const book = $('[data-address-book]');
  if (book) {
    const formWrap = $('[data-address-form-wrap]');
    const form = $('[data-address-form]');
    const formTitle = $('[data-address-form-title]');
    const formSubmit = $('[data-address-submit]');
    const defaultSlot = $('[data-default-slot]');
    const otherSlot = $('[data-other-slot]');
    const grid = $('.address-grid', book);
    const emptyState = $('[data-address-empty]');
    const template = $('#address-card-template');
    const fields = ['country', 'first_name', 'last_name', 'company', 'address1', 'address2', 'city', 'county', 'postcode', 'phone'];
    const countries = Object.fromEntries($$('option', form.elements.country).map((o) => [o.value, o.textContent]));
    let editing = null;
    let lastTrigger = null;
    let nextId = 100;

    watch(form);

    function readCard(card) {
      return JSON.parse(card.dataset.address);
    }

    function fillCard(card, data) {
      card.dataset.address = JSON.stringify(data);
      const lines = [
        data.company,
        `${data.first_name} ${data.last_name}`,
        data.phone,
        data.address1,
        data.address2,
        [data.city, data.postcode.toUpperCase()].filter(Boolean).join(', '),
        data.county,
      ].filter(Boolean);
      const address = $('[data-address-lines]', card);
      address.replaceChildren();
      lines.forEach((line, i) => {
        if (i) address.append(document.createElement('br'));
        // Company (if any) and name in bold, like the live page
        const bold = i === 0 || (data.company && i === 1);
        if (bold) {
          const strong = document.createElement('strong');
          strong.textContent = line;
          address.append(strong);
        } else {
          address.append(document.createTextNode(line));
        }
      });
      $('[data-address-country]', card).textContent = countries[data.country] || data.country;
      const name = `${data.first_name} ${data.last_name}`;
      $$('[data-address-name]', card).forEach((node) => { node.textContent = `, ${name}`; });
    }

    function makeCard(data) {
      const card = template.content.firstElementChild.cloneNode(true);
      card.dataset.id = String(nextId++);
      fillCard(card, data);
      return card;
    }

    function setDefault(card) {
      const old = $('.address-card', defaultSlot);
      if (old === card) return;
      if (old) markDefault(old, false);
      if (old) otherSlot.prepend(old);
      markDefault(card, true);
      defaultSlot.append(card);
      refresh();
    }

    function markDefault(card, on) {
      card.classList.toggle('is-default', on);
      $('[data-default-chip]', card).hidden = !on;
      $('[data-set-default]', card).hidden = on;
      $('[data-card-label]', card).textContent = on ? 'Your Default Address' : 'Saved Address';
    }

    function refresh() {
      const others = $$('.address-card', otherSlot).length;
      const hasDefault = !!$('.address-card', defaultSlot);
      grid.hidden = !hasDefault && !others;
      emptyState.hidden = hasDefault || others > 0;
      // No default yet? The first saved address becomes it.
      if (!hasDefault && others) setDefault($('.address-card', otherSlot));
    }

    function openForm(card, trigger) {
      editing = card;
      lastTrigger = trigger;
      form.reset();
      clearErrors(form);
      const data = card ? readCard(card) : { country: 'GB' };
      fields.forEach((name) => { form.elements[name].value = data[name] || ''; });
      const company = $('[data-company]', form);
      company.open = !!data.company;
      form.elements.make_default.checked = card ? card.classList.contains('is-default') : !$('.address-card', book);
      form.elements.make_default.disabled = !!(card && card.classList.contains('is-default'));
      formTitle.textContent = card ? 'Edit Address' : 'Add A New Address';
      $('[data-submit-text]', formSubmit).textContent = card ? 'Save Changes' : 'Save Address';
      formWrap.hidden = false;
      formWrap.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      form.elements.first_name.focus({ preventScroll: true });
    }

    function closeForm() {
      formWrap.hidden = true;
      editing = null;
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    }

    // With JavaScript, Add Address opens the form on this page (without it, it goes to the live add page)
    $$('[data-address-add]').forEach((btn) => btn.addEventListener('click', (e) => {
      e.preventDefault();
      openForm(null, btn);
    }));
    $('[data-address-cancel]').addEventListener('click', closeForm);
    formWrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeForm(); });

    book.addEventListener('click', (e) => {
      const card = e.target.closest('.address-card');
      if (!card) return;

      if (e.target.closest('[data-address-edit]')) {
        e.preventDefault();
        openForm(card, e.target.closest('[data-address-edit]'));
      }

      if (e.target.closest('[data-set-default]')) {
        e.preventDefault();
        setDefault(card);
        $('[data-address-edit]', card).focus();
        showToast('Default address updated.');
      }

      if (e.target.closest('[data-address-delete]')) {
        e.preventDefault();
        const wasDefault = card.classList.contains('is-default');
        const parent = card.parentElement;
        const next = card.nextElementSibling;
        card.remove();
        if (wasDefault) {
          // The next saved address (if any) becomes the default
          const promote = $('.address-card', otherSlot);
          if (promote) { markDefault(promote, true); defaultSlot.append(promote); }
        }
        refresh();
        ($('[data-address-add]') || document.body).focus();
        showToast('Address deleted.', () => {
          if (wasDefault) {
            const current = $('.address-card', defaultSlot);
            if (current) { markDefault(current, false); otherSlot.prepend(current); }
            markDefault(card, true);
            defaultSlot.append(card);
          } else {
            parent.insertBefore(card, next && next.parentElement === parent ? next : null);
          }
          refresh();
          $('[data-address-edit]', card).focus();
        });
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault(); // PREVIEW ONLY: the live form posts to the add / edit routes above
      if (!validate(form)) return;
      const data = Object.fromEntries(fields.map((name) => [name, form.elements[name].value.trim()]));
      if (data.country === 'GB') data.postcode = data.postcode.toUpperCase();
      busy(formSubmit, true, 'Saving…');
      setTimeout(() => {
        busy(formSubmit, false);
        let card = editing;
        if (card) {
          fillCard(card, data);
        } else {
          card = makeCard(data);
          markDefault(card, false);
          otherSlot.append(card);
        }
        if (form.elements.make_default.checked) setDefault(card);
        refresh();
        formWrap.hidden = true;
        showToast(editing ? 'Address updated.' : 'Address added to your address book.');
        editing = null;
        $('[data-address-edit]', card).focus();
      }, 500);
    });

    // County is required for some countries; the postcode label changes outside the UK (as the checkout does)
    form.elements.country.addEventListener('change', () => {
      const uk = form.elements.country.value === 'GB';
      $('label[for="addr-postcode"]').textContent = uk ? 'Postcode' : 'Postal code';
      show(form.elements.postcode, '');
    });

    refresh();

    // ?add=1 (the dashboard's Add Address button) opens the form straight away
    if (params.get('add')) openForm(null, $('[data-address-add]'));
  }

  /* ---------- Order history ---------- */
  const orderList = $('[data-order-list]');
  if (orderList) {
    const filterForm = $('[data-order-filters]');
    const statusSelect = $('#order-status');
    const search = $('#order-search');
    const count = $('[data-order-count]');
    const noMatch = $('[data-order-nomatch]');
    const orders = $$('.order', orderList);

    // Start from the URL (?status=…&q=…), so the no-JS GET form and links work too
    statusSelect.value = params.get('status') || '';
    search.value = params.get('q') || '';

    function apply() {
      const want = statusSelect.value;
      const q = search.value.trim().toLowerCase().replace(/^#/, '');
      let shown = 0;
      orders.forEach((order) => {
        const okStatus = !want || order.dataset.status === want;
        const okText = !q || order.dataset.search.toLowerCase().includes(q) || order.dataset.number.includes(q);
        order.hidden = !(okStatus && okText);
        if (!order.hidden) shown += 1;
      });
      count.textContent = shown === orders.length
        ? `Showing all ${orders.length} orders`
        : `Showing ${shown} of ${orders.length} orders`;
      noMatch.hidden = shown > 0;
    }

    filterForm.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
    statusSelect.addEventListener('change', apply);
    search.addEventListener('input', apply);
    $('[data-order-clear]').addEventListener('click', (e) => {
      e.preventDefault();
      statusSelect.value = '';
      search.value = '';
      apply();
      statusSelect.focus();
    });
    const clearFromEmpty = $('[data-order-clear-empty]');
    if (clearFromEmpty) clearFromEmpty.addEventListener('click', () => $('[data-order-clear]').click());

    // Show / hide each order's details
    orderList.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-order-toggle]');
      if (!toggle) return;
      const panel = document.getElementById(toggle.getAttribute('aria-controls'));
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      $('[data-order-toggle-text]', toggle).textContent = open ? 'Hide Details' : 'View Details';
      panel.classList.toggle('is-open', open);
    });

    // ?order=<number> opens that order (used by the dashboard's View Order link)
    const openNumber = params.get('order');
    if (openNumber) {
      const order = orders.find((o) => o.dataset.number === openNumber);
      if (order) {
        $('[data-order-toggle]', order).click();
        order.scrollIntoView({ block: 'start' });
      }
    }

    apply();
  }

  /* ---------- Gift cards: copy the code ---------- */
  $$('[data-copy]').forEach((btn) => {
    const label = $('[data-copy-text]', btn);
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
      } catch (err) {
        // Older browsers: select the code so it can be copied by hand
        const code = btn.parentElement.querySelector('code');
        const range = document.createRange();
        range.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(range);
      }
      btn.classList.add('is-copied');
      label.textContent = 'Copied';
      showToast('Gift card code copied. Paste it in at checkout.');
      setTimeout(() => { btn.classList.remove('is-copied'); label.textContent = 'Copy Code'; }, 2500);
    });
  });

  /* ---------- Resend verification email (dashboard, unverified view) ---------- */
  const resend = $('[data-resend-verify]');
  if (resend) {
    resend.addEventListener('click', (e) => {
      e.preventDefault(); // PREVIEW ONLY: the live link is /en_GB/verify/resend (Sylius default)
      showToast('Verification email sent. Check your inbox (and junk folder).');
    });
  }
})();
