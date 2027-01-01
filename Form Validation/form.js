const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const passwordStrength = document.getElementById("passwordStrength");
const successMessage = document.getElementById("successMessage");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;

  if (value.length === 0) {
    passwordStrength.textContent = "";
    passwordStrength.className = "";
    return;
  }

  if (strongPasswordRegex.test(value)) {
    passwordStrength.textContent = "Strong password";
    passwordStrength.className = "strong";
  } else {
    passwordStrength.textContent = "Weak password (min 8 chars, letters, numbers & symbol)";
    passwordStrength.className = "weak";
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  successMessage.textContent = "";

  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  if (passwordInput.value === "") {
    passwordError.textContent = "Password is required.";
    isValid = false;
  } else if (!strongPasswordRegex.test(passwordInput.value)) {
    passwordError.textContent = "Please use a strong password.";
    isValid = false;
  }

  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();
    passwordStrength.textContent = "";
    passwordStrength.className = "";
  }
});
