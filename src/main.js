import './style.css'
import { renderHome, renderConnect, renderContactInfo, renderStartProject, renderGalleryPage } from './views'
import { setupImpactCounter, setupContactForm, setupScrollAnimations, initNavbarLinks, initCustomCursor, init3DEffects, setupProjectForm, setupGalleryPage } from './logic'

/**
 * APP ENTRY POINT & ROUTER
 * Orchestrates the rendering and logic of the application.
 */

let refreshCursorTargets;

const switchView = (view, hash = null, updateHistory = true) => {
  const app = document.querySelector('#app')
  window.scrollTo(0, 0)

  // Render Template
  if (view === 'home') app.innerHTML = renderHome()
  else if (view === 'gallery') app.innerHTML = renderGalleryPage()
  else if (view === 'socials') app.innerHTML = renderContactInfo()
  else if (view === 'start-project') app.innerHTML = renderStartProject()
  else app.innerHTML = renderConnect()

  // Update browser address bar and history state
  if (updateHistory) {
    let targetPath = '/'
    if (view === 'gallery') targetPath = '/gallery'
    else if (view === 'socials') targetPath = '/socials'
    else if (view === 'connect') targetPath = '/connect'
    else if (view === 'start-project') targetPath = '/start-project'

    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view }, '', targetPath)
    }
  }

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

  if (view === 'gallery') {
    setupGalleryPage()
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

  const path = window.location.pathname
  let initialView = 'home'
  if (path === '/gallery') initialView = 'gallery'
  else if (path === '/socials') initialView = 'socials'
  else if (path === '/connect') initialView = 'connect'
  else if (path === '/start-project') initialView = 'start-project'

  window.history.replaceState({ view: initialView }, '', path)
  switchView(initialView, null, false)
})

window.addEventListener('popstate', (e) => {
  const view = e.state?.view || 'home'
  switchView(view, null, false)
})
