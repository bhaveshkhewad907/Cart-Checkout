// ================= SELECTORS =================
const cartList = document.querySelector(".cart-list");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const totalItemsEl = document.querySelector(".total-items");
const totalPriceEl = document.querySelector(".total-price");
const discountPriceEl = document.querySelector(".discount-price");
const finalPriceEl = document.querySelector(".final-price");
const checkout = document.querySelector(".checkout-btn");

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ================= STATE =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= HELPERS =================
function renderCart() {
  cartList.innerHTML = "";

  cart.forEach((item, index) => {
    // cart-item
    const cartItem = document.createElement("div");
    cartItem.classList.add("cart-item");

    // info
    const info = document.createElement("div");

    const name = document.createElement("h4");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = `₹${item.price}`;

    info.append(name, price);

    // actions
    const actions = document.createElement("div");
    actions.classList.add("cart-actions");

    const decreaseBtn = document.createElement("button");
    decreaseBtn.classList.add("decrease");
    decreaseBtn.textContent = "−";

    const qtySpan = document.createElement("span");
    qtySpan.classList.add("qty");
    qtySpan.textContent = item.qty;

    const increaseBtn = document.createElement("button");
    increaseBtn.classList.add("increase");
    increaseBtn.textContent = "+";

    const removeBtn = document.createElement("button");
    removeBtn.classList.add("remove");
    removeBtn.textContent = "✕";

    // EVENTS (basic)
    increaseBtn.addEventListener("click", () => {
      cart[index].qty += 1;
      updateCheckout();
      saveCart();
      renderCart();
    });

    decreaseBtn.addEventListener("click", () => {
      if (cart[index].qty > 1) {
        cart[index].qty -= 1;

        updateCheckout();
        saveCart();
        renderCart();
      } else if ((cart[index].qty = 1)) {
        cart.splice(index, 1);

        updateCheckout();
        saveCart();
        renderCart();
      }
    });

    removeBtn.addEventListener("click", () => {
      cart.splice(index, 1);

      updateCheckout();
      saveCart();
      renderCart();
    });

    actions.append(decreaseBtn, qtySpan, increaseBtn, removeBtn);
    cartItem.append(info, actions);
    cartList.appendChild(cartItem);
  });
  updateCheckout();
}
if (cart.length === 0) {
  cartList.innerHTML = "<p>Your cart is empty</p>";
}
// ================= ADD TO CART =================
addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productCard = button.closest(".product-card");
    const name = productCard.querySelector("h3").textContent;
    const price = Number(
      productCard.querySelector("span").textContent.replace("₹", ""),
    );

    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({
        name,
        price,
        qty: 1,
      });
    }

    updateCheckout();
    saveCart();
    renderCart();
  });
});

function updateCheckout() {
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((item) => {
    totalItems += item.qty;
    totalPrice += item.price * item.qty;
  });

  const discount = totalPrice * 0.1; // 10% discount
  const finalAmount = totalPrice - discount;

  totalItemsEl.textContent = totalItems;
  totalPriceEl.textContent = `₹${totalPrice}`;
  discountPriceEl.textContent = `−₹${discount}`;
  finalPriceEl.textContent = `₹${finalAmount}`;
}

checkout.addEventListener("click", () => {
  alert("Order placed!");
  cart = [];

  updateCheckout();
  saveCart();
  renderCart();
});
renderCart();
