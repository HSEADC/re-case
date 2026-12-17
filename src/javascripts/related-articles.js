var articleObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    entry.target.classList.toggle('in_view', entry.isIntersecting)
  })
})

document.querySelectorAll('.related_articles .related_card').forEach(function (article) {
  articleObserver.observe(article)
})
