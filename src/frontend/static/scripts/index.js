document.addEventListener("DOMContentLoaded", function () {
  const depositForm = document.querySelector("#deposit-form");
  const paymentForm = document.querySelector("#payment-form");
  const depositModal = document.querySelector("#deposit-modal");
  const paymentModal = document.querySelector("#payment-modal");

  function uuidv4() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function refreshModals() {
    const paymentSelection = document.querySelector("#payment-accounts")?.value;
    const depositSelection = document.querySelector("#accounts")?.value;

    if (paymentSelection === "add") {
      document.querySelector("#otherAccountInputs")?.classList.remove("hidden");
    } else {
      document.querySelector("#otherAccountInputs")?.classList.add("hidden");
    }

    if (depositSelection === "add") {
      document.querySelector("#otherDepositInputs")?.classList.remove("hidden");
    } else {
      document.querySelector("#otherDepositInputs")?.classList.add("hidden");
    }

    const paymentUuid = document.querySelector("#payment-uuid");
    const depositUuid = document.querySelector("#deposit-uuid");
    if (paymentUuid) paymentUuid.value = uuidv4();
    if (depositUuid) depositUuid.value = uuidv4();
  }

  function openModal(type) {
    if (type === "deposit") depositModal?.classList.remove("hidden");
    if (type === "payment") paymentModal?.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  function closeModal(type) {
    if (type === "deposit") depositModal?.classList.add("hidden");
    if (type === "payment") paymentModal?.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", function () {
      openModal(button.getAttribute("data-open-modal"));
      refreshModals();
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", function () {
      closeModal(button.getAttribute("data-close-modal"));
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal("deposit");
      closeModal("payment");
    }
  });

  if (depositForm) {
    depositForm.addEventListener("submit", function (event) {
      const isNewAccount = document.querySelector("#accounts")?.value === "add";
      const externalAccount = document.querySelector("#external_account_num");
      const externalRouting = document.querySelector("#external_routing_num");
      const amount = parseFloat(document.querySelector("#deposit-amount")?.value || "0");

      if (externalAccount) externalAccount.required = isNewAccount;
      if (externalRouting) externalRouting.required = isNewAccount;

      if (!depositForm.checkValidity() || amount <= 0) {
        event.preventDefault();
        event.stopPropagation();
      }
      depositForm.classList.add("was-validated");
    });
  }

  if (paymentForm) {
    paymentForm.addEventListener("submit", function (event) {
      const isNewRecipient = document.querySelector("#payment-accounts")?.value === "add";
      const recipientInput = document.querySelector("#contact_account_num");
      const amount = parseFloat(document.querySelector("#payment-amount")?.value || "0");

      if (recipientInput) recipientInput.required = isNewRecipient;

      if (!paymentForm.checkValidity() || amount <= 0) {
        event.preventDefault();
        event.stopPropagation();
      }
      paymentForm.classList.add("was-validated");
    });
  }

  document.querySelectorAll(".deposit-cancel").forEach((button) => {
    button.addEventListener("click", function () {
      depositForm?.reset();
      refreshModals();
    });
  });

  document.querySelectorAll(".payment-cancel").forEach((button) => {
    button.addEventListener("click", function () {
      paymentForm?.reset();
      refreshModals();
    });
  });

  document.querySelector("#payment-accounts")?.addEventListener("change", refreshModals);
  document.querySelector("#accounts")?.addEventListener("change", refreshModals);

  refreshModals();
});
