var footerPath = document.querySelector('.footer_menu_column')
var footerButton = footerPath.querySelector('summary')
var footerSubmenu = footerPath.querySelector('.footer_menu_column_submenu')
var footerPinned = false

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
  if (event.pointerType === 'mouse' && !footerPinned && !footerSubmenu.contains(document.activeElement)) {
    footerPath.open = false
  }
})

footerPath.addEventListener('focusout', function (event) {
  if (!footerPinned && !footerPath.matches(':hover') && !footerPath.contains(event.relatedTarget)) {
    footerPath.open = false
  }
})

footerButton.addEventListener('click', function (event) {
  event.preventDefault()
  footerPinned = !footerPinned
  footerPath.open = footerPinned
})
