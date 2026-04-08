document.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.key.toLowerCase() === "d") {
    e.preventDefault();
    toggleTheme();
  }
});

function toggleTheme() {
  document.body.classList.toggle("dark");
  const theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
}
