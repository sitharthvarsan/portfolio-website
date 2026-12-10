// AI assistant widget → serverless /api/ask. Resilient to cold starts.
const ENDPOINT = '/api/ask';
const SUGGESTIONS = ['What are his main skills?', 'Tell me about the LPR project', 'What is his biggest achievement?'];

function bubble(role, text) {
  const el = document.createElement('div');
  el.className =
    role === 'user'
      ? 'ml-auto max-w-[85%] rounded-2xl rounded-br-sm px-3.5 py-2 text-sm text-white'
      : 'mr-auto max-w-[85%] rounded-2xl rounded-bl-sm px-3.5 py-2 text-sm';
  if (role === 'user') el.style.background = 'var(--accent-strong)';
  else {
    el.style.background = 'var(--surface-raised)';
    el.style.color = 'var(--text)';
  }
  el.textContent = text;
  return el;
}

export function initChat() {
  const widget = document.getElementById('chat-widget');
  if (!widget) return;

  const toggle = document.getElementById('chat-toggle');
  const panel = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  const log = document.getElementById('chat-log');
  const input = document.getElementById('chat-input');
  const form = document.getElementById('chat-form');
  const typing = document.getElementById('chat-typing');
  const chips = document.getElementById('chat-suggestions');

  let opened = false;

  const open = () => {
    panel.dataset.open = 'true';
    toggle.setAttribute('aria-expanded', 'true');
    input.focus();
    if (!opened) {
      opened = true;
      chips.innerHTML = SUGGESTIONS.map(
        (s) => `<button type="button" class="chip" data-suggest>${s}</button>`
      ).join('');
      chips.querySelectorAll('[data-suggest]').forEach((b) =>
        b.addEventListener('click', () => {
          input.value = b.textContent;
          form.requestSubmit();
        })
      );
    }
  };
  const close = () => {
    panel.dataset.open = 'false';
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () =>
    panel.dataset.open === 'true' ? close() : open()
  );
  closeBtn.addEventListener('click', close);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.dataset.open === 'true') close();
  });

  async function ask(question) {
    log.appendChild(bubble('user', question));
    chips.innerHTML = '';
    log.scrollTop = log.scrollHeight;
    typing.style.display = 'flex';

    // Cold-start hint if the function is slow to wake.
    const coldHint = setTimeout(() => {
      typing.setAttribute('data-hint', 'Waking up the assistant…');
    }, 3500);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30_000);

    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      log.appendChild(bubble('bot', data.answer || 'Sorry, I had trouble answering that.'));
    } catch (err) {
      const msg =
        err.name === 'AbortError'
          ? 'That took too long — please try again.'
          : 'I could not reach the assistant. Try again, or email sitharthvarsan@gmail.com.';
      log.appendChild(bubble('bot', msg));
    } finally {
      clearTimeout(timeout);
      clearTimeout(coldHint);
      typing.style.display = 'none';
      typing.removeAttribute('data-hint');
      log.scrollTop = log.scrollHeight;
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    ask(q);
  });
}
