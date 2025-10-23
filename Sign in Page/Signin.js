// Select elements
const modeToggle = document.getElementById("mode-toggle");
const body = document.body;
const form = document.getElementById("signin-form");

// Dark/Light Mode Toggle
modeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    modeToggle.textContent = "☀️ Dark Mode";
  } else {
    modeToggle.textContent = "🌙 Light Mode";
  }
});

// Sign-in Validation
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (email === "admin@dentafile.com" && password === "12345") {
    alert("✅ Sign-in successful!");
    window.location.href = "../Home Page/Home.html";
  } else {
    alert("❌ Invalid email or password. Please try again.");
  }
});
