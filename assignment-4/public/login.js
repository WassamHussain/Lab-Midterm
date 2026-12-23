const form = document.getElementById('login-form');
const message = document.getElementById('form-message');

if (new URLSearchParams(window.location.search).get('registered')) {
  message.className = 'text-success';
  message.textContent = 'Account created. Please log in.';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.className = 'text-danger';
  message.textContent = '';

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message;
      return;
    }

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    const next = new URLSearchParams(window.location.search).get('next');
    window.location.href = next === 'checkout' ? '/checkout' : '/';
  } catch (error) {
    message.textContent = 'Could not reach the server.';
  }
});
