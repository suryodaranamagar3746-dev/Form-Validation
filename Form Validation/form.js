// DOM references for form inputs and feedback elements
const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const passwordStrength = document.getElementById("passwordStrength");
const successMessage = document.getElementById("successMessage");

// Validation patterns for email format and strong passwords
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const strongPasswordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

// Evaluate password strength live as the user types
passwordInput.addEventListener("input", () => {
  const value = passwordInput.value;

  // Clear indicator when the field is empty
  if (value.length === 0) {
    passwordStrength.textContent = "";
    passwordStrength.className = "";
    return;
  }

  // Toggle green ("strong") or red ("weak") styling
  if (strongPasswordRegex.test(value)) {
    passwordStrength.textContent = "Strong password";
    passwordStrength.className = "strong";
  } else {
    passwordStrength.textContent = "Weak password (min 8 chars, letters, numbers & symbol)";
    passwordStrength.className = "weak";
  }
});

// Validate all required fields on form submission
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;

  // Reset previous messages before re-validating
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  successMessage.textContent = "";

  // Check name
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  }

  // Check email presence and format
  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  // Check password presence and strength requirement
  if (passwordInput.value === "") {
    passwordError.textContent = "Password is required.";
    isValid = false;
  } else if (!strongPasswordRegex.test(passwordInput.value)) {
    passwordError.textContent = "Please use a strong password.";
    isValid = false;
  }

  // Show confirmation and reset state when all checks pass
  if (isValid) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();
    passwordStrength.textContent = "";
    passwordStrength.className = "";
  }
});
