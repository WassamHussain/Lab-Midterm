const content = document.getElementById('cart-content');

function cartRow(item) {
  return `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <p class="product-name">${item.name}</p>
        <p>$${item.price.toFixed(2)} each</p>
      </div>
      <input type="number" class="form-control qty-input" value="${item.qty}" min="1" max="10"
             data-id="${item.id}" aria-label="Quantity for ${item.name}">
      <p class="cart-subtotal">$${(item.price * item.qty).toFixed(2)}</p>
      <button type="button" class="btn btn-outline-light btn-sm remove-btn" data-id="${item.id}">Remove</button>
    </div>`;
}

function renderCart() {
  if (cart.length === 0) {
    content.innerHTML = '<p>Your cart is empty.</p><a href="/" class="btn btn-dw">Continue shopping</a>';
    return;
  }

  const rows = cart.map(cartRow).join('');
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  content.innerHTML = `
    ${rows}
    <p class="cart-total">Total: $${total.toFixed(2)}</p>
    <div class="text-end"><a href="/checkout" class="btn btn-dw btn-lg">Proceed to checkout</a></div>`;
}

content.addEventListener('change', (event) => {
  if (!event.target.classList.contains('qty-input')) return;
  const id = Number(event.target.dataset.id);
  const item = cart.find(i => i.id === id);
  item.qty = Math.min(10, Math.max(1, Number(event.target.value) || 1));
  saveCart();
  renderCart();
});

content.addEventListener('click', (event) => {
  if (!event.target.classList.contains('remove-btn')) return;
  const id = Number(event.target.dataset.id);
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
});

renderCart();
