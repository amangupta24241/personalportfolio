import './style.css'
import { renderHome, renderConnect, renderContactInfo } from './views'
import { setupImpactCounter, setupContactForm, setupScrollAnimations, initNavbarLinks } from './logic'

/**
 * APP ENTRY POINT & ROUTER
 * Orchestrates the rendering and logic of the application.
 */

const switchView = (view, hash = null) => {
  const app = document.querySelector('#app')
  window.scrollTo(0, 0)
  
  // Render Template
  if (view === 'home') app.innerHTML = renderHome()
  else if (view === 'socials') app.innerHTML = renderContactInfo()
  else app.innerHTML = renderConnect()

  // Initialize View Logic
  initNavbarLinks(view, (nextView, nextHash) => {
    switchView(nextView, nextHash)
  })

  if (view === 'home') {
    setupImpactCounter()
    document.getElementById('explore-btn')?.addEventListener('click', () => {
      document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })
    })
    
    // Handle anchor scrolling after initial render/switch
    if (hash && hash.startsWith('#') && hash !== '#') {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  if (view === 'connect') {
    setupContactForm(() => switchView('home'))
  }

  // Always setup scroll animations for the new view
  setupScrollAnimations()
}

// Kick off the application
document.addEventListener('DOMContentLoaded', () => {
  switchView('home')
})
