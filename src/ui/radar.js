import { radarSkills } from '../data/journey.js';

const SIZE = 320;
const C = SIZE / 2;
const R = 104;

function point(angle, radius) {
  return [C + radius * Math.cos(angle), C + radius * Math.sin(angle)];
}

export function renderRadar() {
  const root = document.getElementById('radar');
  if (!root) return;

  const n = radarSkills.length;
  const angleAt = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;

  // Concentric grid rings
  const rings = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const pts = radarSkills
        .map((_, i) => point(angleAt(i), R * f).map((v) => v.toFixed(1)).join(','))
        .join(' ');
      return `<polygon class="radar-grid" points="${pts}" />`;
    })
    .join('');

  // Axes + labels
  let axes = '';
  let labels = '';
  radarSkills.forEach((s, i) => {
    const a = angleAt(i);
    const [ex, ey] = point(a, R);
    axes += `<line class="radar-axis" x1="${C}" y1="${C}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" />`;
    const [lx, ly] = point(a, R + 18);
    const anchor = Math.abs(lx - C) < 6 ? 'middle' : lx > C ? 'start' : 'end';
    labels += `<text class="radar-label" x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}">${s.label}</text>`;
  });

  // Data shape
  const dataPts = radarSkills
    .map((s, i) => point(angleAt(i), R * s.value).map((v) => v.toFixed(1)).join(','))
    .join(' ');
  const dots = radarSkills
    .map((s, i) => {
      const [x, y] = point(angleAt(i), R * s.value);
      return `<circle class="radar-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" />`;
    })
    .join('');

  root.innerHTML = `
    <svg viewBox="0 0 ${SIZE} ${SIZE}" style="overflow:visible" class="mx-auto w-full max-w-[320px]" role="img" aria-label="Skill proficiency radar across AI areas">
      ${rings}${axes}${labels}
      <g class="radar-shape-wrap" style="transform-origin:${C}px ${C}px;transform:scale(0);transition:transform 0.9s cubic-bezier(0.22,1,0.36,1)">
        <polygon class="radar-shape" points="${dataPts}" />
        ${dots}
      </g>
    </svg>`;

  // Animate in when scrolled into view.
  const wrap = root.querySelector('.radar-shape-wrap');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            wrap.style.transform = 'scale(1)';
            io.unobserve(root);
          }
        });
      },
      { threshold: 0.3 }
    );
    io.observe(root);
  } else {
    wrap.style.transform = 'scale(1)';
  }
}
