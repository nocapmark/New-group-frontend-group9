const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const nameField = document.getElementById("name-field");
const submitBtn = document.getElementById("submit-btn");
const forgotLink = document.getElementById("forgot-link");


loginTab.addEventListener("click", function () {
  setError("name-error", "");
setError("email-error", "");
setError("password-error", "");
 loginTab.classList.add("active");
 signupTab.classList.remove("active");
 nameField.style.display = "none";
 submitBtn.textContent = "Log in";
 forgotLink.style.display = "block";
 
});

signupTab.addEventListener("click", function () {
setError("name-error", "");
setError("email-error", "");
setError("password-error", "");
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  nameField.style.display = "block";
  submitBtn.textContent = "Create account";
  forgotLink.style.display = "none";
});

const form = document.getElementById("auth-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
function setError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  setError("name-error", "");
  setError("email-error", "");
  setError("password-error", "");

  const isLogin = loginTab.classList.contains("active");
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  let valid = true;

  if (!isLogin && name === "") {
    setError("name-error", "Please enter your full name");
    valid = false;
  }
  if (email === "") {
    setError("email-error", "Please enter your email");
    valid = false;
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    setError("email-error", "Enter a valid email like you@example.com");
    valid = false;
  }
  if (password.length < 8) {
    setError("password-error", "Password must be at least 8 characters");
    valid = false;
  }

  if (valid) {
    if (!isLogin) {
      const user = { name: name, email: email, password: password };
      localStorage.setItem("tripboardUser", JSON.stringify(user));
      localStorage.setItem("tripboardLoggedIn", "true");
 window.location.href = "dashboard.html";
    } else {
      const saved = JSON.parse(localStorage.getItem("tripboardUser"));
      if (saved && saved.email === email && saved.password === password) {
        localStorage.setItem("tripboardLoggedIn", "true");
window.location.href = "dashboard.html";
      } else {
        setError("password-error", "Wrong email or password");
      }
    }
  }
});
const googleBtn = document.getElementById("google-btn");

googleBtn.addEventListener("click", function () {
  alert("Google sign-in is coming soon");
});
