document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#signup-form");
  const birthdayInput = document.querySelector("#signup-birthday");
  const passwordInput = document.querySelector("#signup-password");
  const repeatInput = document.querySelector("#signup-password-repeat");
  const alertBanner = document.querySelector("#alertBanner");

  if (birthdayInput) {
    const today = new Date();
    birthdayInput.setAttribute("max", today.toISOString().split("T")[0]);
  }

  if (!form) return;

  form.addEventListener("submit", function (event) {
    const passwordsMatch = passwordInput && repeatInput && passwordInput.value === repeatInput.value;

    if (!form.checkValidity() || !passwordsMatch) {
      event.preventDefault();
      event.stopPropagation();

      if (!passwordsMatch && alertBanner) {
        alertBanner.classList.remove("hidden");
      }
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    form.classList.add("was-validated");
  });
});
