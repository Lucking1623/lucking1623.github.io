const hamburger = document.querySelector(".hamburger-menu")
const navMenu = document.querySelector(".nav-menu")
const navLinks = document.querySelectorAll(".nav-menu a")

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("is-open")
  navMenu.classList.toggle("is-open")
})

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('is-open')
    navMenu.classList.remove('is-open')
  })
})
