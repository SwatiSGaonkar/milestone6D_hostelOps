// ===== ADMIN LOGIN =====

function adminLogin() {
  const user = document.getElementById("aUser").value;
  const pass = document.getElementById("aPass").value;

  if (user === "admin" && pass === "admin123") {
    localStorage.setItem("role", "admin");
    window.location.href = "admin-dashboard.html";
  } else {
    document.getElementById("aError").innerText = "Invalid credentials";
  }
}

// ===== STUDENT REGISTRATION =====

function registerUser() {
  const name = regName.value.trim();
  const username = regUser.value.trim();
  const password = regPass.value.trim();

  if (!name || !username || !password) {
    alert("Fill all fields");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  users.push({ name, username, password });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered successfully!");
  location.href = "student-login.html";
}

// ===== STUDENT LOGIN =====

function studentLogin() {
  const user = sUser.value.trim();
  const pass = sPass.value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const found = users.find(
    u => u.username === user && u.password === pass
  );

  if (found) {
    localStorage.setItem("role", "student");
    localStorage.setItem("studentName", found.name);
    location.href = "student-dashboard.html";
  } else {
    sError.innerText = "Invalid credentials";
  }
}

// ===== LOGOUT =====

function logout() {
  localStorage.removeItem("role");
  localStorage.removeItem("studentName");
  location.href = "index.html";
}

// ===== COMPLAINT SYSTEM =====

const STORAGE_KEY = "complaints";

function submitComplaint() {
  const studentName = localStorage.getItem("studentName");

  const complaint = {
    studentName,
    category: category.value,
    description: description.value,
    priority: priority.value,
    status: "Pending"
  };

  const complaints = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  complaints.push(complaint);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));

  alert("Complaint submitted!");
  description.value = "";

  renderStudentComplaints();
}

// ===== STUDENT VIEW =====

function renderStudentComplaints() {
  const list = document.getElementById("complaintList");
  if (!list) return;

  const complaints = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  list.innerHTML = complaints
    .map(c => `
      <li>${c.category} — ${c.priority} — <b>${c.status}</b></li>
    `)
    .join("");
}

// ===== ADMIN VIEW =====

function renderAdminComplaints() {
  const list = document.getElementById("adminList");
  if (!list) return;

  const complaints = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  list.innerHTML = complaints
    .map((c, i) => `
      <li>
        <b>${c.studentName}</b> — ${c.category} — ${c.priority}
        <br>${c.description}
        <br>Status: ${c.status}
        <button onclick="resolveComplaint(${i})">Resolve</button>
      </li>
    `)
    .join("");
}

// ===== RESOLVE =====

function resolveComplaint(i) {
  const complaints = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  complaints[i].status = "Resolved";

  localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));

  renderAdminComplaints();
}