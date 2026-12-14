var pathMenus = document.querySelectorAll('.header_path_menu, .footer_menu_column')

pathMenus.forEach(function (menu) {
  var button = menu.querySelector('summary')
  var submenu = menu.querySelector('ul')

  menu.addEventListener('pointerenter', function (event) {
    if (event.pointerType !== 'mouse') return

    menu.open = true
    submenu.getAnimations({ subtree: true }).forEach(function (animation) {
      if (animation.animationName === 'pathMenuReveal') {
        animation.currentTime = 0
        animation.play()
      }
    })
  })

  menu.addEventListener('pointerleave', function (event) {
    if (
      event.pointerType === 'mouse' &&
      !menu.hasAttribute('data-pinned') &&
      !submenu.contains(document.activeElement)
    ) {
      menu.open = false
    }
  })

  menu.addEventListener('focusout', function (event) {
    if (
      !menu.hasAttribute('data-pinned') &&
      !menu.matches(':hover') &&
      !menu.contains(event.relatedTarget)
    ) {
      menu.open = false
    }
  })

  button.addEventListener('click', function (event) {
    event.preventDefault()
    menu.open = menu.toggleAttribute('data-pinned')
  })

  menu.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.open) return

    menu.open = false
    menu.removeAttribute('data-pinned')
    button.focus()
  })
})
