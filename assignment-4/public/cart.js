let cart = JSON.parse(localStorage.getItem('deadbean_cart')) || [];

function saveCart() {
  localStorage.setItem('deadbean_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.qty, 0);
  const badge = document.getElementById('cart-count');
  badge.textContent = count;
}

function addToCart(product, qty = 1) {
  const existing = cart.find(item => item.id === product._id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product._id, name: product.name, price: product.price, image: product.image, qty });
  }
  saveCart();
}

updateCartCount();
