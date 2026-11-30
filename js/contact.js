// Contact form: there is no mail server, so the message opens in the visitor's email app,
// addressed to the studio, with their name, email and topic filled in.
import { STUDIO_EMAIL } from './data.js?v=10';
import { t } from './i18n.js?v=10';

const form = document.querySelector('[data-message]');
const msg = document.querySelector('[data-message-msg]');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const missing = [...form.querySelectorAll('[required]')].find((f) => !f.value.trim() || !f.checkValidity());
  if (missing) {
    const name = form.querySelector(`label[for="${missing.id}"]`).textContent.toLowerCase();
    msg.textContent = t(missing.type === 'email' && missing.value ? 'Check your email address.' : `Add ${name} to write the email.`);
    missing.focus();
    return;
  }
  msg.textContent = '';
  const d = new FormData(form);
  const body = `${d.get('message').trim()}\n\n${d.get('name').trim()}\n${d.get('email').trim()}`;
  location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(d.get('topic'))}&body=${encodeURIComponent(body)}`;
});
