const dashAPI = "";

// elements
const welcomeText = document.getElementById("welcomeText");
const empForm = document.getElementById("employeeForm");
const empSubmitBtn = document.getElementById("empSubmitBtn");
const empErrorEl = document.getElementById("empFormError");
const empTableBody = document.getElementById("employeeTableBody");
const logoutBtn = document.getElementById("logoutBtn");

let editingId = null;

// --------- Check logged-in user ----------
async function fetchCurrentUser() {
  try {
    const res = await fetch(`${dashAPI}/api/auth/me`);
    const user = await res.json();
    if (!user) {
      window.location.href = "login.html";
      return;
    }
    if (welcomeText) {
      welcomeText.textContent = `Logged in as ${user.name} (${user.email})`;
    }
  } catch (err) {
    console.error(err);
    window.location.href = "login.html";
  }
}

// --------- Load employees ----------
async function loadEmployees() {
  try {
    const res = await fetch(`${dashAPI}/api/employees`);
    if (!res.ok) throw new Error("Failed to load employees");
    const employees = await res.json();
    renderEmployees(employees);
  } catch (err) {
    console.error(err);
  }
}

function renderEmployees(list) {
  empTableBody.innerHTML = "";
  if (!list.length) {
    empTableBody.innerHTML =
      '<tr><td colspan="6" style="opacity:.8;">No employees yet. Add one above.</td></tr>';
    return;
  }

  list.forEach((emp) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.position}</td>
      <td>${emp.department}</td>
      <td>₹${emp.salary}</td>
      <td>
        <button class="btn-small" data-edit="${emp._id}">Edit</button>
        <button class="btn-small danger" data-del="${emp._id}">Delete</button>
      </td>
    `;
    empTableBody.appendChild(tr);
  });
}

// --------- Add / Update employee ----------
if (empForm) {
  empForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    empErrorEl.textContent = "";

    const payload = {
      name: document.getElementById("empName").value.trim(),
      email: document.getElementById("empEmail").value.trim(),
      position: document.getElementById("empPosition").value.trim(),
      department: document.getElementById("empDept").value.trim(),
      salary: Number(document.getElementById("empSalary").value)
    };

    if (!payload.name || !payload.email || !payload.position || !payload.department) {
      empErrorEl.textContent = "All fields are required.";
      return;
    }

    try {
      const url = editingId
        ? `${dashAPI}/api/employees/${editingId}`
        : `${dashAPI}/api/employees`;
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        empErrorEl.textContent = "Failed to save employee.";
        return;
      }

      await res.json();
      empForm.reset();
      editingId = null;
      empSubmitBtn.textContent = "Add";
      loadEmployees();
    } catch (err) {
      console.error(err);
      empErrorEl.textContent = "Server error.";
    }
  });
}

// --------- Edit / Delete buttons ----------
if (empTableBody) {
  empTableBody.addEventListener("click", async (e) => {
    const editId = e.target.getAttribute("data-edit");
    const delId = e.target.getAttribute("data-del");

    if (editId) {
      // find that row data from table
      const row = e.target.closest("tr").children;
      document.getElementById("empName").value = row[0].textContent;
      document.getElementById("empEmail").value = row[1].textContent;
      document.getElementById("empPosition").value = row[2].textContent;
      document.getElementById("empDept").value = row[3].textContent;
      document.getElementById("empSalary").value = row[4].textContent.replace("₹", "");
      editingId = editId;
      empSubmitBtn.textContent = "Update";
    }

    if (delId) {
      if (!confirm("Delete this employee?")) return;
      try {
        const res = await fetch(`${dashAPI}/api/employees/${delId}`, {
          method: "DELETE"
        });
        if (res.ok) {
          loadEmployees();
        }
      } catch (err) {
        console.error(err);
      }
    }
  });
}

// --------- Logout ----------
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try {
      await fetch(`${dashAPI}/api/auth/logout`, { method: "POST" });
      window.location.href = "login.html";
    } catch (err) {
      console.error(err);
    }
  });
}

// --------- Init ----------
(async function initDashboard() {
  if (!welcomeText) return; // not on dashboard page
  await fetchCurrentUser();
  await loadEmployees();
})();
