import {
  fetchDataFromLocalStorage,
  removeItemFromArrayStoredInLocalStorage,
} from "../utils/utils.js";

const addProductBtn = document.getElementById("addProductBtn");
const productFormPopup = document.getElementById("productFormPopup");
const closeProductFormPopup = document.getElementById("closeProductFormPopup");
const table = document.getElementById("table-output");
const form = document.getElementById("form");
const logoutBtn = document.getElementById("logout");

addProductBtn.addEventListener("click", (e) => {
  productFormPopup.style.display = "flex";
});

closeProductFormPopup.addEventListener("click", (e) => {
  productFormPopup.style.display = "none";
});

productFormPopup.addEventListener("click", (e) => {
  if (e.currentTarget == e.target) {
    productFormPopup.style.display = "none";
  }
});

function renderTable() {
  const parsedProductObject = fetchDataFromLocalStorage("products") || null;
  if (parsedProductObject) {
    table.innerHTML = parsedProductObject
      .map((product, index) => {
        return `
        <tr>
              <td class="td" style="justify-content: flex-start">
                <img src=${product.imageUrl} alt="Grill Sandwich" />
                <span>${product.productName}</span>
              </td>
              <td style="color: #46af50">${product.status}</td>
              <td>${product.id}</td>
              <td>${product.quantity}</td>
              <td>₦ ${product.price}</td>
              <td class="actionBtnContainer">
                <button class="actionBtn" style="color: #46af50">
                  <i class="fa-solid fa-pen"></i> Edit
                </button>
                <button class="actionBtn deleteBtn" value="${index}" style="color: #f67f20">
                  <i class="fa-solid fa-trash"></i> Delete
                </button>
              </td>
            </tr>
        `;
      })
      .join("");
  }

  const deleteBtn = document.querySelectorAll(".deleteBtn");

  deleteBtn.forEach((btn, index) => {
    btn.addEventListener("click", (e) => {
      let newItem = removeItemFromArrayStoredInLocalStorage("products", btn.value);
      let newItems = JSON.stringify(newItem)
      localStorage.setItem('products', newItems)
      renderTable();
    //   console.log(newItem);
    });
  });
}

renderTable();

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const productName = document.getElementById("productName").value;
  const price = document.getElementById("price").value;
  const status = document.getElementById("status").value;
  const imageUrl = document.getElementById("imageUrl").value;
  const quantity = document.getElementById("quantity").value;
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

  // Generate random number for id
  let id = [];
  for (let i = 0; i < 6; i++) {
    let randomNumber = Math.floor(Math.random() * numbers.length);
    id.push(randomNumber);
  }
  id = id.join("");

  const product = { productName, price, status, quantity, imageUrl, id };
  const products = localStorage.getItem("products");

  const newProducts = products ? [...JSON.parse(products), product] : [product];

  localStorage.setItem("products", JSON.stringify(newProducts));

  // retrieve the stored products data from local storage and render the output into html
  renderTable();
  form.reset();
  productFormPopup.style.display = "none";
});

logoutBtn.addEventListener("click", (e) => {
  localStorage.removeItem("currentUser");
  window.location.reload();
});
