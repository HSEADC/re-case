var form = document.querySelector('#subscribeForm')
var formId = new URL(form.action).pathname.split('/').pop()

window.formspree = window.formspree || function () {
  window.formspree.q = window.formspree.q || []
  window.formspree.q.push(arguments)
}

window.formspree('initForm', {
  formElement: form,
  formId,
  useDefaultStyles: false
})
