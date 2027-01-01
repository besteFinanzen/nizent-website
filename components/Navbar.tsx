"use client";

/*
 * Fixed top bar: brand, section links, sound + DE/EN toggles, and a mobile
 * menu. Active section is tracked from scroll position; all navigation uses
 * native scrolling via scrollToId().
 */

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { scrollToId } from "@/lib/dom";
import { sfx } from "@/lib/audio";
import { SECTION_IDS } from "@/lib/sections";
import SoundToggle from "./SoundToggle";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { id: "mpg", key: "nav.work" },
  { id: "process", key: "nav.process" },
  { id: "about", key: "nav.about" },
  { id: "services", key: "nav.services" },
  { id: "contact", key: "nav.contact" },
];

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 24);
        const probe = 140;
        let current = "home";
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= probe) current = id;
        }
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (nearBottom) current = "contact";
        setActive(current);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const go = (id: string) => {
    sfx.click();
    scrollToId(id);
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`site-header nav${scrolled ? " is-scrolled" : ""}`}
    >
      <div className="wrap">
        <nav className="nav-inner" aria-label={t("nav.main")}>
          <a
            href="#home"
            className="brand"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            onMouseEnter={() => sfx.hover()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={30} height={30} />
            <span className="brand-text">Nizent</span>
          </a>

          <div className="nav-right">
            <div className="nav-desktop">
              {LINKS.map(({ id, key }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="nav-link"
                  aria-current={active === id ? "location" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    go(id);
                  }}
                  onMouseEnter={() => sfx.hover()}
                >
                  {t(key)}
                </a>
              ))}
            </div>

            <div className="nav-controls">
              <ThemeToggle />
              <SoundToggle />
              <div className="lang-group" role="group" aria-label={t("nav.language")}>
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === "de"}
                  onClick={() => {
                    sfx.click();
                    setLang("de");
                  }}
                >
                  DE
                </button>
                <button
                  type="button"
                  className="lang-btn"
                  aria-pressed={lang === "en"}
                  onClick={() => {
                    sfx.click();
                    setLang("en");
                  }}
                >
                  EN
                </button>
              </div>

              <button
                ref={burgerRef}
                type="button"
                className="icon-btn burger"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                aria-label={menuOpen ? t("nav.close") : t("nav.menu")}
                onClick={() => {
                  sfx.click();
                  setMenuOpen((v) => !v);
                }}
              >
                <span className="burger-lines" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </button>
            </div>
          </div>
        </nav>
      </div>

      {menuOpen && (
        <motion.div
          id="mobile-menu"
          className="menu-panel"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <div className="wrap">
            <ul className="menu-links">
              {LINKS.map(({ id, key }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="menu-link"
                    aria-current={active === id ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      go(id);
                    }}
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
