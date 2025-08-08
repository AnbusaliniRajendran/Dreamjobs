function showForm(type) {
  document.getElementById("loginForm").classList.toggle("hidden", type !== "login");
  document.getElementById("registerForm").classList.toggle("hidden", type !== "register");
}

document.querySelectorAll(".auth-form").forEach(form => {
  form.onsubmit = e => {
    e.preventDefault();
    alert(`${form.id === "loginForm" ? "Logged in" : "Registered"} successfully!`);
  };
});
