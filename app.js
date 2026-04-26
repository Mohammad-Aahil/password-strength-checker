const input = document.getElementById("passwordInput");
const strengthText = document.getElementById("strengthText");

const rules = {
  length: document.getElementById("rule-length"),
  upper: document.getElementById("rule-upper"),
  lower: document.getElementById("rule-lower"),
  number: document.getElementById("rule-number"),
  special: document.getElementById("rule-special")
};

input.addEventListener("input", () => {
  password = input.value;
  calculateStrength(password);
  render();
});

function render() {
  strengthText.textContent = strength;

  meterBar.style.width = score * 20 + "%";
  meterBar.style.background =
    strength === "Strong" ? "green" :
    strength === "Medium" ? "orange" : "red";

  rules.length.classList.toggle("valid", hasMinLength(password));
  rules.upper.classList.toggle("valid", hasUpperCase(password));
  rules.lower.classList.toggle("valid", hasLowerCase(password));
  rules.number.classList.toggle("valid", hasNumber(password));
  rules.special.classList.toggle("valid", hasSpecialChar(password));
}

const toggleBtn = document.getElementById('toggleVisibility');
toggleBtn.style.cursor = 'pointer';
toggleBtn.addEventListener("click", () => {
  if (input.type === "password") {
    input.type = "text";
    toggleBtn.textContent = "🙈";
  } else {
    input.type = "password";
    toggleBtn.textContent = "👁️";
  }
});