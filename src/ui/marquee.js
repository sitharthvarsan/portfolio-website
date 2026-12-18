import { TECH_LOGOS } from '../data/projects.js';

export function renderMarquee() {
  const track = document.getElementById('marquee-track');
  if (!track) return;
  const names = Object.values(TECH_LOGOS);
  const imgs = names
    .map(
      (f) =>
        `<img src="/assets/certificate/image/logo/${f}.png" alt="${f}" loading="lazy" width="30" height="30" />`
    )
    .join('');
  // Duplicate the set so the -50% translate loops seamlessly.
  track.innerHTML = imgs + imgs;
}
