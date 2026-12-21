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
var guideList = document.querySelector('.styleguide_toc_list')
var guideScrollbar = document.querySelector('.styleguide_toc_scrollbar')
var guideCompact = window.matchMedia('(width < 1200px)')
var guideLinks = Array.from(guideList.querySelectorAll('a'))
var guideSections = guideLinks.map(function (link) {
  return document.querySelector(link.hash)
})
var guideFrame = null
var activeGuideSection = -1
var guideScrollbarTimer

function positionGuideScrollbar() {
  if (!guideCompact.matches) return
  var visibleWidth = guideList.clientWidth
  var totalWidth = guideList.scrollWidth
  var overflow = totalWidth - visibleWidth
  var trackWidth = guideScrollbar.clientWidth
  var width = overflow > 0 ? trackWidth * visibleWidth / totalWidth : 0
  var progress = overflow > 0 ? Math.min(1, Math.max(0, guideList.scrollLeft / overflow)) : 0
  guideScrollbar.style.setProperty('--styleguide-thumb-width', width + 'px')
  guideScrollbar.style.setProperty('--styleguide-thumb-offset', (trackWidth - width) * progress + 'px')
}

guideList.addEventListener('scroll', function () {
  if (!guideCompact.matches) return
  positionGuideScrollbar()
  guideList.classList.add('show_scrollbar')
  clearTimeout(guideScrollbarTimer)
  guideScrollbarTimer = setTimeout(function () {
    guideList.classList.remove('show_scrollbar')
  }, 500)
}, { passive: true })

window.addEventListener('resize', positionGuideScrollbar)
document.fonts.ready.then(positionGuideScrollbar)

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

    var activeLink = guideLinks[section]
    var bounds = guideList.getBoundingClientRect()
    var linkBounds = activeLink.getBoundingClientRect()
    if (linkBounds.left < bounds.left || linkBounds.right > bounds.right) {
      guideList.scrollBy({ left: linkBounds.left - bounds.left })
    }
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

var gradientToggles = document.querySelectorAll('.styleguide_gradient_toggle')
gradientToggles.forEach(function (button) {
  var gradient = document.getElementById(button.getAttribute('aria-controls'))
  button.addEventListener('click', function () {
    gradient.hidden = !gradient.hidden
    button.setAttribute('aria-expanded', !gradient.hidden)
    button.textContent = gradient.hidden ? 'раскрыть' : 'скрыть'
  })
})

var gradientHover = window.matchMedia('(hover: hover)')
var gradientButtons = document.querySelectorAll('.styleguide_gradient_button')

function setupGradientPicker(button) {
  var image = button.querySelector('img')
  var tooltip = button.querySelector('.styleguide_gradient_tooltip')
  var readout = tooltip.querySelector('.styleguide_gradient_hex')
  var canvas = document.createElement('canvas')
  var context = canvas.getContext('2d', { willReadFrequently: true })
  var sampledImage = ''

  function updateGradientHover() {
    button.disabled = !gradientHover.matches
  }

  button.addEventListener('pointermove', function (event) {
    if (
      !gradientHover.matches || event.pointerType !== 'mouse' ||
      !context || !image.naturalWidth
    ) return

    if (sampledImage !== image.currentSrc) {
      sampledImage = image.currentSrc
      canvas.width = 256
      canvas.height = Math.round(canvas.width * image.naturalHeight / image.naturalWidth)
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
    }

    var bounds = button.getBoundingClientRect()
    var x = event.clientX - bounds.left
    var y = event.clientY - bounds.top
    var column = Math.max(0, Math.min(canvas.width - 1, Math.floor(x * canvas.width / bounds.width)))
    var row = Math.max(0, Math.min(canvas.height - 1, Math.floor(y * canvas.height / bounds.height)))
    var pixel = context.getImageData(column, row, 1, 1).data
    if (pixel[3] < 225) return

    var hex = '#' + Array.from(pixel.slice(0, 3), function (channel) {
      return channel.toString(16).padStart(2, '0')
    }).join('').toUpperCase()
    var tooltipWidth = tooltip.offsetWidth
    var inset = 4
    var rightOfCursor = x + 44
    var fitsRight = rightOfCursor + tooltipWidth + inset < bounds.width
    var besideCursor = fitsRight ? rightOfCursor : x - tooltipWidth - 12
    var tipX = Math.max(inset, besideCursor)
    var halfHeight = tooltip.offsetHeight / 2
    var tipY = Math.max(halfHeight + inset, Math.min(y, bounds.height - halfHeight - inset))

    button.style.setProperty('--gradient-ink', hex)
    button.style.setProperty('--gradient-tip-x', tipX + 'px')
    button.style.setProperty('--gradient-tip-y', tipY + 'px')
    button.dataset.hex = hex
    if (!button.hasAttribute('data-copy-feedback')) readout.textContent = hex
  })

  gradientHover.addEventListener('change', updateGradientHover)
  updateGradientHover()
}

gradientButtons.forEach(setupGradientPicker)

var copyButtons = document.querySelectorAll('[data-color]')
copyButtons.forEach(function (button) {
  var color = button.dataset.color
  var label = button.dataset.label || color
  var readout = button.querySelector('.styleguide_gradient_hex') || button
  var defaultLabel = readout.textContent.trim()
  var resetLabel
  button.setAttribute('aria-label', 'Скопировать ' + label)

  button.addEventListener('click', async function () {
    clearTimeout(resetLabel)
    button.setAttribute('data-copy-feedback', '')
    try {
      await navigator.clipboard.writeText(color)
      readout.textContent = 'скопировано'
      button.setAttribute('aria-label', 'Скопировано ' + label)
    } catch {
      readout.textContent = 'не удалось'
      button.setAttribute('aria-label', 'Не удалось скопировать ' + label)
    }
    resetLabel = setTimeout(function () {
      readout.textContent = button.dataset.hex || defaultLabel
      button.removeAttribute('data-copy-feedback')
      button.setAttribute('aria-label', 'Скопировать ' + label)
    }, 1400)
  })
})
var guideCarousels = document.querySelectorAll('.styleguide_examples, .styleguide_grid_examples')
var movingGuideCarousels = new Set()
var carouselDelays = new Map()
var merchVideo = document.querySelector('.styleguide_merch video')

function advanceGuideCarousel(carousel) {
  carousel.querySelectorAll(':scope > [data-position]').forEach(function (card) {
    var position = Number(card.dataset.position)
    card.classList.toggle('is_wrapping', position === -1)
    card.dataset.position = position === -1 ? 1 : position - 1
  })
}

function canPlayGuideCarousel(carousel) {
  return styleguideMotion.matches && carousel.classList.contains('in_view') && !document.hidden
}

function updateGuideCarousel(carousel) {
  if (!canPlayGuideCarousel(carousel)) {
    clearTimeout(carouselDelays.get(carousel))
    carouselDelays.delete(carousel)
    return
  }
  if (movingGuideCarousels.has(carousel) || carouselDelays.has(carousel)) return

  var nextCard = carousel.querySelector('[data-position="1"]')
  advanceGuideCarousel(carousel)
  var slide = nextCard.getAnimations().find(function (animation) {
    return animation.transitionProperty === 'left'
  })
  if (!slide) return

  movingGuideCarousels.add(carousel)
  function finishSlide() {
    movingGuideCarousels.delete(carousel)
    if (!canPlayGuideCarousel(carousel)) return
    carouselDelays.set(carousel, setTimeout(function () {
      carouselDelays.delete(carousel)
      updateGuideCarousel(carousel)
    }, 2000))
  }
  slide.finished.then(finishSlide, finishSlide)
}

function updateMerchVideo() {
  if (styleguideMotion.matches && merchVideo.classList.contains('in_view') && !document.hidden) {
    merchVideo.play().catch(function () {})
  } else {
    merchVideo.pause()
  }
}

function updateStyleguideMedia() {
  guideCarousels.forEach(updateGuideCarousel)
  updateMerchVideo()
}

styleguideMotion.addEventListener('change', updateStyleguideMedia)
document.addEventListener('visibilitychange', updateStyleguideMedia)

var demoObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    entry.target.classList.toggle('in_view', entry.isIntersecting)
    if (entry.target.matches('.styleguide_examples, .styleguide_grid_examples')) {
      updateGuideCarousel(entry.target)
    }
    if (entry.target === merchVideo) updateMerchVideo()
  })
}, { threshold: 0.15 })

document.querySelectorAll(
  '.styleguide_examples, .styleguide_grid_examples, .styleguide_interface_example, .styleguide_graphics_scene'
)
  .forEach(function (example) { demoObserver.observe(example) })
demoObserver.observe(merchVideo)
