"use client";

/*
 * Footer: brand, legal links and a back-to-top control.
 */

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { scrollToId } from "@/lib/dom";
import { sfx } from "@/lib/audio";

export default function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={30} height={30} />
            <div>
              <span className="footer-name">Nizent</span>
              <span className="footer-tagline">{t("footer.tagline")}</span>
            </div>
          </div>

          <div className="footer-end">
            <span className="footer-copy">© {new Date().getFullYear()} Nizent</span>
            <nav className="footer-links" aria-label={t("footer.legalLabel")}>
              <Link href="/impressum" className="footer-link">
                {t("legal.imprint")}
              </Link>
              <Link href="/datenschutz" className="footer-link">
                {t("legal.privacy")}
              </Link>
            </nav>
            <button
              type="button"
              className="footer-link"
              onClick={() => {
                sfx.click();
                scrollToId("home");
              }}
              onMouseEnter={() => sfx.hover()}
            >
              {t("footer.top")}{" "}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 19V5m-6 6 6-6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
