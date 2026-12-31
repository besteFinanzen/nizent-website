"use client";

/*
 * Sound toggle. Persists the choice in localStorage ("nizent-sound") and
 * calls sfx.set(); starts muted until the visitor opts in.
 */

import { useEffect, useState } from "react";
import { sfx } from "@/lib/audio";
import { useLang } from "@/lib/i18n";

export default function SoundToggle() {
  const { t } = useLang();
  const [on, setOn] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      sfx.init();
      setOn(sfx.enabled);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const toggle = () => {
    const v = !on;
    sfx.set(v);
    setOn(v);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      onMouseEnter={() => sfx.hover()}
      aria-label={on ? t("sound.off") : t("sound.on")}
      aria-pressed={on}
      className="icon-btn"
    >
      {on ? (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
          <path d="M15.5 8.5a5 5 0 010 7M18 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
          <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
          <path d="M16 9l6 6m0-6l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
