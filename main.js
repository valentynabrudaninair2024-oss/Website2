const burgerButton = document.querySelector('.header__navigation-burger-button')
const headerNavListElement = document.querySelector('.header__navigation-list')


burgerButton.addEventListener('click', () => {
  burgerButton.classList.toggle('active')
  headerNavListElement.classList.toggle('open')
  document.body.classList.toggle('menu-open')
})