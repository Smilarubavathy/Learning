const form = document.querySelector('#login-form');
const studentId = document.querySelector('#student-id');
const password = document.querySelector('#password');
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  // Keep the form on this page and check the public demo values locally.
  event.preventDefault();
  const matches = studentId.value.trim().toUpperCase() === 'STU101' &&
    password.value === 'learn-git';

  result.dataset.state = matches ? 'success' : 'error';
  result.textContent = matches
    ? 'Welcome, student! Demo sign-in successful.'
    : 'That ID or password did not match. Try the demo credentials below.';
  password.value = '';
});

document.querySelector('#sign-in').disabled = false;
