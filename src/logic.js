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

export const setupScrollAnimations = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-active')
      }
    })
  }, { threshold: 0.1 })
  
  document.querySelectorAll('.slide-in-left, .slide-in-right').forEach(el => observer.observe(el))
}

export const initNavbarLinks = (view, onSwitch) => {
  document.querySelectorAll('[data-link]').forEach(link => {
    link.addEventListener('click', (e) => {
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

  document.getElementById('nav-connect-btn')?.addEventListener('click', () => onSwitch('connect'))
}
