const form = document.getElementById("contactForm");
const tableBody = document.getElementById("contactsTable");

function removeEmptyMessage() {
  const emptyRow = tableBody.querySelector(".empty-row");

  if (emptyRow) {
    emptyRow.remove();
  }
}

function addContact(name, phone) {
  removeEmptyMessage();

  const row = document.createElement("tr");
  const nameCell = document.createElement("td");
  const phoneCell = document.createElement("td");

  nameCell.textContent = name;
  phoneCell.textContent = phone;

  row.append(nameCell, phoneCell);
  tableBody.appendChild(row);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = formData.get("name").trim();
  const phone = formData.get("phone").trim();

  if (!name || !phone) {
    return;
  }

  addContact(name, phone);
  form.reset();
  form.elements.name.focus();
});
