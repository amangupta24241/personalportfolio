/**
 * INTERACTIVITY & EVENT HANDLERS
 * Brain of the application.
 */

import { GALLERY_DATA } from './data'
import { renderGalleryItem } from './components'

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
      } else if (target === 'gallery') {
        e.preventDefault()
        onSwitch('gallery')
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

let cachedAddHoverEffects;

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

  cachedAddHoverEffects = addHoverEffects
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

export const setupGalleryPage = () => {
  const searchInput = document.getElementById('gallery-search')
  const filterTabs = document.querySelectorAll('.filter-tab')
  const grid = document.getElementById('gallery-grid-dynamic')
  const emptyState = document.getElementById('gallery-empty-state')

  if (!grid) return

  let activeCategory = 'All'
  let searchQuery = ''
  let filteredItems = [...GALLERY_DATA]

  // Function to render active gallery items
  const renderItems = () => {
    filteredItems = GALLERY_DATA.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category.split('/')[0].trim() === activeCategory
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.category.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })

    if (filteredItems.length === 0) {
      grid.style.display = 'none'
      emptyState.style.display = 'flex'
    } else {
      grid.style.display = ''
      emptyState.style.display = 'none'
      grid.innerHTML = filteredItems.map((item, index) => renderGalleryItem(item, index)).join('')
    }

    // Setup lightbox trigger and custom cursor / 3D effects on new elements
    setupLightboxTriggers()
    
    if (cachedAddHoverEffects) cachedAddHoverEffects()
    
    // Call scroll animation check
    setupScrollAnimations()
    
    // Call 3D effects
    init3DEffects()
  }

  // Setup search
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value
    renderItems()
  })

  // Setup filters
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'))
      tab.classList.add('active')
      activeCategory = tab.dataset.category
      renderItems()
    })
  })

  // Camera Metadata / EXIF presets generator
  const getExifData = (id) => {
    const presets = [
      { camera: 'Sony α7R IV • 50mm', aperture: 'f/1.8', shutter: '1/250s', iso: '100' },
      { camera: 'Fujifilm X-T4 • 35mm', aperture: 'f/2.8', shutter: '1/160s', iso: '320' },
      { camera: 'Sony α7R IV • 24-70mm', aperture: 'f/4.0', shutter: '1/125s', iso: '100' },
      { camera: 'Canon EOS R5 • 85mm', aperture: 'f/1.4', shutter: '1/400s', iso: '200' },
      { camera: 'Fujifilm X-T4 • 16-55mm', aperture: 'f/5.6', shutter: '1/80s', iso: '400' },
      { camera: 'Canon EOS R5 • 70-200mm', aperture: 'f/2.8', shutter: '1/500s', iso: '100' }
    ]
    return presets[id % presets.length]
  }

  // Lightbox logic
  const lightbox = document.getElementById('gallery-lightbox')
  const lightboxImg = document.getElementById('lightbox-img')
  const lightboxTitle = document.getElementById('lightbox-title')
  const lightboxCategory = document.getElementById('lightbox-category')
  const exifCamera = document.getElementById('exif-camera')
  const exifAperture = document.getElementById('exif-aperture')
  const exifShutter = document.getElementById('exif-shutter')
  const exifIso = document.getElementById('exif-iso')
  const closeBtn = document.getElementById('lightbox-close-btn')
  const prevBtn = document.getElementById('lightbox-prev-btn')
  const nextBtn = document.getElementById('lightbox-next-btn')

  let currentImgIndex = -1

  const openLightbox = (index) => {
    if (index < 0 || index >= filteredItems.length) return
    currentImgIndex = index
    const item = filteredItems[index]
    
    lightboxImg.src = item.image
    lightboxTitle.textContent = item.title
    lightboxCategory.textContent = item.category

    const exif = getExifData(item.id)
    exifCamera.textContent = exif.camera
    exifAperture.textContent = exif.aperture
    exifShutter.textContent = exif.shutter
    exifIso.textContent = exif.iso

    lightbox.style.display = 'flex'
    document.body.style.overflow = 'hidden' // Disable scrolling on main page
  }

  const closeLightbox = () => {
    lightbox.style.display = 'none'
    document.body.style.overflow = '' // Re-enable scrolling
  }

  const showNextImg = () => {
    if (filteredItems.length === 0) return
    let nextIndex = currentImgIndex + 1
    if (nextIndex >= filteredItems.length) nextIndex = 0
    openLightbox(nextIndex)
  }

  const showPrevImg = () => {
    if (filteredItems.length === 0) return
    let prevIndex = currentImgIndex - 1
    if (prevIndex < 0) prevIndex = filteredItems.length - 1
    openLightbox(prevIndex)
  }

  const setupLightboxTriggers = () => {
    const itemElements = grid.querySelectorAll('.gallery-item')
    itemElements.forEach((el, index) => {
      el.addEventListener('click', () => openLightbox(index))
    })
  }

  // Event listeners for lightbox controls
  closeBtn?.addEventListener('click', closeLightbox)
  prevBtn?.addEventListener('click', showPrevImg)
  nextBtn?.addEventListener('click', showNextImg)

  // Close lightbox on clicking backdrop
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox()
    }
  })

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (lightbox && lightbox.style.display === 'flex') {
      if (e.key === 'Escape') closeLightbox()
      else if (e.key === 'ArrowRight') showNextImg()
      else if (e.key === 'ArrowLeft') showPrevImg()
    }
  }
  window.removeEventListener('keydown', handleKeyDown) // Avoid duplicate registration
  window.addEventListener('keydown', handleKeyDown)

  // Initial render
  renderItems()
}

