/* Blue Banana login page (login.html)
   - Checks the email and password before the form is sent, with the error under each field
   - Show / Hide password
   - Phone Lines Open / Closed from the opening times (UK time), same rule as the checkout
   Hand-off: in this preview a correct-looking form is NOT sent to the live site (it needs the
   server's CSRF token and reCAPTCHA). Delete the PREVIEW ONLY block in the submit handler so
   the form posts to /en_GB/login-check. */
(() => {
  'use strict';

  const form = document.querySelector('[data-login-form]');
  if (!form) return;

  const email = form.querySelector('#login-email');
  const password = form.querySelector('#login-password');
  const alertBox = form.querySelector('[data-login-alert]');
  const submit = form.querySelector('[data-login-submit]');
  const submitText = form.querySelector('[data-login-submit-text]');

  /* ---------- Field checks ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function emailProblem(value) {
    const v = value.trim();
    if (!v) return 'Enter your email address';
    return EMAIL_RE.test(v) ? '' : 'Enter an email address, like name@example.com';
  }
  function passwordProblem(value) {
    return value ? '' : 'Enter your password';
  }

  function show(field, message) {
    const error = document.getElementById(`${field.id}-error`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (!error) return;
    error.textContent = message;
    error.hidden = !message;
  }

  const checks = [[email, emailProblem], [password, passwordProblem]];

  // Check a field when you leave it, then again as you fix it
  checks.forEach(([field, problem]) => {
    field.addEventListener('blur', () => {
      if (field.value || field.getAttribute('aria-invalid') === 'true') show(field, problem(field.value));
    });
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') show(field, problem(field.value));
      alertBox.hidden = true;
    });
  });

  function setAlert(message, isError) {
    alertBox.textContent = message;
    alertBox.classList.toggle('login-alert--error', isError);
    alertBox.hidden = false;
  }

  form.addEventListener('submit', (e) => {
    let firstBad = null;
    checks.forEach(([field, problem]) => {
      const message = problem(field.value);
      show(field, message);
      if (message && !firstBad) firstBad = field;
    });
    if (firstBad) {
      e.preventDefault();
      alertBox.hidden = true;
      firstBad.focus();
      return;
    }

    /* ---------- PREVIEW ONLY: don't send the form ---------- */
    e.preventDefault();
    submit.setAttribute('aria-busy', 'true');
    submitText.textContent = 'Signing In…';
    setTimeout(() => {
      submit.removeAttribute('aria-busy');
      submitText.textContent = 'Login';
      setAlert('Preview only: sign-in isn’t connected here. On the live site you’d now go to your account.', false);
    }, 700);
    /* ---------- end PREVIEW ONLY ---------- */
  });

  /* ---------- Show / Hide password (the button only appears with JavaScript) ---------- */
  const toggle = form.querySelector('[data-password-toggle]');
  if (toggle) {
    const toggleText = toggle.querySelector('[data-password-toggle-text]');
    const toggleIcon = toggle.querySelector('use');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const showing = password.type === 'text';
      password.type = showing ? 'password' : 'text';
      toggle.setAttribute('aria-pressed', String(!showing));
      toggleText.textContent = showing ? 'Show' : 'Hide';
      toggleIcon.setAttribute('href', showing ? '#i-eye' : '#i-eye-off');
      password.focus();
    });
  }

  /* ---------- Phone lines: open or closed right now (UK time) ----------
     Same rule as phoneStatus() in js/checkout-core.js: Monday to Friday, 08:30 to 16:30. */
  const status = document.querySelector('[data-phone-status]');
  const statusText = document.querySelector('[data-phone-status-text]');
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
})();
