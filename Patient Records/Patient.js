// --- Dark Mode Toggle ---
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

// --- Add Patient Record (Prompt Example) ---
const addBtn = document.getElementById("addBtn");
const table = document.getElementById("patientTable").getElementsByTagName("tbody")[0];

addBtn.addEventListener("click", () => {
  const name = prompt("Enter patient name:");
  const age = prompt("Enter patient age:");
  const contact = prompt("Enter contact number:");
  const lastVisit = prompt("Enter last visit date (YYYY-MM-DD):");

  if (name && age && contact && lastVisit) {
    const newRow = table.insertRow();
    const idCell = newRow.insertCell(0);
    const nameCell = newRow.insertCell(1);
    const ageCell = newRow.insertCell(2);
    const contactCell = newRow.insertCell(3);
    const visitCell = newRow.insertCell(4);
    const actionCell = newRow.insertCell(5);

    idCell.textContent = String(table.rows.length).padStart(3, "0");
    nameCell.textContent = name;
    ageCell.textContent = age;
    contactCell.textContent = contact;
    visitCell.textContent = lastVisit;

    actionCell.innerHTML = `
      <button class="edit">✏️</button>
      <button class="delete">🗑️</button>
    `;
  }
});

// --- Delete Record ---
table.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete")) {
    const row = e.target.closest("tr");
    if (confirm("Are you sure you want to delete this record?")) {
      row.remove();
    }
  }
});

// --- Search Function ---
const search = document.getElementById("search");
search.addEventListener("keyup", () => {
  const filter = search.value.toLowerCase();
  const rows = table.getElementsByTagName("tr");

  for (let row of rows) {
    const nameCell = row.getElementsByTagName("td")[1];
    if (nameCell) {
      const textValue = nameCell.textContent || nameCell.innerText;
      row.style.display = textValue.toLowerCase().includes(filter) ? "" : "none";
    }
  }
});
