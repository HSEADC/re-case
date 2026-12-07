var reasonRows = document.querySelectorAll('.aboutReasonRow')
var contactsCard = document.querySelector('.aboutReasonContacts')
var repeat = document.querySelector('.aboutReasonRepeat')

repeat.append(contactsCard.cloneNode(true))

var reasonObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    entry.target.classList.toggle('inView', entry.isIntersecting)
  })
}, { rootMargin: '100px 0px' })

reasonRows.forEach(function (row) {
  var track = row.querySelector('.aboutReasonTrack')
  var copy = track.firstElementChild.cloneNode(true)
  copy.setAttribute('aria-hidden', 'true')
  track.append(copy)
  row.classList.add('ready')
  reasonObserver.observe(row)
})
