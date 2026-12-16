var questionsMenu = document.querySelector('.toc')
var questionsList = document.querySelector('.toc_list')
var questionLinks = document.querySelectorAll('.toc_question')
var questions = document.querySelectorAll('.question_block')
var horizontalMenu = window.matchMedia('(width < 1200px)')
var scrollMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function setActive(index) {
  questionLinks.forEach(function (link, i) {
    questions[i].classList.toggle('is_current', i === index)
    link.classList.toggle('active', i === index)
    if (i === index) {
      link.setAttribute('aria-current', 'location')
    } else {
      link.removeAttribute('aria-current')
    }
  })

  var link = questionLinks[index]
  if (horizontalMenu.matches) {
    var menuBounds = questionsList.getBoundingClientRect()
    var linkBounds = link.getBoundingClientRect()
    var shift = linkBounds.left < menuBounds.left
      ? linkBounds.left - menuBounds.left
      : Math.max(0, linkBounds.right - menuBounds.right)

    if (shift) {
      questionsList.scrollBy({ left: shift, behavior: scrollMotion.matches ? 'instant' : 'smooth' })
    }
    return
  }

  var menuTop = questionsList.scrollTop
  var menuBottom = menuTop + questionsList.clientHeight

  if (
    link.offsetTop < menuTop ||
    link.offsetTop + link.offsetHeight > menuBottom
  ) {
    questionsList.scrollTo({
      top: link.offsetTop - questionsList.clientHeight / 3,
      behavior: 'smooth'
    })
  }
}

function findCurrent() {
  var current = 0
  var line = horizontalMenu.matches
    ? questionsMenu.getBoundingClientRect().height + 30
    : window.innerHeight / 3

  questions.forEach(function (question, i) {
    if (question.getBoundingClientRect().top < line) {
      current = i
    }
  })
  return current
}

var activeIndex = -1

function update() {
  var current = findCurrent()
  if (current !== activeIndex) {
    activeIndex = current
    setActive(current)
  }
}

var scrollbarTimer

function showQuestionsScrollbar() {
  questionsList.classList.add('show_scrollbar')
  clearTimeout(scrollbarTimer)
  scrollbarTimer = setTimeout(function () {
    questionsList.classList.remove('show_scrollbar')
  }, 500)
}

function positionQuestionsScrollbar() {
  if (horizontalMenu.matches) {
    var viewport = questionsList.clientWidth
    var total = questionsList.scrollWidth
    var width = total > viewport ? Math.max(20, viewport * viewport / total) : 0
    var distanceX = total - viewport
    var progressX = distanceX > 0 ? Math.min(1, Math.max(0, questionsList.scrollLeft / distanceX)) : 0
    questionsMenu.style.setProperty('--questions-thumb-width', width + 'px')
    questionsMenu.style.setProperty('--questions-thumb-offset', (viewport - width) * progressX + 'px')
    return
  }

  var distance = questionsList.scrollHeight - questionsList.clientHeight
  var progress = distance > 0 ? Math.min(1, Math.max(0, questionsList.scrollTop / distance)) : 0
  questionsList.style.setProperty('--questions-thumb-position', progress * 100 + '%')
}

questionsList.addEventListener('scroll', function () {
  positionQuestionsScrollbar()
  showQuestionsScrollbar()
}, { passive: true })
window.addEventListener('resize', positionQuestionsScrollbar)
positionQuestionsScrollbar()
questionsMenu.addEventListener('mouseleave', showQuestionsScrollbar)
questionsMenu.addEventListener('focusout', function (event) {
  if (!questionsMenu.contains(event.relatedTarget)) showQuestionsScrollbar()
})

window.addEventListener('scroll', update, { passive: true })
horizontalMenu.addEventListener('change', function () {
  activeIndex = -1
  update()
})

update()

questionLinks.forEach(function (link, i) {
  link.addEventListener('click', function (event) {
    event.preventDefault()
    var question = questions[i]
    setAnswer(question, true)
    question.scrollIntoView({ behavior: scrollMotion.matches ? 'instant' : 'smooth' })
    history.replaceState(null, '', link.getAttribute('href'))
  })
})

function setAnswer(question, open) {
  question.classList.toggle('open', open)
  var button = question.querySelector('.answer_toggle')
  button.textContent = open ? 'Свернуть' : 'Развернуть'
  button.setAttribute('aria-expanded', open)
}

questions.forEach(function (question) {
  question.querySelector('.answer_toggle').addEventListener('click', function () {
    var open = !question.classList.contains('open')
    setAnswer(question, open)
    if (!open) question.scrollIntoView({ block: 'nearest' })
    update()
  })
})

var articleObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    entry.target.classList.toggle('in_view', entry.isIntersecting)
  })
})

document.querySelectorAll('.related_articles .related_card').forEach(function (article) {
  articleObserver.observe(article)
})
