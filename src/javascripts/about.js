var reasonRows = document.querySelectorAll('.aboutReasonRow')
var contactsCard = document.querySelector('.aboutReasonContacts')
var repeat = document.querySelector('.aboutReasonRepeat')
var aboutPromise = document.querySelector('.aboutPromise')
var aboutWave = aboutPromise.querySelector('.aboutPromiseWave')
var aboutAnswers = document.querySelector('.aboutAnswers')
var aboutMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')
var waveFrame = null

repeat.append(contactsCard.cloneNode(true))

function updateWave() {
  waveFrame = null
  var bounds = aboutPromise.getBoundingClientRect()
  var viewportHeight = window.innerHeight
  // При совпадении верхних краёв окна и секции облако занимает исходное положение.
  var scrollInside = Math.max(-viewportHeight, Math.min(bounds.height, -bounds.top))
  var offset = scrollInside * bounds.height * 0.15 / (viewportHeight + bounds.height)

  aboutWave.style.setProperty('--wave-offset', offset.toFixed(2) + 'px')
}

function scheduleWave() {
  if (waveFrame === null && aboutMotion.matches && aboutPromise.classList.contains('inView')) {
    waveFrame = window.requestAnimationFrame(updateWave)
  }
}

var aboutObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    entry.target.classList.toggle('inView', entry.isIntersecting)
  })
  scheduleWave()
}, { rootMargin: '100px 0px' })

reasonRows.forEach(function (row) {
  var track = row.querySelector('.aboutReasonTrack')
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
