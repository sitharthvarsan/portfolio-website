import { journey } from '../data/journey.js';

export function renderTimeline() {
  const root = document.getElementById('timeline');
  if (!root) return;
  root.innerHTML = journey
    .map(
      (j) => `
      <div class="timeline-item reveal">
        <div class="font-mono text-[11px] uppercase tracking-wider text-accent">${j.period}</div>
        <h3 class="mt-1 font-display text-base font-semibold text-content">${j.title}</h3>
        <p class="mt-1 text-sm text-content-muted">${j.detail}</p>
      </div>`
    )
    .join('');
}
