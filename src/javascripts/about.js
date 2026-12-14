var reasonRows = document.querySelectorAll('.about_reason_row')
var contactsCard = document.querySelector('.about_reason_contacts')
var repeat = document.querySelector('.about_reason_repeat')
var aboutPromise = document.querySelector('.about_promise')
var aboutWave = aboutPromise.querySelector('.about_promise_wave')
var aboutAnswers = document.querySelector('.about_answers')
var aboutMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')
var waveFrame = null

repeat.append(contactsCard.cloneNode(true))

function updateWave() {
  waveFrame = null
  var bounds = aboutPromise.getBoundingClientRect()
  var viewportHeight = window.innerHeight
  // При совпадении верхних краёв окна и секции облако занимает исходное положение.
  var scrollInside = Math.max(-viewportHeight, Math.min(bounds.height, -bounds.top))
  var offset = scrollInside * bounds.height * 0.32 / (viewportHeight + bounds.height)

  aboutWave.style.setProperty('--wave-offset', offset.toFixed(2) + 'px')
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
