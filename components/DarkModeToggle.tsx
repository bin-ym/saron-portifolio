"use client";

import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState<boolean | null>(() => {
    if (typeof window === "undefined") return null;
    const stored = localStorage.getItem("theme");
    return stored === "dark";
  });

  useEffect(() => {
    if (dark === null) return;
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggleTheme = () => {
    if (dark === null) return;

    const newTheme = !dark;
    setDark(newTheme);

    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  // Prevent hydration mismatch
  if (dark === null) return null;

  return (
    <button
      onClick={toggleTheme}
      className="rounded-lg border px-3 py-2 text-sm transition hover:bg-muted"
    >
      {dark ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}