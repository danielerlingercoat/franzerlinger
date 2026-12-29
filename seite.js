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
  function mark() {
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === (location.hash || '#home')))
  }
  mark()
  window.addEventListener('hashchange', mark)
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
