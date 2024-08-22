"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function DarkModeSwitch() {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      variant="outline"
      onClick={toggleTheme}
      className="relative flex h-8 w-16 items-center rounded-full border-2 border-transparent bg-gray-200 p-1 transition-colors duration-500 dark:bg-gray-600"
    >
      <div
        className={`absolute z-10 h-6 w-6 transform rounded-full bg-white shadow-md transition-transform duration-500 ${isDark ? "translate-x-8" : "translate-x-0"}`}
      />
      <Sun
        className={`absolute left-1.5 h-5 w-5 transform text-yellow-500 transition-opacity duration-300 ${
          isDark ? "opacity-0" : "opacity-100"
        }`}
      />
      <Moon
        className={`absolute right-1.5 h-5 w-5 transform text-blue-500 transition-opacity duration-300 ${
          isDark ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
