"use client";

/*
 * MPG App case study: the story and plain facts on the left, a real phone
 * screen with four tabs on the right (Start, Stundenplan, Vertretung, Mensa).
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { sfx } from "@/lib/audio";

const SCREENS = [
  { src: "/screenshots/mpg/dark/homescreen.webp", key: "mpg.tab1", alt: "mpg.shot1Alt" },
  { src: "/screenshots/mpg/dark/timetable.webp", key: "mpg.tab2", alt: "mpg.shot2Alt" },
  { src: "/screenshots/mpg/dark/subtitutes.webp", key: "mpg.tab3", alt: "mpg.shot3Alt" },
  { src: "/screenshots/mpg/dark/mensa.webp", key: "mpg.tab4", alt: "mpg.shot4Alt" },
];

const MPG_AWARD_URL =
  "https://www.medienfokus-bw.de/angebote/schuelermedienpreis/smp-2023-die-preistraegerinnen-und-preistraeger/";

function ExtLink({
  href,
  children,
  primary,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${primary ? "btn-primary" : "btn-secondary"}`}
      onMouseEnter={() => sfx.hover()}
      onClick={() => sfx.click()}
    >
      {children}
    </a>
  );
}

export default function MpgScene() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const shot = SCREENS[active];

  return (
    <section id="mpg" className="section-pad" data-scene="screen">
      <div className="wrap">
        <div className="section-head">
          <div className="title-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="app-icon"
              src="/screenshots/mpg/images/app_icon.png"
              alt=""
              width={48}
              height={48}
              loading="lazy"
            />
            <h2 className="h2">{t("mpg.title")}</h2>
          </div>
          <p className="lead">{t("mpg.lead")}</p>
        </div>

        <div className="mpg-grid">
          <motion.div
            className="mpg-copy"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <dl className="fact-list">
              <div>
                <dt>{t("mpg.factForLabel")}</dt>
                <dd>{t("mpg.factFor")}</dd>
              </div>
              <div>
                <dt>{t("mpg.factUseLabel")}</dt>
                <dd>{t("mpg.factUse")}</dd>
              </div>
              <div>
                <dt>{t("mpg.factStatusLabel")}</dt>
                <dd>{t("mpg.factStatus")}</dd>
              </div>
              <div>
                <dt>{t("mpg.awardLabel")}</dt>
                <dd>
                  <a
                    className="tlink"
                    href={MPG_AWARD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => sfx.hover()}
                    onClick={() => sfx.click()}
                  >
                    {t("mpg.award")}
                  </a>
                </dd>
              </div>
            </dl>

            <div>
              <p className="list-label">{t("mpg.featuresLabel")}</p>
              <ul className="plain-list" data-list>
                <li>{t("mpg.f1")}</li>
                <li>{t("mpg.f2")}</li>
                <li>{t("mpg.f3")}</li>
                <li>{t("mpg.f4")}</li>
                <li>{t("mpg.f5")}</li>
              </ul>
            </div>

            <div className="links-row">
              <ExtLink href="https://mpg-app.de" primary>
                {t("mpg.linkSite")}
              </ExtLink>
              <ExtLink href="https://play.google.com/store/apps/details?id=de.bytecave.mpg&hl=de">
                {t("mpg.linkPlay")}
              </ExtLink>
              <ExtLink href="https://apps.apple.com/de/app/mpg-app/id1672365754">
                {t("mpg.linkIos")}
              </ExtLink>
            </div>
          </motion.div>

          <motion.div
            className="mpg-stage"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="tabs-row" role="tablist" aria-label={t("mpg.tabsLabel")}>
              {SCREENS.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  id={`mpg-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="mpg-panel"
                  tabIndex={active === i ? 0 : -1}
                  className="tab"
                  onClick={() => {
                    sfx.click();
                    setActive(i);
                  }}
                  onMouseEnter={() => sfx.hover()}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                    e.preventDefault();
                    const next =
                      e.key === "ArrowRight"
                        ? (i + 1) % SCREENS.length
                        : (i - 1 + SCREENS.length) % SCREENS.length;
                    setActive(next);
                    document.getElementById(`mpg-tab-${next}`)?.focus();
                  }}
                >
                  {t(s.key)}
                </button>
              ))}
            </div>

            <div
              className="mpg-panel"
              id="mpg-panel"
              role="tabpanel"
              aria-labelledby={`mpg-tab-${active}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={shot.src}
                  className="phone-frame"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={shot.src} alt={t(shot.alt)} width={500} height={1082} loading="lazy" decoding="async" />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
