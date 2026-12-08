const API = "https://tripboard-backend.onrender.com/api";
const token = localStorage.getItem("tripboard_token");

if (!token) {
  window.location.href = "signup.html";
}

const avatarBtn = document.getElementById("userAvatar");

function getInitials(fullName) {
  if (!fullName) return "AM";
  const parts = fullName.trim().split(" ").filter(Boolean);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return parts[0].charAt(0).toUpperCase() + parts[parts.length - 1].charAt(0).toUpperCase();
}

function setAvatar(name) {
  if (!avatarBtn) return;
  if (name) {
    avatarBtn.textContent = getInitials(name);
  } else {
    const saved = localStorage.getItem("tripboard_initials");
    if (saved) avatarBtn.textContent = saved;
  }
}

async function loadUser() {
  const savedName = localStorage.getItem("tripboard_name");
  if (savedName) {
    setAvatar(savedName);
    return;
  }

  try {
    const res = await fetch(API + "/users/me", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    const name = data.data?.name || data.name || "";
    if (name) {
      localStorage.setItem("tripboard_name", name);
      localStorage.setItem("tripboard_initials", getInitials(name));
      setAvatar(name);
    }
  } catch (err) {
    console.log(err);
  }
}

avatarBtn.addEventListener("click", function () {
  window.location.href = "Profile.html";
});

document.getElementById("notifBtn").addEventListener("click", function () {
  window.location.href = "Alert.html";
});

document.getElementById("newTripBtn").addEventListener("click", function () {
  window.location.href = "Create-trips.html";
});

loadUser();