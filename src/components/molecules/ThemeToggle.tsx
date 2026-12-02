"use client";

import { useTheme } from "next-themes";
import { LuMoon, LuSun } from "react-icons/lu";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      title="Toggle theme"
      className="flex size-9 items-center justify-center rounded-full border border-line text-subtle transition-colors hover:border-accent/40 hover:text-fg"
    >
      {/* both icons are rendered, css picks one. Theme is unknown on the server */}
      <LuSun className="hidden size-4 dark:block" />
      <LuMoon className="size-4 dark:hidden" />
    </button>
  );
}
