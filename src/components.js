/**
 * REUSABLE UI COMPONENTS
 * Small, modular HTML building blocks.
 */

import { CONTACT_CONFIG } from './data'

export const renderNavbar = (activeView = 'home') => {
  const getActiveClass = (view) => activeView === view ? 'active' : '';
  return `
  <nav>
    <div class="logo">
      <div class="logo-icon">
        <img src="/aman_hero.jpg" alt="Aman">
      </div>
      Engineer__whoclicks
    </div>
    <div class="nav-links">
      <a href="#" data-link="home" class="${getActiveClass('home')}">HOME</a>
      <a href="#about" data-link="home">ABOUT</a>
      <a href="#" data-link="gallery" class="${getActiveClass('gallery')}">GALLERY</a>
      <a href="#experience" data-link="home">PROJECTS</a>
      <a href="#" data-link="socials" class="${getActiveClass('socials')}">SOCIALS</a>
      <a href="#" data-link="connect" class="${getActiveClass('connect')}">CONTACT</a>
    </div>
    <div class="mobile-nav-toggle" id="mobile-nav-toggle">
      <i class="fa-solid fa-bars"></i>
    </div>
  </nav>
`}

export const renderFooter = () => `
  <footer class="site-footer">
    <div class="footer-cta">
      <h2>Reach Out to me!</h2>
      <p>Discuss a project or just want to say hi? My inbox is open for all.</p>
      <button class="glow-btn" data-link="connect" style="margin-top: 20px; font-size: 1.1rem; padding: 14px 38px;">
        Let's Connect
      </button>
      <br><br>
      <strong>"Software Engineer @Aman gupta"</strong>
    </div>



    <div class="footer-social-links">
      ${CONTACT_CONFIG.socials.map((social) => `
        <a href="${social.url}" target="_blank" rel="noreferrer" aria-label="${social.name}">
          <i class="fa-brands ${social.icon}"></i>
        </a>
      `).join('')}
    </div>

    <p class="footer-note">Made with ❤️ by Engineer__whoclicks Team</p>
  </footer>
`

export const renderGalleryItem = (item, index = 0) => {
  const delay = (index % 4) * 0.1;
  return `
  <div class="gallery-item zoom-in" style="transition-delay: ${delay}s">
    <img src="${item.image}" alt="${item.title}">
    <div class="gallery-overlay">
      <h3>${item.title}</h3>
      <span>${item.category}</span>
    </div>
  </div>
`};

export const renderExperienceCard = (card, index = 0) => {
  const delay = (index % 3) * 0.15;
  return `
  <div class="experience-card glass-card fade-up" style="transition-delay: ${delay}s">
    <h3>${card.title}</h3>
    <p class="stat-label">${card.tags}</p>
    <p style="margin-top: 10px; color: var(--text-muted);">${card.desc}</p>
  </div>
`};
