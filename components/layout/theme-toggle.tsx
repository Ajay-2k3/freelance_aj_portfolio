"use client";
import { Moon, Sun } from "lucide-react";
export function ThemeToggle() {
  function toggle() {
    const theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem("ajay-theme", theme);
    } catch {
      /* Works without persistent storage. */
    }
  }
  return (
    <button
      type="button"
      className="icon-button theme-toggle"
      onClick={toggle}
      aria-label="Switch color theme"
    >
      <Sun className="sun-icon" size={19} />
      <Moon className="moon-icon" size={19} />
    </button>
  );
}
