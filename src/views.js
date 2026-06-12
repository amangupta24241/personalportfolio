/**
 * FULL PAGE VIEWS
 * Combined templates for Home and Connect pages.
 */

import { renderNavbar, renderFooter, renderGalleryItem, renderExperienceCard } from './components'
import { GALLERY_DATA, EXPERIENCE_DATA, CONTACT_CONFIG } from './data'

export const renderHome = () => `
  ${renderNavbar('home')}
  <main id="main-content">
    <section id="hero" class="hero-redesign">
      <div class="hero-top slide-in-bottom">
        <h1 class="hero-massive-name">AMAN GUPTA</h1>
        <div class="hero-tags">
          <span>#FULL-STACK</span>
          <span>#MERN STACK</span>
          <span>#DEVELOPMENT</span>
          <span>#WEB DESIGN</span>
        </div>
      </div>
      
      <div class="hero-bottom">
        <div class="hero-intro slide-in-left">
          <p>
            Welcome to my portfolio! I'm Aman Gupta, a Full-Stack developer & engineering student. 
            I craft visually stunning, functional websites and applications that deliver exceptional user experiences.
          </p>
          <button class="yellow-btn" id="explore-btn">Start a Project Now ↗</button>
        </div>
        <div class="hero-image-box slide-in-right">
          <div class="dotted-bg"></div>
          <img src="/aman_hero.jpg" alt="Aman Gupta">
        </div>
      </div>
      
      <div class="hero-testimonials fade-up">
        <div class="testimoial-item">
          <div class="stars">★★★★★</div>
          <p>"Navigating the portfolio feels natural. Everything aligned and easy to use."</p>
        </div>
        <div class="testimoial-item">
          <div class="stars">★★★★★</div>
          <p>"Aman captured our vision, turning it into a polished website."</p>
        </div>
        <div class="testimoial-item">
          <div class="stars">★★★★★</div>
          <p>"The experience feels smooth, fast, exactly how a modern site should be."</p>
        </div>
      </div>
    </section>

    <section id="about" class="glass-card">
      <div class="about-container">
        <div class="about-image-wrapper slide-in-left">
          <img src="/linkdin.png" alt="Aman Gupta Professional Look">
        </div>
        <div class="about-content slide-in-right">
          <h2>ABOUT ME</h2>
          <p class="about-text">
            I am a passionate Computer Science student at **SAGE University, Indore**, currently diving deep into **Full-Stack Development**. I am honing my skills in the **MERN Stack** (MongoDB, Express.js, React, Node.js) through professional certification at SSI Digital Academy.
          </p>
          <p class="about-text">
            I love the challenge of building scalable web applications and blending technical logic with clean design. When I’m not coding, you’ll likely find me behind a camera lens, capturing the world through **photography**, which helps me maintain a sharp eye for detail in both art and code.
          </p>
          <div class="stats-grid">
            <div class="stat-item"><span class="stat-number">50+</span><span class="stat-label">Projects Built</span></div>
            <div class="stat-item"><span class="stat-number">100k+</span><span class="stat-label">Lines of Code</span></div>
            <div class="stat-item"><span class="stat-number">500+</span><span class="stat-label">GitHub Stars</span></div>
          </div>
        </div>
      </div>
    </section>

    <section id="gallery" class="gallery-section">
      <h2 class="section-title fade-up">GALLERY PREVIEW</h2>
      <div class="gallery-grid">
        ${GALLERY_DATA.slice(0, 8).map((item, index) => renderGalleryItem(item, index)).join('')}
      </div>
      <div style="text-align: center; margin-top: 40px;" class="fade-up">
        <button class="yellow-btn" data-link="gallery" id="view-full-gallery-btn">Explore Full Gallery ↗</button>
      </div>
    </section>

    <section id="experience">
      <h2 class="section-title fade-up">TECH STACK & PROJECTS</h2>
      <div class="experience-grid">
        ${EXPERIENCE_DATA.map((card, index) => renderExperienceCard(card, index)).join('')}
      </div>
    </section>

    <section id="philosophy" class="fade-up philosophy-section">
      <h2 style="color: var(--primary);">"•Design•Develop•Deploy"</h2>
      <p class="philosophy-quote">
        "Code is like photography; it's all about the right perspective and attention to the smallest details."
      </p>
    </section>
  </main>
  ${renderFooter()}
`

export const renderConnect = () => `
  ${renderNavbar('connect')}
  <main id="main-content" class="connect-page">
    <section id="connect" class="fade-up">
      <div class="connect-header">
        <h1 class="hero-title"><span class="highlight">LET'S</span> CONNECT.</h1>
        <p class="tagline">Have a project in mind? Let's build something extraordinary together.</p>
      </div>

      <div class="glass-card contact-form-container">
        <form id="inquiry-form" class="connect-form">
          <div class="form-grid">
            <div class="form-group">
              <label for="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" required>
            </div>
            <div class="form-group">
              <label for="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" required>
            </div>
            <div class="form-group full-width">
              <label for="subject">Inquiry Type</label>
              <select id="subject" name="subject" required>
                <option value="" disabled selected>Select an option</option>
                <option value="project">New Project</option>
                <option value="collaboration">Collaboration</option>
                <option value="photography">Photography Inquiry</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label for="message">Your Message</label>
              <textarea id="message" name="message" rows="5" placeholder="Tell me about your vision..." required></textarea>
            </div>
          </div>
          <button type="submit" class="glow-btn submit-btn">Send Message</button>
        </form>
        
        <div id="form-success" class="success-message" style="display: none;">
          <div class="success-icon">✓</div>
          <h3>Message Sent!</h3>
          <p>Thank you for reaching out. I'll get back to you shortly.</p>
          <button class="glow-btn" id="back-home-btn" style="margin-top: 30px;">Back to Gallery</button>
        </div>
      </div>
    </section>
  </main>
  ${renderFooter()}
`

const renderSocialCard = (social) => `
  <a href="${social.url}" target="_blank" class="social-card glass-card fade-up" style="--brand-color: ${social.color}">
    ${social.profilePic ?
    `<div class="profile-pic-container"><img src="${social.profilePic}" alt="${social.name} Profile" class="social-profile-pic"></div>` :
    `<i class="fa-brands ${social.icon} social-icon"></i>`
  }
    <div class="social-info">
      <h3>${social.name}</h3>
      <span>Connect on ${social.name}</span>
    </div>
    <i class="fa-solid fa-arrow-up-right-from-square arrow-icon"></i>
  </a>
`

export const renderContactInfo = () => `
  ${renderNavbar('socials')}
  <main id="main-content" class="socials-page">
    <section id="socials" class="fade-up">
      <div class="socials-header">
        <h1 class="hero-title"><span class="highlight">CONTACT</span> DETAILS.</h1>
        <p class="tagline">Direct channels to reach me or follow my journey across the web.</p>
      </div>



      <div class="social-grid primary">
        ${CONTACT_CONFIG.socials.slice(0, 3).map(social => renderSocialCard(social)).join('')}
      </div>
      <div class="social-grid others">
        ${CONTACT_CONFIG.socials.slice(3).map(social => renderSocialCard(social)).join('')}
      </div>
    </section>
  </main>
  ${renderFooter()}
`

export const renderStartProject = () => `
  ${renderNavbar('connect')}
  <main id="main-content" class="start-project-page connect-page">
    <section id="start-project" class="fade-up">
      <div class="connect-header">
        <h1 class="hero-title"><span class="highlight">START YOUR</span> PROJECT.</h1>
        <p class="tagline">Let's build something extraordinary. Fill out the details below to give me an idea of your vision.</p>
      </div>

      <div class="glass-card contact-form-container">
        <form id="project-form" class="connect-form">
          <div class="form-grid">
            <div class="form-group full-width">
              <label for="company">Client / Company Name</label>
              <input type="text" id="company" name="company" placeholder="Your Name or Company" required>
            </div>
            <div class="form-group full-width">
              <label for="project-title">Project Title / Idea</label>
              <input type="text" id="project-title" name="project-title" placeholder="E.g. E-Commerce Redesign" required>
            </div>
            <div class="form-group">
              <label for="budget">Estimated Budget</label>
              <select id="budget" name="budget" required>
                <option value="" disabled selected>Select range</option>
                <option value="under500">Under $500</option>
                <option value="500-1k">$500 - $1,000</option>
                <option value="1k-5k">$1,000 - $5,000</option>
                <option value="5k+">$5,000+</option>
              </select>
            </div>
            <div class="form-group">
              <label for="timeline">Desired Timeline</label>
              <select id="timeline" name="timeline" required>
                <option value="" disabled selected>Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1month">Within 1 month</option>
                <option value="1-3months">1-3 months</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
            <div class="form-group full-width">
              <label for="project-details">Detailed Requirements</label>
              <textarea id="project-details" name="project-details" rows="6" placeholder="Describe the core features, target audience, and any design inspiration..." required></textarea>
            </div>
          </div>
          <button type="submit" class="glow-btn submit-btn" style="width: 100%; margin-top: 20px;">Submit Project Details</button>
        </form>
        
        <div id="project-success" class="success-message" style="display: none; text-align: center;">
          <div class="success-icon" style="color: var(--primary); font-size: 3rem; margin-bottom: 20px;">✓</div>
          <h3 style="color: var(--primary); font-size: 2rem; margin-bottom: 15px;">Project Inquiry Received!</h3>
          <p style="font-size: 1.1rem; color: var(--text-muted);">Thank you for sharing your vision. I'll review these details and get back to you within 24 hours to schedule a discovery call.</p>
          <button class="glow-btn" id="back-home-project-btn" style="margin-top: 30px;">Back to Home</button>
        </div>
      </div>
    </section>
  </main>
  ${renderFooter()}
`

export const renderGalleryPage = () => {
  const categories = ['All', ...new Set(GALLERY_DATA.map(item => item.category.split('/')[0].trim()))]

  return `
    ${renderNavbar('gallery')}
    <main id="main-content" class="gallery-page-container">
      <section id="gallery-hero" class="fade-up">
        <div class="gallery-hero-content">
          <h1 class="hero-title"><span class="highlight">CREATIVE</span> GALLERY.</h1>
          <p class="tagline">A visual journey through landscapes, architecture, and daily life, captured through my lens.</p>
        </div>
        
        <div class="gallery-controls-wrapper glass-card">
          <div class="search-box-container">
            <i class="fa-solid fa-magnifying-glass search-icon"></i>
            <input type="text" id="gallery-search" placeholder="Search by title or category...">
          </div>
          <div class="filter-tabs-container">
            ${categories.map((cat, idx) => `
              <button class="filter-tab ${idx === 0 ? 'active' : ''}" data-category="${cat}">
                ${cat}
              </button>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="gallery-content-section">
        <div id="gallery-grid-dynamic" class="gallery-grid-dynamic fade-up">
          <!-- Rendered dynamically by logic.js -->
        </div>
        <div id="gallery-empty-state" class="gallery-empty-state" style="display: none;">
          <i class="fa-solid fa-camera-retro empty-icon"></i>
          <h3>No images found</h3>
          <p>Try searching for a different keyword or category.</p>
        </div>
      </section>
    </main>

    <!-- Premium Lightbox Modal -->
    <div id="gallery-lightbox" class="lightbox-modal" style="display: none;">
      <button class="lightbox-close" id="lightbox-close-btn" aria-label="Close Lightbox">&times;</button>
      
      <button class="lightbox-nav prev" id="lightbox-prev-btn" aria-label="Previous Image">
        <i class="fa-solid fa-chevron-left"></i>
      </button>
      
      <div class="lightbox-content-container">
        <div class="lightbox-image-wrapper">
          <img id="lightbox-img" src="" alt="Lightbox image">
        </div>
        <div class="lightbox-details-panel glass-card">
          <div class="details-text">
            <h3 id="lightbox-title">Image Title</h3>
            <span id="lightbox-category" class="category-badge">Category</span>
          </div>
          
          <!-- Photography Metadata / EXIF Info -->
          <div class="exif-data-grid">
            <div class="exif-item">
              <i class="fa-solid fa-camera"></i>
              <div>
                <span class="exif-label">Camera</span>
                <span class="exif-val" id="exif-camera">Sony α7R IV</span>
              </div>
            </div>
            <div class="exif-item">
              <i class="fa-solid fa-bullseye"></i>
              <div>
                <span class="exif-label">Aperture</span>
                <span class="exif-val" id="exif-aperture">f/2.8</span>
              </div>
            </div>
            <div class="exif-item">
              <i class="fa-solid fa-stopwatch"></i>
              <div>
                <span class="exif-label">Shutter</span>
                <span class="exif-val" id="exif-shutter">1/160s</span>
              </div>
            </div>
            <div class="exif-item">
              <i class="fa-solid fa-gauge"></i>
              <div>
                <span class="exif-label">ISO</span>
                <span class="exif-val" id="exif-iso">100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <button class="lightbox-nav next" id="lightbox-next-btn" aria-label="Next Image">
        <i class="fa-solid fa-chevron-right"></i>
      </button>
    </div>

    ${renderFooter()}
  `
}

