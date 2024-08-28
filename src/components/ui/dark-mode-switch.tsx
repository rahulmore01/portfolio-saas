"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { PiMoonStarsDuotone, PiSunDimDuotone } from "react-icons/pi";

interface DarkModeSwitchProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

const DarkModeSwitch = React.forwardRef<HTMLDivElement, DarkModeSwitchProps>(
  ({ className, ...props }, ref) => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = React.useState(false);

    // Ensures component is mounted before rendering (to prevent hydration mismatch)
    React.useEffect(() => {
      setMounted(true);
    }, []);

    const toggleTheme = () => {
      setTheme(theme === "dark" ? "light" : "dark");
    };

    if (!mounted) {
      return null; // Prevent rendering on the server side
    }

    const isDarkMode = theme === "dark";

    return (
      <div
        ref={ref}
        onClick={toggleTheme}
        className={`relative flex h-9 w-[70px] cursor-pointer items-center rounded-lg bg-muted p-1 ${className}`}
        {...props}
      >
        <div
          className={`absolute h-7 w-8 rounded-lg bg-background transition-transform duration-300 ${
            isDarkMode ? "translate-x-[30px]" : ""
          }`}
        />
        <div className="relative flex w-full justify-between px-2">
          <span
            className={`flex items-center ${
              isDarkMode ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            <PiSunDimDuotone className="h-4 w-4" />
          </span>
          <span
            className={`flex items-center ${
              isDarkMode ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            <PiMoonStarsDuotone className="h-4 w-4" />
          </span>
        </div>
      </div>
    );
  },
);

DarkModeSwitch.displayName = "DarkModeSwitch";

export { DarkModeSwitch };
