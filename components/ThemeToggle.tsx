"use client";

/*
 * Theme toggle (dark mode). Persists the choice in localStorage
 * ("nizent-theme") and switches the `on-night` class on <html>. Without a
 * stored choice the site follows the OS preference, including live changes.
 */

import { useEffect, useState } from "react";
import { sfx } from "@/lib/audio";
import { useLang } from "@/lib/i18n";
import { resolveTheme, setTheme, THEME_KEY } from "@/lib/theme";

export default function ThemeToggle() {
  const { t } = useLang();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setDark(resolveTheme());
    });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      // Only follow the OS while the visitor has no explicit choice.
      try {
        if (!localStorage.getItem(THEME_KEY)) setDark(mq.matches);
      } catch {
        setDark(mq.matches);
      }
    };
    mq.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const toggle = () => {
    sfx.click();
    setDark(setTheme(!dark));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      onMouseEnter={() => sfx.hover()}
      aria-label={dark ? t("nav.themeLight") : t("nav.themeDark")}
      aria-pressed={dark}
      className="icon-btn"
    >
      {dark ? (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <circle cx="12" cy="12" r="4" fill="currentColor" />
          <path
            d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path
            d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  );
}
