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
const prevBtn = document.querySelector('.carousel-btn.prev')
const nextBtn = document.querySelector('.carousel-btn.next')
const cards = document.querySelectorAll('.window-card')
const emptyBox = document.getElementById('worksEmpty')
const resetBtn = document.getElementById('worksReset')


function getScrollStep() {
  const visibleCard = document.querySelector(".window-card:not([hidden])")
  if (!visibleCard) return 340
  return visibleCard.offsetWidth + 24
}


prevBtn.addEventListener("click", () => {
  viewport.scrollBy({ left: -getScrollStep(), behavior: "smooth" })
})

nextBtn.addEventListener("click", () => {
  viewport.scrollBy({ left: getScrollStep(), behavior: "smooth" })
})

function checkRemainingCards() {
  const visibleCards = document.querySelectorAll(".window-card:not([hidden])")
  const isAllClosed = visibleCards.length === 0

  emptyBox.hidden = !isAllClosed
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
    card.hidden = false
  })
  viewport.scrollTo({ left: 0, behavior: "smooth" })
  checkRemainingCards()
})

document.addEventListener('DOMContentLoaded', () => {
    const liquidLevel = document.getElementById('liquidLevel')
    const percentText = document.getElementById('cloverPercent')
    const centerWrap = document.getElementById('cloverCenterWrap')
    const layer1 = document.getElementById('layer1')
    const layer2 = document.getElementById('layer2')
    const layer3 = document.getElementById('layer3')

    let progress = 0

    const interval = setInterval(() => {
      // 少しずつ滑らかに増やす
      progress += Math.floor(Math.random() * 5) + 2
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        finishLoading()
      }

      // 0%のとき Y=96（底）、100%のとき Y=-6（完全に満タン）になるよう計算
      const yPos = 96 - (progress * 1.02)
      liquidLevel.setAttribute('transform', `translate(0, ${yPos})`)
      percentText.textContent = progress + '%'
    },Math.floor(Math.random() * 15) + 100 )

    function finishLoading() {
      // 1. 満タンになって一瞬余韻を残してから、クローバーと数字をフッと消して真っ白にする
      setTimeout(() => {
        centerWrap.classList.add('fade-out')
      }, 300)

      // 2. 1枚目の白が左へスライドアウト
      setTimeout(() => {
        layer1.classList.add('slide-out')
      }, 600)

      // 3. 2枚目の緑が時間差で左へスライドアウト
      setTimeout(() => {
        layer2.classList.add('slide-out')
      }, 770)

      // 4. 3枚目の白が左へスライドアウトしてサイト登場！
      setTimeout(() => {
        layer3.classList.add('slide-out')
      }, 940)
    }
  })



