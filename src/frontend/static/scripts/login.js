document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.querySelector("#login-form");
  const alertBanner = document.querySelector("#alertBanner");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      if (!loginForm.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      loginForm.classList.add("was-validated");
    });
  }

  const showAlert = window.location.search === "?msg=Login+Failed";
  if (showAlert && alertBanner) {
    alertBanner.classList.remove("hidden");
  }
});
