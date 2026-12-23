const rules = {
  name:    { regex: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
             message: 'Enter your full name (letters only, 2 to 50 characters).' },
  email:   { regex: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/,
             message: 'Enter a valid email, for example name@example.com.' },
  phone:   { regex: /^\+?[0-9]{10,13}$/,
             message: 'Enter a valid phone number with 10 to 13 digits, for example 03001234567 or +923001234567.' },
  address: { regex: /^[A-Za-z0-9\s,.#\/-]{10,100}$/,
             message: 'Enter your full address (10 to 100 characters).' }
};

function validateField(field) {
  const input = document.getElementById(field);
  let value = input.value.trim();
  if (field === 'phone') {
    value = value.replace(/[\s-]/g, '');
  }
  const isValid = rules[field].regex.test(value);

  input.classList.toggle('is-invalid', !isValid);
  input.classList.toggle('is-valid', isValid);
  document.getElementById(field + '-error').textContent = isValid ? '' : rules[field].message;
  return isValid;
}

function renderSummary() {
  const summary = document.getElementById('order-summary');
  const lines = cart.map(item => `<p>${item.name} x ${item.qty} <span class="float-end">$${(item.price * item.qty).toFixed(2)}</span></p>`).join('');
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  summary.innerHTML = `${lines}<p class="cart-total">Total: $${total.toFixed(2)}</p>`;
}

const form = document.getElementById('checkout-form');
const orderMessage = document.getElementById('order-message');
const loginMessage = '<p class="text-danger">You must be logged in to place an order. <a href="/login?next=checkout">Log in</a> or <a href="/register">create an account</a>.</p>';

if (!getToken()) {
  document.getElementById('login-notice').innerHTML = loginMessage;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  orderMessage.innerHTML = '';

  if (cart.length === 0) {
    orderMessage.innerHTML = '<p class="text-danger">Your cart is empty. <a href="/">Add some coffee first.</a></p>';
    return;
  }

  const results = Object.keys(rules).map(validateField);
  if (!results.every(Boolean)) {
    return;
  }

  if (!getToken()) {
    document.getElementById('login-notice').innerHTML = loginMessage;
    return;
  }

  const name = document.getElementById('name').value.trim();
  const order = {
    items: cart.map(item => ({ productId: item.id, qty: item.qty })),
    customer: {
      name,
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      address: document.getElementById('address').value.trim()
    }
  };

  try {
    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + getToken() },
      body: JSON.stringify(order)
    });
    const data = await response.json();

    if (response.status === 401) {
      logout();
      document.getElementById('login-notice').innerHTML = loginMessage;
      return;
    }
    if (!response.ok) {
      orderMessage.textContent = data.message;
      orderMessage.className = 'text-danger';
      return;
    }

    cart = [];
    saveCart();
    document.getElementById('checkout-area').classList.add('d-none');
    document.getElementById('login-notice').innerHTML = '';
    orderMessage.className = '';
    orderMessage.innerHTML = '<h2 class="footer-title"></h2><p id="order-details"></p><a href="/">Back to coffee</a>';
    orderMessage.querySelector('h2').textContent = `Thank you, ${name}!`;
    orderMessage.querySelector('#order-details').textContent = `Order ${data._id} placed. Total: $${data.total.toFixed(2)}`;
  } catch (error) {
    orderMessage.innerHTML = '<p class="text-danger">Could not reach the server. Please try again.</p>';
  }
});

Object.keys(rules).forEach(field => {
  document.getElementById(field).addEventListener('input', () => {
    if (document.getElementById(field).classList.contains('is-invalid')) validateField(field);
  });
});

renderSummary();
