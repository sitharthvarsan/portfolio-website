import { projects, projectTags, logoSrc } from '../data/projects.js';

let activeTag = 'All';
let lastFocus;

function card(p) {
  const logos = p.tech
    .map(
      (t) =>
        `<img src="${logoSrc(t)}" alt="${t}" title="${t}" loading="lazy" width="22" height="22" class="h-[22px] w-[22px] object-contain opacity-80 transition group-hover:opacity-100">`
    )
    .join('');
  const tags = p.tags
    .map((t) => `<span class="font-mono text-[10px] uppercase tracking-wider text-content-faint">${t}</span>`)
    .join('<span class="text-content-faint">·</span>');

  return `
  <article class="project-card card tilt spotlight reveal group flex flex-col overflow-hidden" data-tags="${p.tags.join('|')}">
    <button type="button" data-case="${p.id}" class="flex flex-1 flex-col text-left">
      <div class="relative aspect-[16/10] overflow-hidden" style="background:var(--surface-raised)">
        <img src="${p.image}" alt="${p.title}" loading="lazy"
          class="h-full w-full object-contain p-6 transition duration-500 group-hover:scale-105">
      </div>
      <div class="flex flex-1 flex-col gap-3 p-5">
        <div class="flex flex-wrap items-center gap-2">${tags}</div>
        <h3 class="font-display text-lg font-semibold text-content group-hover:text-accent transition">${p.title}</h3>
        <p class="text-sm text-content-muted">${p.blurb}</p>
        <div class="mt-auto flex items-center justify-between pt-3">
          <span class="flex items-center gap-2">${logos}</span>
          <span class="inline-flex items-center gap-1 text-xs font-medium text-accent">Case study
            <svg class="h-3.5 w-3.5 transition group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </span>
        </div>
      </div>
    </button>
  </article>`;
}

function renderGrid() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = projects.map(card).join('');
  grid.querySelectorAll('[data-case]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.case));
  });
  // Re-run reveal for freshly injected cards.
  grid.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

function renderFilters() {
  const bar = document.getElementById('projects-filters');
  if (!bar) return;
  const tags = ['All', ...projectTags];
  bar.innerHTML = tags
    .map(
      (t) =>
        `<button type="button" class="chip" data-filter="${t}" aria-pressed="${t === activeTag}">${t}</button>`
    )
    .join('');

  bar.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTag = btn.dataset.filter;
      bar.querySelectorAll('[data-filter]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.filter === activeTag))
      );
      applyFilter();
    });
  });
}

function applyFilter() {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach((c) => {
    const tags = c.dataset.tags.split('|');
    const show = activeTag === 'All' || tags.includes(activeTag);
    c.style.display = show ? '' : 'none';
  });
}

/* ---------- Case-study drawer ---------- */
function openDrawer(id) {
  const p = projects.find((x) => x.id === id);
  const scrim = document.getElementById('drawer-scrim');
  const panel = document.getElementById('drawer-panel');
  if (!p || !scrim || !panel) return;
  lastFocus = document.activeElement;

  panel.innerHTML = `
    <div class="flex items-start justify-between gap-4 border-b p-6" style="border-color:var(--border)">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          ${p.tags.map((t) => `<span class="chip" aria-pressed="false">${t}</span>`).join('')}
        </div>
        <h3 class="mt-3 font-display text-2xl font-bold text-content">${p.title}</h3>
      </div>
      <button data-drawer-close class="btn btn-ghost !p-2" aria-label="Close">
        <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="space-y-6 overflow-y-auto p-6">
      ${section('Problem', p.caseStudy.problem)}
      ${section('Approach', p.caseStudy.approach)}
      ${section('Result', p.caseStudy.result)}
      <div>
        <h4 class="eyebrow mb-3">Stack</h4>
        <div class="flex flex-wrap gap-2">
          ${p.caseStudy.stack.map((s) => `<span class="chip" aria-pressed="false">${s}</span>`).join('')}
        </div>
      </div>
      <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary w-full">
        View on GitHub
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
      </a>
    </div>`;

  scrim.classList.add('open');
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => panel.classList.add('open'));
  panel.querySelector('[data-drawer-close]').focus();
}

function section(label, body) {
  return `<div><h4 class="eyebrow mb-2">${label}</h4><p class="text-content-muted">${body}</p></div>`;
}

function closeDrawer() {
  const scrim = document.getElementById('drawer-scrim');
  const panel = document.getElementById('drawer-panel');
  if (!scrim) return;
  panel.classList.remove('open');
  scrim.classList.remove('open');
  document.body.classList.remove('modal-open');
  if (lastFocus) lastFocus.focus();
}

export function initProjects() {
  renderFilters();
  renderGrid();

  const scrim = document.getElementById('drawer-scrim');
  if (scrim) {
    scrim.addEventListener('click', (e) => {
      if (e.target === scrim || e.target.closest('[data-drawer-close]')) closeDrawer();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && scrim.classList.contains('open')) closeDrawer();
    });
  }
}
