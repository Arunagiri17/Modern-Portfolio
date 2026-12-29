"use client";

import React from "react";
import { useTheme } from "next-themes";
import { FaMoon, FaSun } from "react-icons/fa6";

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      title="Switch theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="fixed right-5 bottom-5 lg:bottom-auto lg:top-8 z-[5001] flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface text-lg text-purple shadow-lg transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
    >
      {/* CSS picks the icon, so the server and browser render the same markup. */}
      <FaMoon className="dark:hidden" />
      <FaSun className="hidden dark:block" />
    </button>
  );
};

export default ThemeToggle;
