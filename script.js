const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const themeBtn = document.getElementById("theme-btn");

// Open and close the mobile menu
menuBtn.addEventListener("click", () => {
  menu.classList.toggle("open");
});

// Close the menu after clicking a link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => menu.classList.remove("open"));
});

// Dark mode, remembered between visits
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
});

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();