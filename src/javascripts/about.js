var reasonRows = document.querySelectorAll('.about_reason_row')
var contactsCard = document.querySelector('.about_reason_contacts')
var repeat = document.querySelector('.about_reason_repeat')
var aboutPromise = document.querySelector('.about_promise')
var aboutAnswers = document.querySelector('.about_answers')
var aboutMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')
var waveFrame = null
var touchEffects = window.matchMedia('(width < 1200px)')
var mobileCloud = window.matchMedia('(width < 600px)')

repeat.append(contactsCard.cloneNode(true))

function updateWave() {
  waveFrame = null
  var bounds = aboutPromise.getBoundingClientRect()
  var viewportHeight = window.innerHeight
  // При совпадении верхних краёв окна и секции облако занимает исходное положение.
  var scrollInside = Math.max(-viewportHeight, Math.min(bounds.height, -bounds.top))
  var strength = touchEffects.matches ? 0.25 : 0.32
  if (mobileCloud.matches) strength = 0.13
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

var tapTargets = '.about_stat_scene, .about_reason_face'
var statScenes = document.querySelectorAll('.about_stat_scene')
var reasonFaces = document.querySelectorAll('.about_reason_face')

function setEffect(target, active) {
  var item = target.closest('.about_reason_mood') || target
  item.classList.toggle('is_active', active)
  if (target.hasAttribute('aria-pressed')) target.setAttribute('aria-pressed', active)
}

function toggleEffect(target) {
  var item = target.closest('.about_reason_mood') || target
  var active = !item.classList.contains('is_active')
  document.querySelectorAll('.about_stat_scene.is_active, .about_reason_mood.is_active')
    .forEach(function (item) {
      setEffect(item.querySelector('.about_reason_face') || item, false)
    })
  setEffect(target, active)
}

function updateTouchEffects() {
  statScenes.forEach(function (scene) {
    scene.setAttribute('role', touchEffects.matches ? 'button' : 'img')
    if (touchEffects.matches) {
      scene.setAttribute('aria-pressed', scene.classList.contains('is_active'))
    } else {
      scene.removeAttribute('aria-pressed')
    }
  })

  reasonFaces.forEach(function (face) {
    if (face.closest('.about_reason_run[aria-hidden]')) return
    var mood = face.closest('.about_reason_mood')
    if (touchEffects.matches) {
      mood.removeAttribute('aria-hidden')
      face.setAttribute('role', 'button')
      face.setAttribute('tabindex', '0')
      face.setAttribute('aria-pressed', mood.classList.contains('is_active'))
      face.setAttribute('aria-label', mood.querySelector('.sticker').textContent.trim())
    } else {
      mood.setAttribute('aria-hidden', 'true')
      face.removeAttribute('role')
      face.removeAttribute('tabindex')
      face.removeAttribute('aria-pressed')
      face.removeAttribute('aria-label')
    }
  })
}

document.addEventListener('click', function (event) {
  if (!touchEffects.matches) return
  var target = event.target.closest(tapTargets)
  if (target) toggleEffect(target)
})

document.addEventListener('keydown', function (event) {
  if (!touchEffects.matches || !event.target.matches(tapTargets)) return
  if (event.key !== 'Enter' && event.key !== ' ') return
  event.preventDefault()
  toggleEffect(event.target)
})

touchEffects.addEventListener('change', updateTouchEffects)
updateTouchEffects()
