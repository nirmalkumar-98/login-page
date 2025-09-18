function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const notRobot = document.getElementById('notRobot').checked;

  if (!name || !email || !password) {
    alert('Please fill in all fields.');
    return false;
  }
  if (!notRobot) {
    alert('Please confirm you are not a robot.');
    return false;
  }

  alert(`Account created for ${name}!`);
  return false;
}

function googleSignup() {
  alert('Google signup clicked!');
}
