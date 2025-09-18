function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  
  if (!email || !password) {
    alert('Please fill in both fields.');
    return false;
  }

//   alert('Login successful!');
  alert(`Logged in as ${email}`);
  return false;
}

function googleLogin() {
    
  alert('Google login clicked!');
}
