// ThemeToggle.js is a button that switches between light and dark mode.
// It saves the choice in the browser (localStorage) so it's remembered next visit.
"use client";

import { useEffect, useState } from "react";

// Figure out which theme is showing right now:
// a saved choice wins, otherwise use the computer's system setting.
function getCurrentTheme() {
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return systemPrefersDark ? "dark" : "light";
}

export default function ThemeToggle() {
  // Starts as null because the browser's settings aren't known until the page loads.
  const [theme, setTheme] = useState(null);

  // Runs once in the browser after the page loads.
  useEffect(() => {
    setTheme(getCurrentTheme());

    // If the user hasn't picked a theme, follow system changes live.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      if (!localStorage.getItem("theme")) {
        setTheme(media.matches ? "dark" : "light");
      }
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function toggleTheme() {
    const newTheme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", newTheme); // remember the choice
    document.documentElement.dataset.theme = newTheme; // sets <html data-theme="...">
    setTheme(newTheme);
  }

  // Don't show the button until we know the theme (avoids a flicker).
  if (theme === null) {
    return <div className="theme-toggle-placeholder" />;
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      {theme === "dark" ? "☀️ Light mode" : "🌙 Dark mode"}
    </button>
  );
}
