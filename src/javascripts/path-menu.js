var pathMenus = document.querySelectorAll('.header_path_menu, .footer_menu_column')
var menuMotion = window.matchMedia('(prefers-reduced-motion: no-preference)')

pathMenus.forEach(function (menu) {
  var button = menu.querySelector('summary')
  var submenu = menu.querySelector('ul')
  var footer = menu.classList.contains('footer_menu_column')
  var pending = []
  var expanded = menu.open
  var hidden = { opacity: 0, transform: 'translateY(-0.65rem)' }
  var visible = { opacity: 1, transform: 'translateY(0)' }

  function setOpen(open) {
    if (expanded === open) return
    expanded = open

    if (!footer || !menuMotion.matches) {
      var previous = pending
      pending = []
      previous.forEach(function (animation) { animation.cancel() })
      menu.open = open
      return
    }

    var items = Array.from(submenu.children)
    var starts = items.map(function (item) {
      if (!menu.open) return hidden
      var style = getComputedStyle(item)
      return { opacity: style.opacity, transform: style.transform }
    })
    pending.forEach(function (animation) { animation.cancel() })
    if (open) menu.open = true

    var animations = items.map(function (item, index) {
      var order = open ? index : items.length - index - 1
      return item.animate([starts[index], open ? visible : hidden], {
        duration: 260,
        delay: order * 75,
        easing: open ? 'ease-out' : 'ease-in',
        fill: 'both'
      })
    })
    pending = animations

    Promise.allSettled(animations.map(function (animation) {
      return animation.finished
    })).then(function () {
      if (pending !== animations) return
      pending = []
      menu.open = open
      animations.forEach(function (animation) { animation.cancel() })
    })
  }

  menu.addEventListener('pointerenter', function (event) {
    if (event.pointerType !== 'mouse') return

    setOpen(true)
    if (footer) return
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
      setOpen(false)
    }
  })

  menu.addEventListener('focusout', function (event) {
    if (
      !menu.hasAttribute('data-pinned') &&
      !menu.matches(':hover') &&
      !menu.contains(event.relatedTarget)
    ) {
      setOpen(false)
    }
  })

  button.addEventListener('click', function (event) {
    event.preventDefault()
    setOpen(menu.toggleAttribute('data-pinned'))
  })

  menu.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !menu.open) return

    menu.removeAttribute('data-pinned')
    setOpen(false)
    button.focus()
  })
})
