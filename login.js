const form = document.getElementById("login-form");

form.addEventListener("submit", function(e) {

  e.preventDefault();
  const userName = document.getElementById("userName").value;
  const password = document.getElementById("password").value;

  const user = { userName, password };

  localStorage.setItem("currentUser", JSON.stringify(user));
  form.reset();
  window.location.replace("./dashboard/index.html");
});
