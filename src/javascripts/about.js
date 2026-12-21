var reasonRows = document.querySelectorAll('.about_reason_row')
var contactsCard = document.querySelector('.about_reason_contacts')
var repeat = document.querySelector('.about_reason_repeat')
var aboutPromise = document.querySelector('.about_promise')
var aboutAnswers = document.querySelector('.about_answers')
var aboutMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')
var waveFrame = null
var compactLayout = window.matchMedia('(width < 1200px)')
var mobileLayout = window.matchMedia('(width < 600px)')

repeat.append(contactsCard.cloneNode(true))

function updateWave() {
  waveFrame = null
  var bounds = aboutPromise.getBoundingClientRect()
  var viewportHeight = window.innerHeight
  var scrollInside = Math.max(-viewportHeight, Math.min(bounds.height, -bounds.top))
  var strength = compactLayout.matches ? 0.25 : 0.32
  if (mobileLayout.matches) strength = 0.13
  var offset = scrollInside * bounds.height * strength / (viewportHeight + bounds.height)

  aboutPromise.style.setProperty('--wave-offset', offset.toFixed(2) + 'px')
}

function scheduleWave() {
  if (waveFrame === null && aboutMotion.matches && aboutPromise.classList.contains('in_view')) {
    waveFrame = window.requestAnimationFrame(updateWave)
  }
}

var aboutObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    entry.target.classList.toggle('in_view', entry.isIntersecting)
  })
  scheduleWave()
}, { rootMargin: '100px 0px' })

reasonRows.forEach(function (row) {
  var track = row.querySelector('.about_reason_track')
  var copy = track.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  track.append(copy)
  row.classList.add('ready')
  aboutObserver.observe(row)
})

aboutObserver.observe(aboutPromise)
aboutObserver.observe(aboutAnswers)
window.addEventListener('scroll', scheduleWave, { passive: true })
window.addEventListener('resize', scheduleWave)
aboutMotion.addEventListener('change', scheduleWave)

var statScenes = document.querySelectorAll('.about_stat_scene')
var statObserver = new IntersectionObserver(function (entries) {
  if (!compactLayout.matches) return

  entries.forEach(function (entry) {
    entry.target.classList.toggle('is_active', entry.intersectionRatio >= 0.5)
  })
}, { threshold: 0.5 })

function updateStatEffects() {
  statObserver.disconnect()

  statScenes.forEach(function (scene) {
    scene.classList.remove('is_active')
    if (compactLayout.matches) {
      scene.removeAttribute('tabindex')
      statObserver.observe(scene)
    } else {
      scene.setAttribute('tabindex', '0')
    }
  })
}

compactLayout.addEventListener('change', updateStatEffects)
updateStatEffects()
