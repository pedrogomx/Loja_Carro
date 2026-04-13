export const themePresets = [
  {
    id: "oceanic",
    name: "Atlantic Blue",
    vars: {
      "--theme-bg-primary": "#060b16",
      "--theme-bg-secondary": "#091a33",
      "--theme-bg-tertiary": "#0f2f5a",
      "--theme-accent": "#39c2ff",
      "--theme-accent-soft": "rgba(57, 194, 255, 0.28)",
      "--theme-glow": "rgba(57, 194, 255, 0.42)",
      "--theme-border": "rgba(185, 226, 255, 0.33)",
      "--theme-card": "rgba(8, 21, 40, 0.7)"
    }
  },
  {
    id: "amber",
    name: "Jupiter Gold",
    vars: {
      "--theme-bg-primary": "#0d0703",
      "--theme-bg-secondary": "#2d1a08",
      "--theme-bg-tertiary": "#4a2d10",
      "--theme-accent": "#ffbf6b",
      "--theme-accent-soft": "rgba(255, 191, 107, 0.28)",
      "--theme-glow": "rgba(255, 177, 70, 0.43)",
      "--theme-border": "rgba(255, 214, 148, 0.35)",
      "--theme-card": "rgba(30, 17, 7, 0.72)"
    }
  },
  {
    id: "silver",
    name: "Meteorite Silver",
    vars: {
      "--theme-bg-primary": "#05070c",
      "--theme-bg-secondary": "#1a202e",
      "--theme-bg-tertiary": "#2f3648",
      "--theme-accent": "#b5c5df",
      "--theme-accent-soft": "rgba(181, 197, 223, 0.25)",
      "--theme-glow": "rgba(181, 197, 223, 0.4)",
      "--theme-border": "rgba(214, 226, 245, 0.32)",
      "--theme-card": "rgba(18, 24, 36, 0.72)"
    }
  },
  {
    id: "emerald",
    name: "Verde Performance",
    vars: {
      "--theme-bg-primary": "#050d0a",
      "--theme-bg-secondary": "#0c231d",
      "--theme-bg-tertiary": "#154437",
      "--theme-accent": "#69f2c5",
      "--theme-accent-soft": "rgba(105, 242, 197, 0.25)",
      "--theme-glow": "rgba(105, 242, 197, 0.42)",
      "--theme-border": "rgba(179, 255, 228, 0.35)",
      "--theme-card": "rgba(12, 27, 22, 0.74)"
    }
  }
];

export const defaultTheme = themePresets[0];

export function getPresetById(themeId) {
  return themePresets.find((preset) => preset.id === themeId) || defaultTheme;
}
