document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('.form');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const toSignup = document.getElementById('toSignup');
  const toLogin = document.getElementById('toLogin');

  function showForm(id) {
    forms.forEach(f => f.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }

  // Attach listeners to links (prevent default navigation)
  toSignup.addEventListener('click', (e) => {
    e.preventDefault();
    showForm('signupForm');
  });
  toLogin.addEventListener('click', (e) => {
    e.preventDefault();
    showForm('loginForm');
  });

  // Simple demo validation for sign up (passwords must match)
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pwd = signupForm.querySelector('input[name="password"]').value;
    const pwd2 = signupForm.querySelector('input[name="confirmPassword"]').value;
    if (pwd !== pwd2) {
      // Better UX: show inline error in production. For now:
      alert('Passwords do not match. Please check and try again.');
      return;
    }

    // TODO: replace this with real signup flow (API call)
    console.log('Sign up data', {
      fullname: signupForm.fullname?.value,
      email: signupForm.email?.value
    });
    alert('Account created (demo). You can now log in.');
    showForm('loginForm');
  });

  // Login handler (demo)
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // TODO: replace with real authentication logic (API)
    const email = loginForm.email?.value;
    console.log('Logging in (demo)', email);
    alert('Logged in (demo). Redirect to Dashboard (implement).');
    // Example: window.location.href = '/dashboard.html';
  });

  // Login handler (demo)
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // Demo validation
  const email = loginForm.email?.value;
  const password = loginForm.password?.value;

  if (email && password) {
    alert('Login successful! Redirecting to your dashboard...');
    // Redirect after short delay
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  } else {
    alert('Please enter valid credentials.');
  }
});

});
