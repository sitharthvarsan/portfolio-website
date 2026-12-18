// Simple validated contact form → EmailJS, with a honeypot for bots.
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

function setStatus(el, msg, kind) {
  el.textContent = msg;
  el.dataset.kind = kind; // 'ok' | 'err' | ''
}

export function initContact() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const email = form.querySelector('#cf-email');
  const message = form.querySelector('#cf-message');
  const honeypot = form.querySelector('#cf-company'); // hidden trap
  const submit = form.querySelector('#cf-submit');
  const status = form.querySelector('#cf-status');

  if (PUBLIC_KEY && window.emailjs) {
    window.emailjs.init(PUBLIC_KEY);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus(status, '', '');

    if (honeypot && honeypot.value) return; // bot caught — silently drop

    if (!isEmail(email.value)) {
      setStatus(status, 'Please enter a valid email address.', 'err');
      email.focus();
      return;
    }
    if (message.value.trim().length < 10) {
      setStatus(status, 'Message should be at least 10 characters.', 'err');
      message.focus();
      return;
    }

    if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID || !window.emailjs) {
      setStatus(
        status,
        'Contact form is not configured. Email me directly at sitharthvarsan@gmail.com.',
        'err'
      );
      return;
    }

    submit.disabled = true;
    const original = submit.textContent;
    submit.textContent = 'Sending…';
    try {
      await window.emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        user_email: email.value,
        message: message.value,
      });
      form.reset();
      setStatus(status, 'Thanks — your message is on its way.', 'ok');
    } catch (err) {
      console.error('Contact send failed', err);
      setStatus(status, 'Something went wrong. Please email me directly instead.', 'err');
    } finally {
      submit.disabled = false;
      submit.textContent = original;
    }
  });
}
