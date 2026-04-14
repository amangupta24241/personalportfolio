/**
 * INTERACTIVITY & EVENT HANDLERS
 * Brain of the application.
 */

export const setupImpactCounter = () => {
  let count = 0
  const counterBtn = document.querySelector('#impact-btn')
  const counterText = document.querySelector('#counter')
  if (!counterBtn || !counterText) return

  counterBtn.addEventListener('click', () => {
    count++
    counterText.textContent = count
    counterBtn.style.transform = 'scale(1.1)'
    setTimeout(() => counterBtn.style.transform = 'scale(1)', 100)
  })
}

export const setupContactForm = (onBack) => {
  const form = document.getElementById('inquiry-form')
  const success = document.getElementById('form-success')
  const backBtn = document.getElementById('back-home-btn')

  if (!form || !success) return

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    form.style.display = 'none'
    success.style.display = 'block'
  })

  backBtn?.addEventListener('click', onBack)
}

export const setupProjectForm = (onBack) => {
  const form = document.getElementById('project-form')
  const success = document.getElementById('project-success')
  const backBtn = document.getElementById('back-home-project-btn')

  if (!form || !success) return

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    form.style.display = 'none'
    success.style.display = 'block'
  })

  backBtn?.addEventListener('click', onBack)
}

export const setupScrollAnimations = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-active')
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' })

  document.querySelectorAll('.slide-in-left, .slide-in-right, .fade-up, .zoom-in').forEach(el => observer.observe(el))
}

export const initNavbarLinks = (view, onSwitch) => {
  const navLinksContainer = document.querySelector('.nav-links')
  const mobileToggle = document.getElementById('mobile-nav-toggle')

  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active')
    })
  }

  document.querySelectorAll('[data-link]').forEach(link => {
    link.addEventListener('click', (e) => {
      navLinksContainer?.classList.remove('active')
      const target = link.getAttribute('data-link')
      const hash = link.getAttribute('href')

      if (target === 'home' && view !== 'home') {
        e.preventDefault()
        onSwitch('home', hash)
      } else if (target === 'socials') {
        e.preventDefault()
        onSwitch('socials')
      } else if (target === 'connect') {
        e.preventDefault()
        onSwitch('connect')
      }
    })
  })
}

export const initCustomCursor = () => {
  let cursor = document.querySelector('.custom-cursor')
  if (!cursor) {
    cursor = document.createElement('div')
    cursor.classList.add('custom-cursor')
    document.body.appendChild(cursor)

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`
      cursor.style.top = `${e.clientY}px`
    })
  }

  // Add hover effect to interactive elements dynamically
  const addHoverEffects = () => {
    const interactables = document.querySelectorAll('a, button, .gallery-item, .experience-card, .logo-icon')
    interactables.forEach(el => {
      if (!el.dataset.cursorHoverAttached) {
        el.dataset.cursorHoverAttached = "true"
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'))
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'))
      }
    })
  }

  // Call once, but allow it to be recalled when view changes
  addHoverEffects()
  return addHoverEffects
}

export const init3DEffects = () => {
  const cards = document.querySelectorAll('.glass-card, .gallery-item, .hero-image-box, .social-card')

  cards.forEach(card => {
    // Only attach if not already attached
    if (card.dataset.tiltAttached) return
    card.dataset.tiltAttached = "true"

    card.classList.add('tilt-card')
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const centerX = rect.width / 2
      const centerY = rect.height / 2

      const rotateX = ((y - centerY) / centerY) * -5
      const rotateY = ((x - centerX) / centerX) * 5

      card.style.setProperty('transform', `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`, 'important')
    })

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('transform', `translate(0, 0) scale(1)`, 'important')
    })
  })
}
