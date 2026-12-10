import { skillGroups } from '../data/skills.js';

const levelWidth = { Basic: '35%', Intermediate: '65%', Advanced: '92%' };

export function renderSkills() {
  const root = document.getElementById('skills-grid');
  if (!root) return;

  root.innerHTML = skillGroups
    .map((group, i) => {
      const panelId = `skill-panel-${i}`;
      const btnId = `skill-btn-${i}`;
      const open = i === 0; // first group open by default
      const rows = group.items
        .map(
          ([name, level]) => `
          <li class="flex items-center justify-between gap-4 py-2">
            <span class="text-sm text-content">${name}</span>
            <span class="flex items-center gap-3">
              <span class="hidden sm:block h-1.5 w-24 overflow-hidden rounded-full" style="background:var(--border)">
                <span class="skill-bar block h-full rounded-full" data-w="${levelWidth[level] || '50%'}" style="background:var(--accent)"></span>
              </span>
              <span class="w-24 text-right font-mono text-[11px] uppercase tracking-wider text-content-faint">${level}</span>
            </span>
          </li>`
        )
        .join('');

      return `
      <div class="card overflow-hidden">
        <h3>
          <button id="${btnId}" aria-expanded="${open}" aria-controls="${panelId}"
            class="flex w-full items-center justify-between gap-3 px-5 py-4 text-left">
            <span class="font-display text-base font-semibold text-content">${group.name}</span>
            <svg class="skill-caret h-4 w-4 text-accent transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </h3>
        <div id="${panelId}" role="region" aria-labelledby="${btnId}" class="skill-panel px-5" ${open ? '' : 'hidden'}>
          <ul class="divide-y pb-4" style="border-color:var(--border)">${rows}</ul>
        </div>
      </div>`;
    })
    .join('');

  root.querySelectorAll('button[aria-controls]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      btn.querySelector('.skill-caret').style.transform = open ? '' : 'rotate(180deg)';
      panel.hidden = open;
    });
    // Initialise caret for the default-open panel.
    if (btn.getAttribute('aria-expanded') === 'true') {
      btn.querySelector('.skill-caret').style.transform = 'rotate(180deg)';
    }
  });

  // Animate the proficiency bars from 0 to their target width.
  requestAnimationFrame(() => {
    root.querySelectorAll('.skill-bar').forEach((bar) => {
      bar.style.width = bar.dataset.w;
    });
  });
}
