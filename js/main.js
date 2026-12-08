// FNC Nutrition — small interactive bits for the practice project.

// Quantity + cart counter
let qty = 1;
let cart = 0;

const qtyEl = document.getElementById("qty");
const cartEl = document.getElementById("cart");

document.getElementById("plus").addEventListener("click", () => {
  qty++;
  qtyEl.textContent = qty;
});

document.getElementById("minus").addEventListener("click", () => {
  if (qty > 1) qty--;
  qtyEl.textContent = qty;
});

document.getElementById("add").addEventListener("click", () => {
  cart += qty;
  cartEl.textContent = "Cart: " + cart + " items";
});

// FAQ toggles
document.querySelectorAll(".q-head").forEach((head) => {
  head.addEventListener("click", () => {
    head.parentElement.classList.toggle("open");
  });
});
