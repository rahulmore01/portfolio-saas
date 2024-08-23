"use client";

import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { useTheme } from "next-themes";
import { Moon, MoonStar, Sun } from "lucide-react";
import { PiMoonStarsDuotone, PiSunDimDuotone } from "react-icons/pi";

interface DarkModeSwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> {
  className?: string;
}

const DarkModeSwitch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  DarkModeSwitchProps
>(({ className, ...props }, ref) => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    setIsDarkMode(resolvedTheme === "dark");
  }, [resolvedTheme]);

  const handleThemeChange = (checked: boolean) => {
    setIsDarkMode(checked);
    setTheme(checked ? "dark" : "light");
  };

  if (!mounted) {
    return null; // Don't render the switch until the theme is resolved
  }

  return (
    <SwitchPrimitives.Root
      checked={isDarkMode}
      onCheckedChange={handleThemeChange}
      className={className} // Now className is correctly typed
      {...props}
      ref={ref}
    >
      {isDarkMode ? (
        <PiMoonStarsDuotone className="h-5 w-5 text-primary-foreground" />
      ) : (
        <PiSunDimDuotone className="h-5 w-5 text-primary-foreground" />
      )}
    </SwitchPrimitives.Root>
  );
});

DarkModeSwitch.displayName = "DarkModeSwitch";

export { DarkModeSwitch };
