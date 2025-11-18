const products = [
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
    {
      img: "/public/img/dd1.png",
      title: "Диван апартековый",
      price: "94 990 руб",
      counter: 0
    },
  ]
  
  const inCart = []
  const  productsContainer = document.querySelector(".high_rating_grid")
  
  const createCard = (card) => {
    const productTemplate = ` <div class="elm">
    
    <div class="rety">
      <img src="./public/img/star.svg" alt="">
      <p class="txt20">
        5,0
      </p>
    </div>
    <div class="tp_imgp">
      <img src="${card.img}" alt="">
    </div>
    
    <div class="btm_txt">
     <p class="txt18">
      ${card.title} <br>
       “T-75”
     </p>
    
     <p class="txt19">
     ${card.price}
     </p>
    
     <button class="btn7">
     Купить
     </button>
    </div> 
    </div>`
    return productTemplate
  }
  
  products.forEach(product => {
    productsContainer.insertAdjacentHTML("beforeend",createCard(product))
  });
  
  
  
  
  // modal
  const cartIcon = document.querySelector(".cartIcon")
  const cartModal = document.querySelector(".cart__modal")
  
  document.addEventListener("click", (event) => {
    if(cartIcon.contains(event.target)){
      cartModal.classList.toggle("_active")
  
  
      // ---- ИЗМЕНЕНО: нельзя перекрывать products; используем modalChildren
      const modalChildren = cartModal.children
      if(modalChildren.length === 0){
        cartModal.innerHTML = "<h3 id='no-item'>Здесь нет товаров</h3>"
      }
      
    }else if(!cartModal.contains(event.target)){
      cartModal.classList.remove("_active")
    }
  })
  
  
  const productCardsEl = document.querySelectorAll(".elm")
  
  productCardsEl.forEach((productCard, index) => {
    productCard.addEventListener("click", (event) => {
       if(event.target.tagName === "BUTTON") handleclick(event.target, products[index])
       console.log(event.target);
    })
  })
  
  function removCartItem(card){
    let idex = inCart.indexOf(card)
    inCart.splice(idex, 1)
     card.counter = 0
  }
  
  
  
  const createCartItem = (card) => {
    // ---- ИЗМЕНЕНО: убрал id для плюса/минуса/сounter и сделал классы (чтобы не было дубликатов id)
    const createCartItemTemplate = `  <div class="cart_container">
  
    <div class="lftg">
     <div class="cntr">
      <img src="${card.img}" alt="" class="ww">
     </div>
  
      <div>
      <p class="txt33">
        ${card.title}
      </p> 
      
      <div class="price_txt">
         ${card.price}
      </div>
      </div>
  
    </div>
  
    <div class="rightg">
      <button class="minus">-</button>
      <div class="counter">${card.counter}</div>
      <button class="plus">+</button>
    </div>
  </div>`
  return createCartItemTemplate
  }
  
  
  // ---- ИЗМЕНЕНО: обработчик кликов в модалке
  cartModal.addEventListener("click", (e) => {
    const clickedCartItem = e.target.closest(".cart_container")
    if (!clickedCartItem) return // если клик не внутри товарного блока — выходим
  
    const counterEl = clickedCartItem.querySelector(".counter")
    const clickedCardImg = clickedCartItem.querySelector("img.ww").src
  
    // ищем индекс карточки в inCart по совпадению img (используем includes, т.к. src может быть абсолютным)
    const idx = inCart.findIndex(card => clickedCardImg.includes(card.img))
    if (idx === -1) return // если не нашли — безопасно выходим
  
    const card = inCart[idx]
  
    if(e.target.classList.contains("minus")){
      if(card.counter > 1) card.counter--
      else {
        
        removCartItem(card)

        clickedCartItem.remove()
        // если корзина пуста — показываем сообщение
        if(inCart.length === 0) cartModal.innerHTML = "<h3 id='no-item'>Здесь нет товаров</h3>"
        return
      }
    }
    if(e.target.classList.contains("plus")) card.counter++
    // обновляем счётчик в DOM
    counterEl.innerHTML = card.counter
  })
   
  
  
  
  
  function handleclick(btn, card) {
    const productCard = btn.closest(".elm")
  
    const isActive = productCard.classList.toggle("_active")
    btn.innerHTML = isActive ? "Удалить" : "купить"
  
    if(isActive){
      inCart.push(card)
      card.counter = 1
    }else{
      removCartItem(card)
    }
  
    cartModal.innerHTML = ""
    inCart.forEach(card => {
      cartModal.insertAdjacentHTML("beforeend", createCartItem(card))
    })
  }
  

  
// slider2
const slider = document.querySelector(".card-slider")
const cards = document.querySelectorAll(".card")
const nextBtn = document.querySelector(".card-next")
const prevBtn = document.querySelector(".card-prev")

let index = 0
const visibleCards = 2
const cardWidth = cards[0].offsetWidth + 20

function updateSlider2() {
  slider.style.transform = `translateX(-${index * cardWidth}px)`
}

nextBtn.addEventListener("click", () => {
  if(index < cards.length - visibleCards){
    index++
    updateSlider2()
  }else{
    index = 0
    updateSlider2()
  }
})


prevBtn.addEventListener("click", () => {
  if(index > 0){
    index--
    updateSlider2()
  }else{
    index = cards.length - visibleCards
    updateSlider2()
  }
})
// slider2

const selectedCategory = document.getElementById("selected-category");
const categoryList = document.getElementById("category-list");
const categoryBox = document.querySelector(".category-select");

// открыть/закрыть список категорий
categoryBox.addEventListener("click", () => {
  categoryList.classList.toggle("hidden");
});

// выбор категории
categoryList.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    selectedCategory.textContent = e.target.dataset.cat;
    categoryList.classList.add("hidden");
  }
});


// slider⬇⬇
const sliderContainer = document.querySelector(".slides")
const slides = document.querySelectorAll(".slide")
const leftBtn = document.querySelector(".nav.left")
const rightBtn = document.querySelector(".nav.right")

let curretIndex = 0
const slidesToshow = 3
const slidesPerclick = 2
const slideWidth = slides[0].offsetWidth + 24


function updateSlider(){
  sliderContainer.style.transform = `translateX(-${curretIndex * slideWidth}px)`
}


rightBtn.addEventListener("click", () => {
  if(curretIndex < slides.length - slidesToshow){
    curretIndex += slidesPerclick
    if(curretIndex > slides.length - slidesToshow){
      curretIndex = slides.length - slidesToshow
    }
    updateSlider()
  }
})

leftBtn.addEventListener("click", () => {
  if(curretIndex > 0){
    curretIndex -= slidesPerclick
    if(curretIndex < 0) curretIndex = 0
    updateSlider()
  }
})

// slider⬆⬆