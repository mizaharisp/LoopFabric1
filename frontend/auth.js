console.log("✅ auth.js loaded");

document.getElementById('register-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const name = document.getElementById('register-name').value;
  const address = document.getElementById('register-address').value;
  const contact = document.getElementById('register-contact').value;
  const username = document.getElementById('register-username').value;
  const password = document.getElementById('register-password').value;

  fetch('http://localhost:5000/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, address, contact, username, password }),
  })
  .then(response => response.json())
  .then(data => {
    document.getElementById('register-message').innerText = data.message;
  })
  .catch((error) => {
    console.error('Error:', error);
    document.getElementById('register-message').innerText = 'An error occurred.';
  });
});

document.getElementById('login-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;

  fetch('http://localhost:5000/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  })
  .then(response => response.json())
  .then(data => {
    document.getElementById('login-message').innerText = data.message;
  })
  .catch((error) => {
    console.error('Error:', error);
    document.getElementById('login-message').innerText = 'An error occurred.';
  });
});

function goHome() {
  window.location.href = "index.html";
}
