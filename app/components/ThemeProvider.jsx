"use client";
import { useEffect, useState } from "react";

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // Load theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div>
      {/* Toggle Button (top-right corner) */}
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-md 
                   bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 
                   transition-all duration-300 shadow-md"
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>

      {children}
    </div>
  );
}
