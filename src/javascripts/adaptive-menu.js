import { setupPathMenu } from './path-menu.js'
import stickerUrl from '../images/menu_mobile_sticker.svg?url'

var header = document.querySelector('.site_header')
var mobileLayout = window.matchMedia('(width < 600px)')
var openButton = document.createElement('button')
var menu = document.createElement('dialog')
var mobileNavigation = header.querySelector('.header_navigation').cloneNode(true)
var mobilePath = mobileNavigation.querySelector('details')
var logo = header.querySelector('.logo_mark').cloneNode(true)
var footer = document.querySelector('.footer')
var wordmark = footer.querySelector('.logo_wordmark_jungli').cloneNode(true)
var socials = footer.querySelector('.socials').cloneNode(true)
var vines = document.createElement('div')
var sticker = document.createElement('img')
var closeButton = document.createElement('button')

openButton.type = 'button'
openButton.className = 'mobile_menu_toggle'
openButton.setAttribute('aria-label', 'Открыть меню')
openButton.setAttribute('aria-controls', 'mobileMenu')
openButton.setAttribute('aria-expanded', 'false')
header.append(openButton)

menu.id = 'mobileMenu'
menu.className = 'mobile_menu'
menu.setAttribute('aria-label', 'Мобильное меню')
mobileNavigation.className = 'mobile_menu_links'
mobileNavigation.querySelector('.header_path_link')?.remove()
mobilePath.classList.remove('header_path_menu')
closeButton.type = 'button'
closeButton.className = 'mobile_menu_close'
closeButton.setAttribute('aria-label', 'Закрыть меню')
closeButton.autofocus = true
sticker.className = 'mobile_menu_sticker'
sticker.src = stickerUrl
sticker.alt = 'куда идём?? :)'
vines.className = 'mobile_menu_vines'
vines.setAttribute('aria-hidden', 'true')
menu.append(vines, logo, closeButton, mobileNavigation, sticker, socials, wordmark)
document.body.append(menu)
var resetMobilePath = setupPathMenu(mobilePath)

openButton.addEventListener('click', function () {
  resetMobilePath()
  menu.showModal()
  openButton.setAttribute('aria-expanded', 'true')
})

closeButton.addEventListener('click', function () {
  menu.close()
})

menu.addEventListener('close', function () {
  openButton.setAttribute('aria-expanded', 'false')
})

mobileLayout.addEventListener('change', function () {
  if (!mobileLayout.matches && menu.open) menu.close()
})
