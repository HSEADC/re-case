var questionsMenu = document.querySelector('.toc')
var questionsList = document.querySelector('.toc_list')
var questionLinks = document.querySelectorAll('.toc_question')
var questions = document.querySelectorAll('.question_block')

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
  questions.forEach(function (question, i) {
    if (question.getBoundingClientRect().top < window.innerHeight / 3) {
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
  var distance = questionsList.scrollHeight - questionsList.clientHeight
  var progress = distance > 0 ? Math.min(1, Math.max(0, questionsList.scrollTop / distance)) : 0
  questionsList.style.setProperty('--questions-thumb-position', progress * 100 + '%')
}

questionsList.addEventListener('scroll', function () {
  positionQuestionsScrollbar()
  showQuestionsScrollbar()
}, { passive: true })
window.addEventListener('resize', positionQuestionsScrollbar)
questionsMenu.addEventListener('mouseleave', showQuestionsScrollbar)
questionsMenu.addEventListener('focusout', function (event) {
  if (!questionsMenu.contains(event.relatedTarget)) showQuestionsScrollbar()
})

window.addEventListener('scroll', update, { passive: true })

update()

questionLinks.forEach(function (link, i) {
  link.addEventListener('click', function (event) {
    event.preventDefault()
    var question = questions[i]
    if (questionsMenu.classList.contains('open')) {
      setQuestionsMenu(false)
    }
    setAnswer(question, true)
    question.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', link.getAttribute('href'))
  })
})

var navToggle = document.querySelector('.toc_toggle')

function setQuestionsMenu(open) {
  questionsMenu.classList.toggle('open', open)
  navToggle.setAttribute('aria-expanded', open)
}

navToggle.addEventListener('click', function () {
  setQuestionsMenu(!questionsMenu.classList.contains('open'))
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
