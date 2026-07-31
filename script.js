const themeToggle = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "go to mode☀️";
} else {
  themeToggle.textContent = "go to mode🌙";
}

function triggerThemeTransition() {
  document.body.classList.add("theme-transition");
  window.setTimeout(() => {
    document.body.classList.remove("theme-transition");
  }, 800);
}

themeToggle.addEventListener("click", () => {
  triggerThemeTransition();
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "go to mode☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "go to mode🌙";
  }
});
