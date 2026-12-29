// NOTE ON THEME: In header.php, there is an inline script that looks at localStorage
// and sets either .theme-light or .theme-dark on the <html> element

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.contains("theme-dark");

  if (isDark) {
    html.classList.remove("theme-dark");
    html.classList.add("theme-light");
    localStorage.setItem("theme", "light");
  } else {
    html.classList.remove("theme-light");
    html.classList.add("theme-dark");
    localStorage.setItem("theme", "dark");
  }
}