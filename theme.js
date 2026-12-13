const root = document.documentElement;
const preference = window.matchMedia("(prefers-color-scheme: dark)");

// Apply a saved choice before the page body renders to avoid a color flash.
try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
  }
} catch {
  // The system preference remains the fallback if storage is unavailable.
}

function activeTheme() {
  return root.dataset.theme || (preference.matches ? "dark" : "light");
}

function updateButton(button) {
  const current = activeTheme();
  const next = current === "dark" ? "light" : "dark";
  button.textContent = next === "dark" ? "☾" : "☀";
  button.setAttribute("aria-label", `Switch to ${next} mode`);
  button.setAttribute("aria-pressed", String(current === "dark"));
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".theme-toggle");
  if (!button) return;

  updateButton(button);

  button.addEventListener("click", () => {
    root.dataset.theme = activeTheme() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // The selected theme still applies for the current page view.
    }
    updateButton(button);
  });

  preference.addEventListener("change", () => {
    if (!root.dataset.theme) updateButton(button);
  });
});
