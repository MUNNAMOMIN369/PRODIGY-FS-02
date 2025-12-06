const API_BASE = "";

// ------- Register -------
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("registerError");
    errorEl.textContent = "";

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value.trim();

    try {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      });

      if (!res.ok) {
        const data = await res.json();
        errorEl.textContent = data.message || "Registration failed";
        return;
      }

      await res.json();
      window.location.href = "dashboard.html";
    } catch (err) {
      errorEl.textContent = "Server error. Please try again.";
      console.error(err);
    }
  });
}

// ------- Login -------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("loginError");
    errorEl.textContent = "";

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        const data = await res.json();
        errorEl.textContent = data.message || "Login failed";
        return;
      }

      await res.json();
      window.location.href = "dashboard.html";
    } catch (err) {
      errorEl.textContent = "Server error. Please try again.";
      console.error(err);
    }
  });
}
