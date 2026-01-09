document.addEventListener("DOMContentLoaded", () => {
  const user = localStorage.getItem("loginUser");

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("navUser").innerText = user;
  document.getElementById("profileName").innerText = user;
});

function toggleProfile() {
  document.getElementById("profileMenu").classList.toggle("show");
}
