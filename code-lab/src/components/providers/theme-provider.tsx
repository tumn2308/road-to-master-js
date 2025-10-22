"use client";

import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";

type ColorTheme =
  | "default"
  | "soft-pop"
  | "caffeine"
  | "note"
  | "retro-arcade"
  | "dark-matter";

interface ColorThemeContextType {
  colorTheme: ColorTheme | null;
  setColorTheme: (theme: ColorTheme) => void;
}

const ColorThemeContext = createContext<ColorThemeContextType | undefined>(
  undefined
);

export function useColorTheme() {
  const context = useContext(ColorThemeContext);
  console.log("[v0] useColorTheme called, context:", context); // Debug log
  if (context === undefined) {
    throw new Error("useColorTheme must be used within a ColorThemeProvider");
  }
  return context;
}

function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorTheme, setColorThemeState] = useState<ColorTheme | null>(null);
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  console.log("[v0] ColorThemeProvider rendering, colorTheme:", colorTheme); // Debug log

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("color-theme") as ColorTheme;
    if (
      stored &&
      [
        "default",
        "soft-pop",
        "caffeine",
        "note",
        "retro-arcade",
        "dark-matter",
      ].includes(stored)
    ) {
      setColorThemeState(stored);
      // The theme class was already applied by the script in layout.tsx
      // No need to apply it again
    } else {
      setColorThemeState("default");
    }
  }, []);

  const applyThemeClass = (t: ColorTheme) => {
    console.log("[ThemeProvider] Applying theme class:", t);
    console.log(
      "[ThemeProvider] Before - HTML classes:",
      document.documentElement.className
    );

    document.documentElement.classList.remove(
      "default",
      "soft-pop",
      "caffeine",
      "note",
      "retro-arcade",
      "dark-matter"
    );
    if (t !== "default") {
      document.documentElement.classList.add(t);
    }

    console.log(
      "[ThemeProvider] After - HTML classes:",
      document.documentElement.className
    );
  };

  const setColorTheme = (theme: ColorTheme) => {
    console.log("[v0] Setting color theme to:", theme); // Debug log
    setColorThemeState(theme);
    localStorage.setItem("color-theme", theme);
    applyThemeClass(theme);
  };

  useEffect(() => {
    if (mounted && colorTheme) {
      applyThemeClass(colorTheme);
    }
  }, [colorTheme, mounted]);

  // Ensure our color theme class persists if next-themes toggles light/dark
  useEffect(() => {
    if (mounted && colorTheme) {
      applyThemeClass(colorTheme);
    }
  }, [theme, colorTheme, mounted]);

  const contextValue = { colorTheme, setColorTheme };
  console.log("[v0] ColorThemeProvider context value:", contextValue); // Debug log

  // Don't render children until we know the theme to prevent flash
  if (!mounted || colorTheme === null) {
    return (
      <ColorThemeContext.Provider value={contextValue}>
        <div className="invisible">{children}</div>
      </ColorThemeContext.Provider>
    );
  }

  return (
    <ColorThemeContext.Provider value={contextValue}>
      {children}
    </ColorThemeContext.Provider>
  );
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  console.log("[v0] ThemeProvider rendering"); // Debug log
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      themes={["light", "dark"]}
      enableSystem={false}
    >
      <ColorThemeProvider>{children}</ColorThemeProvider>
    </NextThemesProvider>
  );
}
export { useTheme };
