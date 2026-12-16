var carousel = document.querySelector('.junior_path_stages')
var cards = Array.from(carousel.querySelectorAll('.jungli_stage'))
var compactLayout = window.matchMedia('(width < 1200px)')
var motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
var current = 0
var timer
var startX
var startY
var inView = false

function showCard(index) {
  current = (cards.length + index) % cards.length
  cards.forEach(function (card, i) {
    var position = (i - current + cards.length + 2) % cards.length - 2
    card.dataset.position = position
  })
}

function restartCarousel() {
  clearInterval(timer)
  if (compactLayout.matches && motion.matches && inView && !document.hidden) {
    timer = setInterval(function () { showCard(current + 1) }, 3000)
  }
}

function moveCarousel(direction) {
  showCard(current + direction)
  restartCarousel()
}

carousel.addEventListener('pointerdown', function (event) {
  if (!compactLayout.matches || !event.isPrimary || event.button !== 0) return
  startX = event.clientX
  startY = event.clientY
  carousel.setPointerCapture(event.pointerId)
  clearInterval(timer)
})

carousel.addEventListener('pointerup', function (event) {
  if (startX === undefined) return
  var x = event.clientX - startX
  var y = event.clientY - startY
  startX = undefined
  if (Math.abs(x) > 30 && Math.abs(x) > Math.abs(y)) {
    moveCarousel(x < 0 ? 1 : -1)
  } else {
    restartCarousel()
  }
})

carousel.addEventListener('pointercancel', function () {
  startX = undefined
  restartCarousel()
})

carousel.addEventListener('keydown', function (event) {
  if (!compactLayout.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  moveCarousel(event.key === 'ArrowRight' ? 1 : -1)
})

var carouselObserver = new IntersectionObserver(function (entries) {
  inView = entries[0].isIntersecting
  carousel.classList.toggle('in_view', inView)
  restartCarousel()
})
carouselObserver.observe(carousel)
compactLayout.addEventListener('change', restartCarousel)
motion.addEventListener('change', restartCarousel)
document.addEventListener('visibilitychange', restartCarousel)
showCard(0)
