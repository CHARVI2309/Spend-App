/**
 * Theme Redux slice
 * Manages application theme with localStorage persistence
 */

import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "spend-theme";

export const THEMES = {
  pearl: {
    id: "pearl",
    label: "Pearl",
    swatch: "linear-gradient(135deg, #faf8f5 40%, #a78bfa 100%)",
    vars: {
      "--bg": "#faf8f6",
      "--bg-mesh":
        "radial-gradient(ellipse 90% 60% at 10% -10%, rgba(167,139,250,0.22), transparent 50%), radial-gradient(ellipse 70% 50% at 100% 0%, rgba(244,114,182,0.12), transparent 45%)",
      "--surface": "rgba(255,255,255,0.88)",
      "--surface-2": "#f5f2ed",
      "--text": "#1c1917",
      "--text-muted": "#78716c",
      "--border": "rgba(28,25,23,0.08)",
      "--accent": "#7c3aed",
      "--accent-secondary": "#c026d3",
      "--accent-gradient": "linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)",
      "--accent-soft": "rgba(124,58,237,0.12)",
      "--accent-glow": "rgba(124,58,237,0.35)",
      "--on-accent": "#ffffff",
      "--danger": "#e11d48",
      "--danger-soft": "#fff1f2",
      "--success": "#059669",
      "--success-soft": "#ecfdf5",
      "--warning": "#d97706",
      "--warning-soft": "#fffbeb",
      "--shadow": "0 1px 2px rgba(28,25,23,0.04), 0 8px 30px rgba(124,58,237,0.08)",
    },
  },
  midnight: {
    id: "midnight",
    label: "Midnight",
    swatch: "linear-gradient(135deg, #0c0a14 40%, #818cf8 100%)",
    vars: {
      "--bg": "#0a0912",
      "--bg-mesh":
        "radial-gradient(ellipse 80% 55% at 50% -15%, rgba(99,102,241,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 100% 80%, rgba(168,85,247,0.15), transparent 50%)",
      "--surface": "rgba(22,20,34,0.92)",
      "--surface-2": "#1e1c2a",
      "--text": "#f4f4f5",
      "--text-muted": "#a1a1aa",
      "--border": "rgba(255,255,255,0.08)",
      "--accent": "#a5b4fc",
      "--accent-secondary": "#c4b5fd",
      "--accent-gradient": "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
      "--accent-soft": "rgba(99,102,241,0.2)",
      "--accent-glow": "rgba(99,102,241,0.45)",
      "--on-accent": "#ffffff",
      "--danger": "#fb7185",
      "--danger-soft": "rgba(251,113,133,0.15)",
      "--success": "#34d399",
      "--success-soft": "rgba(52,211,153,0.15)",
      "--warning": "#fbbf24",
      "--warning-soft": "rgba(251,191,36,0.15)",
      "--shadow": "0 1px 2px rgba(0,0,0,0.4), 0 12px 40px rgba(99,102,241,0.12)",
    },
  },
  sunset: {
    id: "sunset",
    label: "Sunset",
    swatch: "linear-gradient(135deg, #1a0a12 40%, #fb923c 100%)",
    vars: {
      "--bg": "#12080c",
      "--bg-mesh":
        "radial-gradient(ellipse 75% 50% at 85% 0%, rgba(251,113,133,0.28), transparent 50%), radial-gradient(ellipse 60% 45% at 0% 100%, rgba(251,146,60,0.2), transparent 50%)",
      "--surface": "rgba(30,14,20,0.94)",
      "--surface-2": "#241018",
      "--text": "#fef2f2",
      "--text-muted": "#d4a5a5",
      "--border": "rgba(255,200,180,0.1)",
      "--accent": "#fb923c",
      "--accent-secondary": "#f472b6",
      "--accent-gradient": "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)",
      "--accent-soft": "rgba(244,63,94,0.18)",
      "--accent-glow": "rgba(251,146,60,0.4)",
      "--on-accent": "#1a0808",
      "--danger": "#fda4af",
      "--danger-soft": "rgba(244,63,94,0.2)",
      "--success": "#6ee7b7",
      "--success-soft": "rgba(110,231,183,0.15)",
      "--warning": "#fcd34d",
      "--warning-soft": "rgba(252,211,77,0.15)",
      "--shadow": "0 1px 2px rgba(0,0,0,0.45), 0 12px 40px rgba(244,63,94,0.15)",
    },
  },
  aurora: {
    id: "aurora",
    label: "Aurora",
    swatch: "linear-gradient(135deg, #ecfdf5 40%, #14b8a6 100%)",
    vars: {
      "--bg": "#ecfdf8",
      "--bg-mesh":
        "radial-gradient(ellipse 85% 55% at 95% 5%, rgba(20,184,166,0.2), transparent 50%), radial-gradient(ellipse 60% 45% at 0% 90%, rgba(6,182,212,0.14), transparent 50%)",
      "--surface": "rgba(255,255,255,0.9)",
      "--surface-2": "#e0f7f4",
      "--text": "#134e4a",
      "--text-muted": "#5b8a85",
      "--border": "rgba(19,78,74,0.1)",
      "--accent": "#0d9488",
      "--accent-secondary": "#0891b2",
      "--accent-gradient": "linear-gradient(135deg, #0d9488 0%, #06b6d4 100%)",
      "--accent-soft": "rgba(13,148,136,0.14)",
      "--accent-glow": "rgba(13,148,136,0.35)",
      "--on-accent": "#ffffff",
      "--danger": "#dc2626",
      "--danger-soft": "#fef2f2",
      "--success": "#059669",
      "--success-soft": "#ecfdf5",
      "--warning": "#d97706",
      "--warning-soft": "#fffbeb",
      "--shadow": "0 1px 2px rgba(19,78,74,0.05), 0 8px 30px rgba(13,148,136,0.1)",
    },
  },
};

const LEGACY_IDS = { light: "pearl", dark: "midnight", ocean: "sunset", sage: "aurora" };

function resolveThemeId(stored) {
  if (!stored) return "pearl";
  return LEGACY_IDS[stored] || stored;
}

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    themeId: resolveThemeId(localStorage.getItem(STORAGE_KEY)),
  },
  reducers: {
    setTheme: (state, action) => {
      const id = LEGACY_IDS[action.payload] || action.payload;
      if (THEMES[id]) {
        state.themeId = id;
        localStorage.setItem(STORAGE_KEY, id);
        // Apply CSS variables
        const root = document.documentElement;
        Object.entries(THEMES[id].vars).forEach(([key, val]) => {
          root.style.setProperty(key, val);
        });
        root.setAttribute("data-theme", id);
      }
    },
  },
});

export const { setTheme } = themeSlice.actions;

export const selectThemeId = (state) => state.theme.themeId;
export const selectTheme = (state) => THEMES[state.theme.themeId] || THEMES.pearl;
export const selectAllThemes = () => Object.values(THEMES);

export default themeSlice.reducer;
