"use client";

/*
 * DOM helpers. scrollToId() scrolls to a section by id with native scrolling,
 * respecting the user's reduced-motion preference.
 */

export function scrollToId(id: string) {
  if (id === "home") {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
  window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
}
