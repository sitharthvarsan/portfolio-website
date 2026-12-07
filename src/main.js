import './styles/main.css';
import { initTheme, initNav } from './ui/nav.js';
import { renderSkills } from './ui/skills.js';
import { initProjects } from './ui/projects.js';
import { renderCertificates } from './ui/certificates.js';
import { initModal } from './ui/modal.js';
import { initContact } from './ui/contact.js';
import { initChat } from './ui/chat.js';
import { initPalette } from './ui/palette.js';
import { initReveal } from './ui/reveal.js';

// JS is available — allow reveal animations.
document.documentElement.classList.remove('no-js');

// Theme must apply before paint-sensitive work.
initTheme();

const start = () => {
  renderSkills();
  initProjects();
  renderCertificates();
  initModal();
  initContact();
  initChat();
  initPalette();
  initNav();
  initReveal();

  // Footer year
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
