// Basic SPA-like navigation using header buttons
const handleNavClick = (target) => {
  switch (target) {
    case "home":
      window.location.href = "index.html";
      break;
    case "login":
      window.location.href = "login.html";
      break;
    case "register":
      window.location.href = "register.html";
      break;
    case "dashboard":
      window.location.href = "dashboard.html";
      break;
  }
};

document.querySelectorAll("[data-nav]").forEach((btn) => {
  btn.addEventListener("click", () => {
    handleNavClick(btn.getAttribute("data-nav"));
  });
});
