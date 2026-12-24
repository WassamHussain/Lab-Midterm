function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
  return JSON.parse(localStorage.getItem('user'));
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

const accountLink = document.getElementById('account-link');
const loggedInUser = getUser();

if (loggedInUser && getToken()) {
  accountLink.title = 'Log out ' + loggedInUser.name;
  accountLink.classList.add('logged-in');
  accountLink.addEventListener('click', (event) => {
    event.preventDefault();
    if (confirm('Log out ' + loggedInUser.name + '?')) {
      logout();
      window.location.href = '/';
    }
  });
}
