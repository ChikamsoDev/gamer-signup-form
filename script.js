const formContainer = document.getElementById("form-container");
const INPUTNAMES = ["username", "email", "password", "confirm", "terms"];
const USERNAME_PATTERN = /^[a-zA-Z0-9_-]+$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const seePassword = document.querySelectorAll(".eye")
const submit = document.getElementById("submit-btn")


function getError(input) {
  const value = input.name === "password" || input.name === "confirm"
    ? input.value
    : input.value.trim();

  if (input.name === "username") {
    if (value === "") return "Enter a callsign";
    if (value.length < 3) return "Use at least 3 characters";
    if (value.length > 20) return "Use 20 characters or fewer";
    if (!USERNAME_PATTERN.test(value)) {
      return "Use only letters, numbers, _ or -";
    }
  }

  if (input.name === "email") {
    if (value === "") return "Enter your email";
    if (!EMAIL_PATTERN.test(value)) {
      return "Enter a valid email, like you@example.com";
    }
  }

  if (input.name === "password") {
    if (value === "") return "Enter a password";
    if (value.length < 8) return "Use at least 8 characters";
  }

  if (input.name === "confirm") {
    if (value === "") return "Confirm your password";
    if (value !== formContainer.elements.password.value) {
      return "Passwords don't match";
    }
  }

  if (input.name === "terms") {
    if (!input.checked) {
      return "Accept the terms to continue";
    }
  }

  return "";
}

function validate(input) {
  const message = getError(input);
  const hasError = message !== "";

  const errorEl = document.getElementById(`${input.name}-error`);
  const hintEl = document.getElementById(`${input.name}-hint`);

  errorEl.textContent = message;
  errorEl.hidden = !hasError;

  errorEl.classList.toggle("has-error", hasError);

  if (hintEl) hintEl.hidden = hasError;

  input.setAttribute("aria-invalid", hasError);

  return !hasError;
}

formContainer.addEventListener("submit", (event) => {
  event.preventDefault();

  INPUTNAMES.forEach((name) => {
    validate(formContainer.elements[name]);
  });

  updateStatus();

  const isFormValid = INPUTNAMES.every((name) => {
    return validate(formContainer.elements[name]);
  });

  if (!isFormValid) return;

  const username = formContainer.elements.username.value.trim();
  const originalLabel = submit.textContent;

  submit.style.backgroundColor = 'var(--n900)';
  submit.style.color = 'var(--lime)';
  submit.style.border = '1px solid var(--lime)';
  submit.style.textTransform = 'uppercase';
  submit.textContent = 'Transmitting_';
  submit.disabled = true;

  setTimeout(() => {
    submit.textContent = 'Sent';

    setTimeout(() => {
      submit.textContent = originalLabel;
      submit.style.backgroundColor = '';
      submit.style.color = '';
      submit.style.border = '';
      submit.style.textTransform = '';
      submit.disabled = false;

      document.activeElement.blur();
      formContainer.classList.add("success");
      formContainer.innerHTML = `
        <img class="success-icon" src="assets/images/icon-hex-check.svg" alt="">
        <h2 class="success-title" tabindex="-1"><span class="slashes" aria-hidden="true">//</span> Handshake complete</h2>
        <p class="success-text">Operator <span class="accent">${username}</span> provisioned. Your account is ready.</p>
        <a class="btn" href="#">Continue to log in</a>
      `;
      formContainer.querySelector(".success-title").focus();
    }, 1500);
  }, 2000);
  statusItems.forEach((item) => (item.textContent = "Locked"));
  readyTexts.forEach((el) => (el.textContent = "Provisioned"));
});


seePassword.forEach((button) => {
  button.addEventListener("click", () => {
    const input = button.parentElement.querySelector("input");
    const show = input.type === "password";
    const icon = button.querySelector("img")

    input.type = show ? "text" : "password";
    icon.src = show
    ? "assets/images/icon-eye-off.svg"
    : "assets/images/icon-eye.svg";
    button.setAttribute("aria-pressed", show);
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

INPUTNAMES.forEach((name) => {
  const input = formContainer.elements[name];

  input.addEventListener("blur", () => validate(input));

  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid") === "true") validate(input);

    // editing the password can make "confirm" wrong
    const confirm = formContainer.elements.confirm;
    if (name === "password" && confirm.value) validate(confirm);
  });
});

const statusItems = document.querySelectorAll(".status li span:last-child");
const readyTexts = document.querySelectorAll(".ready-text");
const operator = document.querySelector(".operator");

function shortStatus(input) {
  if (getError(input) === "") return "OK";
  if (input.name === "terms") return "Required";
  if (input.getAttribute("aria-invalid") !== "true") return "Pending";
  if (input.value === "") return "Required";
  if (input.name === "email") return "Malformed";
  if (input.name === "confirm") return "Mismatch";
  if (input.name === "username" && input.value.trim().length >= 3) return "Invalid";
  return "Too short";
}

function updateStatus() {
  if (formContainer.classList.contains("success")) return;
  let ready = 0;

  INPUTNAMES.forEach((name, i) => {
    const input = formContainer.elements[name];
    const text = shortStatus(input);
    const flagged = input.getAttribute("aria-invalid") === "true";
    if (text === "OK") ready++;

    statusItems[i].textContent = text;
    statusItems[i].classList.toggle("ok", text === "OK");
    statusItems[i].classList.toggle("bad", flagged && text !== "OK");
  });

  readyTexts.forEach((el) => {
    el.textContent = `${ready}/${INPUTNAMES.length} ready`;
    el.classList.toggle("complete", ready === INPUTNAMES.length);
  });

  const username = formContainer.elements.username;
  const valid = getError(username) === "";
  operator.textContent = valid ? username.value.trim() : "Unassigned";
  operator.classList.toggle("empty", !valid);
}

formContainer.addEventListener("input", updateStatus);
formContainer.addEventListener("focusout", updateStatus);
updateStatus();

const passwordInput = formContainer.elements.password;
const passwordBlock = passwordInput.closest(".input-div");
const strengthText = document.getElementById("password-strength");
const LEVELS = ["", "Weak", "Fair", "Good", "Strong"];

function getStrength(value) {
  if (value === "") return 0;
  if (value.length < 8) return 1;

  const kinds = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/]
    .filter((pattern) => pattern.test(value)).length;
  const bonus = value.length >= 12 ? 1 : 0;

  return Math.min(kinds + bonus, 4);
}

passwordInput.addEventListener("input", () => {
  const level = getStrength(passwordInput.value);
  passwordBlock.dataset.level = level;
  strengthText.textContent = LEVELS[level];
});