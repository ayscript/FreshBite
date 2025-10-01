import { fetchDataFromLocalStorage, addObjectDataToDatabase, updateCart } from "./utils/utils.js";
const container = document.getElementById("menu-container");
const totalInCart = document.getElementById('totalInCart')

const menuItems = fetchDataFromLocalStorage("products");
updateCart(totalInCart, 'cart')

menuItems.map(function (item) {
  container.innerHTML += `
    <div class="container">
      <img src=${item.imageUrl} />
      <div>
        <h3>${item.productName}</h3>
        <p>
          ${item.productName}
        </p>
        <div class="btn-container">
          <div class="counter">
            <button class="decreamentQuantity">-</button>
            <input class="quantityNumber" value='0' min='0' style="width: 40px; text-align: center; font-weight: bold;border: none; background: none; color: white; font-size: 14px; outline: none;" />
            <button class="increamentQuantity">+</button>
          </div>
          <button class="btn addToCartBtn">Add To Cart</button>
        </div>
      </div>
    </div>
`;

const increamentQuantity = document.querySelectorAll('.increamentQuantity')
const decreamentQuantity = document.querySelectorAll('.decreamentQuantity')
const quantityNumber = document.querySelectorAll('.quantityNumber')
const addToCartBtn = document.querySelectorAll('.addToCartBtn')

increamentQuantity.forEach((btn, index) => {
  btn.addEventListener('click', e => {
    quantityNumber[index].value = Number(quantityNumber[index].value) + 1
  })
})

decreamentQuantity.forEach((btn, index) => {
  btn.addEventListener('click', e => {
    let decreamentValue = Number(quantityNumber[index].value) - 1
    quantityNumber[index].value = decreamentValue < 0 ? 0 : decreamentValue
  })
})

addToCartBtn.forEach((btn, index) => {
  btn.addEventListener('click', function(e){
    const data = {
      productName: item.productName,
      productId: item.id,
      quantity: quantityNumber[index].value,
      price: quantityNumber[index].value * Number(item.price),
      imgSrc: item.imageUrl
    }
    addObjectDataToDatabase('cart', data)
    updateCart(totalInCart, 'cart')
  })
})
});
