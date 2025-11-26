let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = -1;
let photoBase64 = ""; 

showContacts();

// Dark Mode

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// Profile Photo Preview

function previewPhoto() {
  const file = document.getElementById("photoInput").files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      photoBase64 = reader.result;
      document.getElementById("previewImg").src = photoBase64;
    };
    reader.readAsDataURL(file);
  }
}

// Save / Update Contact

function saveContact() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const group = document.getElementById("group").value;

  if (!name || !phone || !email) {
    alert("Please fill all fields!");
    return;
  }

  const contact = { name, phone, email, group, photo: photoBase64 || "default-avatar.png" };

  if (editIndex === -1) {
    contacts.push(contact);
  } else {
    contacts[editIndex] = contact;
    editIndex = -1;
    document.getElementById("addBtn").innerText = "Save Contact";
  }

  localStorage.setItem("contacts", JSON.stringify(contacts));
  clearForm();
  showContacts();
}

// ----------------------
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("email").value = "";
  document.getElementById("group").value = "Family";
  document.getElementById("previewImg").src = "default-avatar.png";
  photoBase64 = "";
}

// ----------------------
function showContacts() {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  contacts.forEach((c, i) => {
    list.innerHTML += `
      <div class="contact-card">
        <img src="${c.photo}">
        <div class="contact-info">
          <strong>${c.name}</strong>
          <span class="group-tag">${c.group}</span>
          <p>📞 ${c.phone}</p>
          <p>📧 ${c.email}</p>
        </div>

        <button class="edit-btn" onclick="editContact(${i})">Edit</button>
        <button class="delete-btn" onclick="deleteContact(${i})">Delete</button>
      </div>
    `;
  });
}

// ----------------------
function deleteContact(i) {
  contacts.splice(i, 1);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  showContacts();
}

// ----------------------
function editContact(i) {
  const c = contacts[i];
  editIndex = i;

  document.getElementById("name").value = c.name;
  document.getElementById("phone").value = c.phone;
  document.getElementById("email").value = c.email;
  document.getElementById("group").value = c.group;
  document.getElementById("previewImg").src = c.photo;

  photoBase64 = c.photo;

  document.getElementById("addBtn").innerText = "Update Contact";
}

// ----------------------
function searchContacts() {
  const key = document.getElementById("searchInput").value.toLowerCase();

  const filtered = contacts.filter(c => c.name.toLowerCase().includes(key));

  const list = document.getElementById("contactList");
  list.innerHTML = "";

  filtered.forEach((c, i) => {
    list.innerHTML += `
      <div class="contact-card">
        <img src="${c.photo}">
        <div class="contact-info">
          <strong>${c.name}</strong>
          <span class="group-tag">${c.group}</span>
          <p>📞 ${c.phone}</p>
          <p>📧 ${c.email}</p>
        </div>

        <button class="edit-btn" onclick="editContact(${i})">Edit</button>
        <button class="delete-btn" onclick="deleteContact(${i})">Delete</button>
      </div>
    `;
  });
}
