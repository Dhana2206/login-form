const loginForm = document.querySelector("#login-form");
const successPopup = document.querySelector("#success-popup");
const closePopupButton = document.querySelector("#close-popup");
const emailInput = document.querySelector("#email");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!loginForm.reportValidity()) {
    return;
  }

  successPopup.hidden = false;
  closePopupButton.focus();
});

closePopupButton.addEventListener("click", () => {
  successPopup.hidden = true;
  emailInput.focus();
});

successPopup.addEventListener("click", (event) => {
  if (event.target === successPopup) {
    successPopup.hidden = true;
    emailInput.focus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !successPopup.hidden) {
    successPopup.hidden = true;
    emailInput.focus();
  }
});
