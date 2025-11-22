// script.js
const cart = [];
const cartCount = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const closeModalBtn = document.getElementById("close-btn");
const cartItemsList = document.getElementById("cart-items");
const totalPriceDisplay = document.getElementById("total-price");
const checkoutBtn = document.getElementById("checkout-btn");

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", (event) => {
    const product = {
      id: event.target.getAttribute("data-id"),
      name: event.target.getAttribute("data-name"),
      price: parseFloat(event.target.getAttribute("data-price"))
    };
    
    cart.push(product);
    updateCartDisplay();
  });
});

function updateCartDisplay() {
  // Update the cart count
  cartCount.textContent = cart.length;

  // Update the cart items in the modal
  cartItemsList.innerHTML = "";
  let totalPrice = 0;
  
  cart.forEach(product => {
    const li = document.createElement("li");
    li.textContent = `${product.name} - $${product.price.toFixed(2)}`;
    cartItemsList.appendChild(li);
    totalPrice += product.price;
  });

  // Update the total price
  totalPriceDisplay.textContent = `Total: $${totalPrice.toFixed(2)}`;
}

document.getElementById("cart-btn").addEventListener("click", () => {
  cartModal.style.display = "block";
});

closeModalBtn.addEventListener("click", () => {
  cartModal.style.display = "none";
});

checkoutBtn.addEventListener("click", () => {
  alert("Thank you for your purchase!");
  cart.length = 0;  // Empty the cart
  updateCartDisplay();
  cartModal.style.display = "none";
});

// Close modal if clicked outside
window.addEventListener("click", (event) => {
  if (event.target === cartModal) {
    cartModal.style.display = "none";
  }
});
