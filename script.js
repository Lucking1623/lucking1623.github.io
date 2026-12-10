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


//worksのコンテンツのスクリプト

const viewport = document.getElementById("worksViewport")
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const cards = document.querySelectorAll('.window-card');
const emptyBox = document.getElementById('worksEmpty');
const resetBtn = document.getElementById('worksReset');


function getScrollStep() {
  const visibleCard = document.querySelector(".window-card:not([hidden])");
  if (!visibleCard) return 340;
  return visibleCard.offsetWidth + 24;
}


prevBtn.addEventListener("click", () => {
  viewport.scrollBy({ left: -getScrollStep(), behavior: "smooth" })
})

nextBtn.addEventListener("click", () => {
  viewport.scrollBy({ left: get-ScrollStep(), behavior: "smooth" })
})

function checkRemainingCards() {
  const visibleCards = document.querySelectorAll(".window-card:not([hidden])")
  const isAllClosed = visibleCards.length === 0;

  emptyBox.hidden = !isAllClosed;
  prevBtn.style.visibility = isAllClosed ? "hidden" : "visible"
  nextBtn.style.visibility = isAllClosed ? "hidden" : "visible"
}

cards.forEach(card => {
  const closeBtn = card.querySelector('.window-close')
  closeBtn.addEventListener('click', () => {
    card.classList.add('is-closing')
    setTimeout(() => {
      card.hidden = true
      card.classList.remove('is-closing')
      checkRemainingCards()
    }, 220)
  })
})

resetBtn.addEventListener("click", () => {
  cards.forEach(card => {
    card.hidden = false;
  })
  viewport.scrollTo({ left: 0, behavior: "smooth" })
  checkRemainingCards()
})



