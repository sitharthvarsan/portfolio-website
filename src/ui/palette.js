import { openPdf } from './modal.js';
import { documents } from '../data/certificates.js';

function buildCommands() {
  const go = (id) => () => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return [
    { label: 'About', hint: 'Section', run: go('about') },
    { label: 'Skills', hint: 'Section', run: go('skills') },
    { label: 'Projects', hint: 'Section', run: go('projects') },
    { label: 'Certificates', hint: 'Section', run: go('certificates') },
    { label: 'Contact', hint: 'Section', run: go('contact') },
    { label: 'View Résumé (PDF)', hint: 'Document', run: () => openPdf(documents.resume, 'Résumé') },
    {
      label: 'Toggle theme',
      hint: 'Appearance',
      run: () => document.getElementById('theme-toggle')?.click(),
    },
    { label: 'GitHub', hint: 'Link', run: () => window.open('https://github.com/sitharthvarsan', '_blank') },
    {
      label: 'LinkedIn',
      hint: 'Link',
      run: () => window.open('https://www.linkedin.com/in/sitharth-varsan-s-934764354', '_blank'),
    },
    { label: 'Email', hint: 'Link', run: () => (window.location.href = 'mailto:sitharthvarsan@gmail.com') },
  ];
}

export function initPalette() {
  const scrim = document.getElementById('palette-scrim');
  if (!scrim) return;
  const input = document.getElementById('palette-input');
  const list = document.getElementById('palette-list');
  const commands = buildCommands();
  let filtered = commands;
  let active = 0;

  const render = () => {
    list.innerHTML = filtered
      .map(
        (c, i) => `
        <li>
          <button type="button" data-i="${i}" aria-selected="${i === active}"
            class="palette-item flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm">
            <span class="text-content">${c.label}</span>
            <span class="font-mono text-[10px] uppercase tracking-wider text-content-faint">${c.hint}</span>
          </button>
        </li>`
      )
      .join('');
    list.querySelectorAll('[data-i]').forEach((b) => {
      b.addEventListener('click', () => run(Number(b.dataset.i)));
      b.addEventListener('mousemove', () => {
        active = Number(b.dataset.i);
        syncActive();
      });
    });
  };

  const syncActive = () =>
    list.querySelectorAll('[data-i]').forEach((b) =>
      b.setAttribute('aria-selected', String(Number(b.dataset.i) === active))
    );

  const open = () => {
    filtered = commands;
    active = 0;
    input.value = '';
    render();
    scrim.classList.add('open');
    document.body.classList.add('modal-open');
    input.focus();
  };
  const close = () => {
    scrim.classList.remove('open');
    document.body.classList.remove('modal-open');
  };
  const run = (i) => {
    const cmd = filtered[i];
    close();
    if (cmd) cmd.run();
  };

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    filtered = q ? commands.filter((c) => c.label.toLowerCase().includes(q)) : commands;
    active = 0;
    render();
  });

  scrim.addEventListener('click', (e) => {
    if (e.target === scrim) close();
  });

  window.addEventListener('keydown', (e) => {
    const isOpen = scrim.classList.contains('open');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      isOpen ? close() : open();
      return;
    }
    if (!isOpen) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') {
      e.preventDefault();
      active = Math.min(active + 1, filtered.length - 1);
      syncActive();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = Math.max(active - 1, 0);
      syncActive();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(active);
    }
  });

  // Expose for the header button.
  document.getElementById('palette-btn')?.addEventListener('click', open);
}
