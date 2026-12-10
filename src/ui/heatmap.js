/**
 * Contribution-style activity heatmap (optional module).
 *
 * Renders a GitHub-like 52-week grid. Data is MOCK by default — generated
 * client-side so the UI can be reviewed. To use real data later, replace
 * `mockYear()` with a fetch to the GitHub contributions API (or a serverless
 * proxy) returning an array of { date, count } for the last 365 days.
 */

const WEEKS = 52;
const DAYS = 7;

function mockYear() {
  // Deterministic-ish pseudo-random so the pattern looks organic but stable.
  const cells = [];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  for (let w = 0; w < WEEKS; w++) {
    for (let d = 0; d < DAYS; d++) {
      // Weekdays busier than weekends; a few streaky bursts.
      const base = d === 0 || d === 6 ? 0.25 : 0.6;
      const burst = rand() < 0.08 ? 3 : 0;
      const r = rand();
      let level = 0;
      if (r < base * 0.35) level = 1;
      else if (r < base * 0.6) level = 2;
      else if (r < base * 0.8) level = 3;
      else if (r < base) level = 4;
      level = Math.min(4, level + (burst ? 2 : 0));
      cells.push(level);
    }
  }
  return cells;
}

export function renderHeatmap() {
  const root = document.getElementById('heatmap');
  if (!root) return;

  const cells = mockYear();
  const total = cells.reduce((a, l) => a + l * 2, 0); // rough "contributions"

  const grid = cells
    .map((level, i) => {
      const week = Math.floor(i / DAYS);
      const day = i % DAYS;
      return `<rect x="${week * 14}" y="${day * 14}" width="11" height="11" rx="2"
        class="hm-cell" data-level="${level}">
        <title>${level === 0 ? 'No' : level} activity</title></rect>`;
    })
    .join('');

  root.innerHTML = `
    <div class="flex flex-wrap items-end justify-between gap-3">
      <p class="text-sm text-content-muted"><span class="font-display text-lg font-semibold text-content">${total}+</span> contributions in the last year</p>
      <div class="flex items-center gap-1.5 text-[11px] text-content-faint">
        <span>Less</span>
        <span class="hm-legend" data-level="0"></span>
        <span class="hm-legend" data-level="1"></span>
        <span class="hm-legend" data-level="2"></span>
        <span class="hm-legend" data-level="3"></span>
        <span class="hm-legend" data-level="4"></span>
        <span>More</span>
      </div>
    </div>
    <div class="mt-4 overflow-x-auto">
      <svg class="hm-svg" viewBox="0 0 ${WEEKS * 14} ${DAYS * 14}" width="${WEEKS * 14}" height="${DAYS * 14}" role="img" aria-label="Contribution activity heatmap (sample data)">
        ${grid}
      </svg>
    </div>
    <p class="mt-3 font-mono text-[11px] text-content-faint">// sample data — swap mockYear() for the GitHub contributions API</p>`;
}
