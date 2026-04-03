/**
 * REUSABLE UI COMPONENTS
 * Small, modular HTML building blocks.
 */

import { CONTACT_CONFIG } from './data'

export const renderNavbar = () => `
  <nav>
    <div class="logo">Engineer__whoclicks</div>
    <div class="nav-links">
      <a href="#" data-link="home">Home</a>
      <a href="#about" data-link="home">About</a>
      <a href="#gallery" data-link="home">Gallery</a>
      <a href="#experience" data-link="home">Experience</a>
      <a href="#" data-link="socials">Socials</a>
      <a href="#" data-link="connect">Contact</a>
    </div>
    <button class="glow-btn" id="nav-connect-btn">Let's Connect</button>
  </nav>
`

export const renderFooter = () => `
  <footer class="site-footer">
    <div class="footer-cta">
      <h2>Reach Out to me!</h2>
      <p>Discuss a project or just want to say hi? My inbox is open for all.</p>
      <strong>"Software Engineer @Engineer__whoclicks | building refactornow.dev"</strong>
    </div>

    <div class="footer-meta">
      <span><i class="fa-solid fa-location-dot"></i> Remote</span>
      <span>Open for opportunities: No</span>
    </div>

    <div class="footer-social-links">
      ${CONTACT_CONFIG.socials.map((social) => `
        <a href="${social.url}" target="_blank" rel="noreferrer" aria-label="${social.name}">
          <i class="fa-brands ${social.icon}"></i>
        </a>
      `).join('')}
    </div>

    <p class="footer-note">Made with ❤️ by DeveloperFolio Team · Theme by developerFolio</p>
  </footer>
`

export const renderGalleryItem = (item) => `
  <div class="gallery-item">
    <img src="${item.image}" alt="${item.title}">
    <div class="gallery-overlay">
      <h3>${item.title}</h3>
      <span>${item.category}</span>
    </div>
  </div>
`

export const renderExperienceCard = (card) => `
  <div class="experience-card glass-card fade-up">
    <h3>${card.title}</h3>
    <p class="stat-label">${card.tags}</p>
    <p style="margin-top: 10px; color: var(--text-muted);">${card.desc}</p>
  </div>
`
