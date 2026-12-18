import { certificates } from '../data/certificates.js';
import { openPdf } from './modal.js';

export function renderCertificates() {
  const root = document.getElementById('certificates-grid');
  if (!root) return;

  root.innerHTML = certificates
    .map(
      (c, i) => `
      <button type="button" data-cert="${i}"
        class="card card-hover spotlight reveal group flex flex-col items-start gap-1 p-5 text-left">
        <span class="font-mono text-[11px] uppercase tracking-wider text-content-faint">${c.issuer}</span>
        <span class="font-display text-base font-semibold leading-snug text-content group-hover:text-accent transition">${c.title}</span>
        <span class="mt-2 inline-flex items-center gap-1 text-xs text-accent opacity-0 transition group-hover:opacity-100">
          View certificate
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </button>`
    )
    .join('');

  root.querySelectorAll('[data-cert]').forEach((el) => {
    const c = certificates[Number(el.dataset.cert)];
    el.addEventListener('click', () => openPdf(c.file, c.title));
  });
}
