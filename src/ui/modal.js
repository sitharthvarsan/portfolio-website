// Shared PDF modal. Exposes openPdf() for certificates, resume, and report links.
let scrim, frame, titleEl, lastFocus;

function close() {
  if (!scrim) return;
  scrim.classList.remove('open');
  document.body.classList.remove('modal-open');
  frame.src = 'about:blank';
  if (lastFocus) lastFocus.focus();
}

export function openPdf(src, label = 'Document') {
  if (!scrim) return;
  lastFocus = document.activeElement;
  titleEl.textContent = label;
  frame.src = src;
  scrim.classList.add('open');
  document.body.classList.add('modal-open');
  scrim.querySelector('[data-close]').focus();
}

export function initModal() {
  scrim = document.getElementById('pdf-scrim');
  if (!scrim) return;
  frame = document.getElementById('pdf-frame');
  titleEl = document.getElementById('pdf-title');

  scrim.addEventListener('click', (e) => {
    if (e.target === scrim || e.target.closest('[data-close]')) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && scrim.classList.contains('open')) close();
  });

  // Any element with data-pdf opens that PDF.
  document.querySelectorAll('[data-pdf]').forEach((el) => {
    el.addEventListener('click', () => openPdf(el.dataset.pdf, el.dataset.pdfLabel || 'Document'));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPdf(el.dataset.pdf, el.dataset.pdfLabel || 'Document');
      }
    });
  });
}
