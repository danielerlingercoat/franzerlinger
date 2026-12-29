const menu = document.querySelector('#menu')
const toggle = open => menu.setAttribute('aria-expanded', String(open))
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true')
document.querySelector('nav').onclick = () => toggle(false)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggle(false)
    menu.focus()
  }
})
const photo = document.querySelector('#stadt')
if (photo) {
  // Preserve links to sections of the previous single-page version.
  const followSection = () => {
    const key = location.hash.slice(1)
    if (['leistungen','uebermich','partner','kontakt'].includes(key)) {
      location.replace(key + '.html')
    } else if (['immobilien','finanzierung'].includes(key)) {
      location.replace('leistungen.html#' + key)
    }
  }
  followSection()
  window.addEventListener('hashchange', followSection)
  let current = 1
  document.querySelectorAll('.controls button').forEach((button, index) => {
    button.onclick = () => {
      current = (current + (index ? 0 : 1)) % 3 + 1
      const base = 'bilder/wien' + current
      photo.srcset = base + '-800.webp 800w, ' + base + '-1920.webp 1920w'
      photo.src = base + '-1920.webp'
      document.querySelector('output').textContent = '0' + current
    }
  })
}
