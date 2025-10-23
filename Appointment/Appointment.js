const modeToggle = document.getElementById("mode-toggle");
const body = document.body;

modeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  if (body.classList.contains("dark-mode")) {
    modeToggle.textContent = "☀️ Dark Mode";
  } else {
    modeToggle.textContent = "🌙 Light Mode";
  }
});

const appointments = [
  { name: "John Dela Cruz", service: "Tooth Extraction", time: "10:00 AM", date: "2025-10-16" },
  { name: "Maria Santos", service: "Cleaning", time: "1:30 PM", date: "2025-10-16" },
  { name: "Carlos Tan", service: "Check-Up", time: "9:00 AM", date: "2025-10-17" },
  { name: "Angela Cruz", service: "Filling", time: "11:00 AM", date: "2025-10-18" },
];

document.getElementById("viewBtn").addEventListener("click", function() {
  const selectedDate = document.getElementById("appointmentDate").value;
  const tableBody = document.querySelector("#appointmentTable tbody");
  tableBody.innerHTML = "";
  

  const filtered = appointments.filter(app => app.date === selectedDate);

  if (filtered.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center;">No appointments found for this date.</td></tr>`;
  } else {
    filtered.forEach(app => {
      const row = `<tr>
        <td>${app.name}</td>
        <td>${app.service}</td>
        <td>${app.time}</td>
        <td>${app.date}</td>
      </tr>`;
      tableBody.innerHTML += row;
    });
  }
});
