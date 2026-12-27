import { validate } from "./validation.js";

const form = document.querySelector("[data-contact]");
if (form) {
  const status = form.querySelector("[role=status]");
  const fields = [...form.querySelectorAll("input, textarea")];
  const errors = () => validate(Object.fromEntries(new FormData(form)), document.documentElement.lang);
  function showError(field, message) {
    document.getElementById(field.id + "-error").textContent = message || "";
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  for (const field of fields) {
    field.addEventListener("input", () => {
      status.textContent = "";
      if (field.hasAttribute("aria-invalid")) showError(field, errors()[field.name]);
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    const problems = errors();
    for (const field of fields) showError(field, problems[field.name]);
    const firstInvalid = fields.find(field => problems[field.name]);
    if (firstInvalid) {
      status.textContent = "";
      firstInvalid.focus();
      return;
    }
    form.reset();
    status.textContent = status.dataset.success;
  });

  // Özel doğrulama yalnızca olay dinleyicileri hazır olduğunda devreye girer.
  form.noValidate = true;
  form.querySelector("[type=submit]").disabled = false;
}
