const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");
const nameField = document.getElementById("name-field");
const submitBtn = document.getElementById("submit-btn");
const forgotLink = document.getElementById("forgot-link");


loginTab.addEventListener("click", function () {
 loginTab.classList.add("active");
 signupTab.classList.remove("active");
 nameField.style.display = "none";
 submitBtn.textContent = "Log in";
 forgotLink.style.display = "block";
 
});

signupTab.addEventListener("click", function () {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");
  nameField.style.display = "block";
  submitBtn.textContent = "Create account";
  forgotLink.style.display = "none";
});