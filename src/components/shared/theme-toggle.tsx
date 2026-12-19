"use client";

import { useTheme } from "@/context/theme-context";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => {
        const isDark = document.documentElement.classList.contains("dark");
        setTheme(isDark ? "light" : "dark");
      }}
      aria-label="Toggle theme"
      className="group relative h-10 w-10 rounded-full transition-all duration-300 hover:scale-110 hover:bg-green-50 hover:text-green-600 hover:shadow-md dark:hover:bg-green-950 dark:hover:text-green-400">
      <Sun className="absolute h-8 w-8 rotate-0 scale-100 transition-all duration-500 group-hover:rotate-45 dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-8 w-8 rotate-90 scale-0 transition-all duration-500 group-hover:rotate-[135deg] dark:rotate-0 dark:scale-100" />
    </Button>
  );
}
