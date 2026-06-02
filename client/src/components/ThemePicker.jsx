/**
 * ThemePicker — Theme switcher using Redux state via useTheme hook
 */

import { useTheme } from "../hooks/useTheme";

export default function ThemePicker() {
  const { themeId, setThemeId, themes } = useTheme();

  return (
    <div className="theme-picker" role="group" aria-label="Choose theme">
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`theme-swatch ${themeId === t.id ? "active" : ""}`}
          onClick={() => setThemeId(t.id)}
          aria-pressed={themeId === t.id}
          title={t.label}
        >
          <span
            className="swatch-color"
            style={{ background: t.swatch }}
            aria-hidden="true"
          />
          <span className="swatch-label">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
