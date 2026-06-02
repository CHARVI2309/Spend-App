/**
 * useTheme — Custom hook for theme management
 */

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTheme, selectThemeId, selectTheme, THEMES } from "../features/theme/themeSlice";

export function useTheme() {
  const dispatch = useDispatch();
  const themeId = useSelector(selectThemeId);
  const theme = useSelector(selectTheme);

  // Apply theme CSS variables on mount and theme change
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, val]) => {
      root.style.setProperty(key, val);
    });
    root.setAttribute("data-theme", themeId);
  }, [themeId, theme]);

  function changeTheme(id) {
    dispatch(setTheme(id));
  }

  return {
    themeId,
    theme,
    themes: Object.values(THEMES),
    setThemeId: changeTheme,
  };
}
