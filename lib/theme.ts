/*
 * Theme (dark mode) management.
 *
 * The dark mode reuses the site's existing "night" design language: when
 * active, the `on-night` class sits on <html> so the `.on-night` override
 * rules in globals.css apply sitewide. The visitor's explicit choice is kept
 * in localStorage ("nizent-theme"); without a stored choice the site follows
 * the OS `prefers-color-scheme` setting.
 */

export const THEME_KEY = "nizent-theme";
export const THEME_DARK_CLASS = "on-night";

/** Whether the OS currently prefers dark. Browser-only. */
export function systemPrefersDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/** Dark state currently applied to the document. */
export function isDark(): boolean {
  return document.documentElement.classList.contains(THEME_DARK_CLASS);
}

/** Apply a dark/light state to the document (class + native color-scheme). */
export function applyTheme(dark: boolean): void {
  const el = document.documentElement;
  el.classList.toggle(THEME_DARK_CLASS, dark);
  el.style.colorScheme = dark ? "dark" : "light";
}

/** Resolve the effective theme: stored choice, else system preference. */
export function resolveTheme(): boolean {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "dark") return true;
    if (stored === "light") return false;
  } catch {
    /* localStorage unavailable – fall through to system preference */
  }
  return systemPrefersDark();
}

/** Persist and apply a theme choice; returns the new dark state. */
export function setTheme(dark: boolean): boolean {
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    /* ignore storage failures (private mode etc.) */
  }
  applyTheme(dark);
  return dark;
}
