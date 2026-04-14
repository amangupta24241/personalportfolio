import './style.css'
import { renderHome, renderConnect, renderContactInfo, renderStartProject } from './views'
import { setupImpactCounter, setupContactForm, setupScrollAnimations, initNavbarLinks, initCustomCursor, init3DEffects, setupProjectForm } from './logic'

/**
 * APP ENTRY POINT & ROUTER
 * Orchestrates the rendering and logic of the application.
 */

let refreshCursorTargets;

const switchView = (view, hash = null) => {
  const app = document.querySelector('#app')
  window.scrollTo(0, 0)
  
  // Render Template
  if (view === 'home') app.innerHTML = renderHome()
  else if (view === 'socials') app.innerHTML = renderContactInfo()
  else if (view === 'start-project') app.innerHTML = renderStartProject()
  else app.innerHTML = renderConnect()

  // Initialize View Logic
  initNavbarLinks(view, (nextView, nextHash) => {
    switchView(nextView, nextHash)
  })

  if (view === 'home') {
    setupImpactCounter()
    document.getElementById('explore-btn')?.addEventListener('click', () => {
      switchView('start-project')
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

  if (view === 'start-project') {
    setupProjectForm(() => switchView('home'))
  }

  // Always setup scroll animations and aesthetic effects for the new view
  setupScrollAnimations()
  init3DEffects()
  if (refreshCursorTargets) refreshCursorTargets()
}

// Kick off the application
document.addEventListener('DOMContentLoaded', () => {
  refreshCursorTargets = initCustomCursor()
  switchView('home')
})
