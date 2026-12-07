var footerPath = document.querySelector('.footer_menu_column')
var footerButton = footerPath.querySelector('summary')
var footerSubmenu = footerPath.querySelector('.footer_menu_column_submenu')

footerPath.addEventListener('pointerenter', function (event) {
  if (event.pointerType !== 'mouse') return

  footerPath.open = true
  footerSubmenu.getAnimations({ subtree: true }).forEach(function (animation) {
    if (animation.animationName === 'jungliFooterSubmenuReveal') {
      animation.currentTime = 0
      animation.play()
    }
  })
})

footerPath.addEventListener('pointerleave', function (event) {
  if (event.pointerType === 'mouse' && !footerPath.hasAttribute('data-pinned') && !footerSubmenu.contains(document.activeElement)) {
    footerPath.open = false
  }
})

footerPath.addEventListener('focusout', function (event) {
  if (!footerPath.hasAttribute('data-pinned') && !footerPath.matches(':hover') && !footerPath.contains(event.relatedTarget)) {
    footerPath.open = false
  }
})

footerButton.addEventListener('click', function (event) {
  event.preventDefault()
  footerPath.open = footerPath.toggleAttribute('data-pinned')
})
