import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultTheme, getPresetById } from "./themePresets";

const ThemeContext = createContext({
  activeTheme: defaultTheme,
  setThemeById: () => {},
  setThemeVars: () => {}
});

const STORAGE_KEY = "atlantic-theme";

export function ThemeProvider({ children }) {
  const [activeTheme, setActiveTheme] = useState(defaultTheme);

  useEffect(() => {
    try {
      const storedThemeId = window.localStorage.getItem(STORAGE_KEY);
      if (storedThemeId) {
        setActiveTheme(getPresetById(storedThemeId));
      }
    } catch (error) {
      console.warn("Não foi possível ler o tema salvo.", error);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(activeTheme.vars).forEach(([name, value]) => {
      root.style.setProperty(name, value);
    });
    try {
      window.localStorage.setItem(STORAGE_KEY, activeTheme.id);
    } catch (error) {
      console.warn("Não foi possível persistir o tema.", error);
    }
  }, [activeTheme]);

  const contextValue = useMemo(
    () => ({
      activeTheme,
      setThemeById: (themeId) => setActiveTheme(getPresetById(themeId)),
      setThemeVars: (theme) => {
        if (!theme || !theme.vars || !theme.id) return;
        setActiveTheme(theme);
      }
    }),
    [activeTheme]
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}

export function useThemeController() {
  return useContext(ThemeContext);
}
