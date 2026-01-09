function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    localStorage.setItem("loginUser", user);
    window.location.href = "index.html";
  } else {
    alert("Username dan password wajib diisi");
  }
}

function logout() {
  localStorage.removeItem("loginUser");
  window.location.href = "login.html";
}

function register() {
  alert("Simulasi register berhasil, silakan login");
}
