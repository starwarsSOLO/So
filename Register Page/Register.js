// Select elements
const modeToggle = document.getElementById("mode-toggle");
const body = document.body;
const form = document.getElementById("register-form");

// Dark/Light Mode Toggle
modeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    modeToggle.textContent = "☀️ Dark Mode";
  } else {
    modeToggle.textContent = "🌙 Light Mode";
  }
});

// Registration Form Validation
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirm-password").value.trim();

  // Simple validation
  if (!fullname || !email || !password || !confirmPassword) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  if (password !== confirmPassword) {
    alert("❌ Passwords do not match.");
    return;
  }

  // Save to localStorage (for demo only)
  const userData = { fullname, email, password };
  localStorage.setItem("dentafileUser", JSON.stringify(userData));

  alert("✅ Registration successful! Redirecting to Sign In page...");
  window.location.href = "../Sign in Page/Signin.html";
});
