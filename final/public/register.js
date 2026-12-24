const form = document.getElementById('register-form');
const message = document.getElementById('form-message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(name)) {
    message.textContent = 'Enter your full name (letters only, 2 to 50 characters).';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(email)) {
    message.textContent = 'Enter a valid email, for example name@example.com.';
    return;
  }
  if (password.length < 6) {
    message.textContent = 'Password must be at least 6 characters.';
    return;
  }

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await response.json();

    if (!response.ok) {
      message.textContent = data.message;
      return;
    }
    window.location.href = '/login?registered=1';
  } catch (error) {
    message.textContent = 'Could not reach the server.';
  }
});
