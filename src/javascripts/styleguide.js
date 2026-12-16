import wordmarkSvg from '../images/styleguide_wordmark.svg?url'
import wordmarkPng from '../images/styleguide_wordmark.png?url'
import palmSvg from '../images/logo_mark.svg?url'
import palmPng from '../images/styleguide_palm.png?url'

var downloadUrls = { wordmarkSvg, wordmarkPng, palmSvg, palmPng }
document.querySelectorAll('[data-download]').forEach(function (link) {
  link.href = downloadUrls[link.dataset.download]
})

var styleguideMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')
var wordmark = document.querySelector('.styleguide_wordmark')
var wordmarkBlock = document.querySelector('.styleguide_wordmark_block')
var markScene = document.querySelector('.styleguide_mark_scene')
var guideLinks = Array.from(document.querySelectorAll('.styleguide_toc a'))
var guideSections = guideLinks.map(function (link) {
  return document.querySelector(link.hash)
})
var guideFrame = null
var activeGuideSection = -1

function updateStyleguide() {
  guideFrame = null
  var section = 0
  var readingLine = window.innerHeight * 0.32
  guideSections.forEach(function (element, index) {
    if (element.getBoundingClientRect().top <= readingLine) section = index
  })
  if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    section = guideSections.length - 1
  }
  if (section !== activeGuideSection) {
    activeGuideSection = section
    guideLinks.forEach(function (link, index) {
      if (index === section) link.setAttribute('aria-current', 'location')
      else link.removeAttribute('aria-current')
    })
  }

  if (!styleguideMotion.matches) {
    wordmark.style.removeProperty('--wordmark-progress')
    return
  }

  var viewport = window.innerHeight
  var top = wordmark.getBoundingClientRect().top
  var progress = (viewport * 0.88 - top) / (viewport * 0.52)
  wordmark.style.setProperty('--wordmark-progress', Math.min(1, Math.max(0, progress)))
}

function scheduleStyleguide() {
  if (guideFrame === null) guideFrame = window.requestAnimationFrame(updateStyleguide)
}

window.addEventListener('scroll', scheduleStyleguide, { passive: true })
window.addEventListener('resize', scheduleStyleguide)
styleguideMotion.addEventListener('change', scheduleStyleguide)
updateStyleguide()

var heroObserver = new IntersectionObserver(function (entries) {
  entries[0].target.classList.toggle('in_view', entries[0].isIntersecting)
})
heroObserver.observe(document.querySelector('.styleguide_hero'))

var wordmarkObserver = new IntersectionObserver(function (entries) {
  wordmarkBlock.classList.toggle('in_view', entries[0].isIntersecting)
})
wordmarkObserver.observe(wordmark)

markScene.addEventListener('pointermove', function (event) {
  if (event.pointerType !== 'mouse' || !styleguideMotion.matches) return

  var bounds = markScene.getBoundingClientRect()
  var x = (event.clientX - bounds.left) / bounds.width - 0.5
  var y = (event.clientY - bounds.top) / bounds.height - 0.5
  markScene.style.setProperty('--mark-x', (-56 * y).toFixed(2) + 'deg')
  markScene.style.setProperty('--mark-y', (64 * x).toFixed(2) + 'deg')
})

markScene.addEventListener('pointerleave', function () {
  markScene.style.removeProperty('--mark-x')
  markScene.style.removeProperty('--mark-y')
})

var gradientButtons = document.querySelectorAll('.styleguide_gradient_toggle')
gradientButtons.forEach(function (button) {
  var gradient = document.getElementById(button.getAttribute('aria-controls'))
  button.addEventListener('click', function () {
    gradient.hidden = !gradient.hidden
    button.setAttribute('aria-expanded', !gradient.hidden)
    button.textContent = gradient.hidden ? 'раскрыть' : 'скрыть'
  })
})

var copyButtons = document.querySelectorAll('.styleguide_copy')
copyButtons.forEach(function (button) {
  var color = button.dataset.color
  var resetLabel
  button.setAttribute('aria-label', 'Скопировать ' + color)

  button.addEventListener('click', async function () {
    clearTimeout(resetLabel)
    try {
      await navigator.clipboard.writeText(color)
      button.textContent = 'скопировано'
      button.setAttribute('aria-label', 'Скопировано ' + color)
    } catch (error) {
      button.textContent = 'не удалось'
      button.setAttribute('aria-label', 'Не удалось скопировать ' + color)
    }
    resetLabel = setTimeout(function () {
      button.textContent = 'скопировать'
      button.setAttribute('aria-label', 'Скопировать ' + color)
    }, 1400)
  })
})
