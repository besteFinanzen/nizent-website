"use client";

/*
 * DLRG Neuffen-Beuren: the one full-bleed dark band. Story, facts and links
 * sit above a row of five real screens that settle in on scroll.
 */

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { sfx } from "@/lib/audio";

const SHOTS = [
  "/screenshots/dlrg/screenshot1.webp",
  "/screenshots/dlrg/screenshot2.webp",
  "/screenshots/dlrg/screenshot3.webp",
  "/screenshots/dlrg/screenshot4.webp",
  "/screenshots/dlrg/screenshot5.webp",
];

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

export default function DlrgScene() {
  const { t } = useLang();

  return (
    <section
      id="dlrg"
      className="section-pad night-band on-night"
      data-ground="night"
      data-scene="bleed"
    >
      <div className="wrap">
        <div className="section-head">
          <div className="title-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="app-icon"
              src="/screenshots/dlrg/icon.webp"
              alt=""
              width={48}
              height={48}
              loading="lazy"
            />
            <h2 className="h2">{t("dlrg.title")}</h2>
          </div>
          <p className="lead">{t("dlrg.lead")}</p>
        </div>

        <div className="dlrg-info">
          <div className="dlrg-col">
            <dl className="fact-list">
              <div>
                <dt>{t("dlrg.factForLabel")}</dt>
                <dd>{t("dlrg.factFor")}</dd>
              </div>
              <div>
                <dt>{t("dlrg.factUseLabel")}</dt>
                <dd>{t("dlrg.factUse")}</dd>
              </div>
            </dl>
          </div>

          <div className="dlrg-col">
            <div>
              <p className="list-label">{t("dlrg.featuresLabel")}</p>
              <ul className="plain-list" data-list>
                <li>{t("dlrg.f1")}</li>
                <li>{t("dlrg.f2")}</li>
                <li>{t("dlrg.f3")}</li>
                <li>{t("dlrg.f4")}</li>
                <li>{t("dlrg.f5")}</li>
                <li>{t("dlrg.f6")}</li>
              </ul>
            </div>

            <div className="links-row">
              <ExtLink href="https://play.google.com/store/apps/details?id=de.dlrg.nb.bytecave">
                {t("dlrg.linkPlay")}
              </ExtLink>
              <ExtLink href="https://apps.apple.com/de/app/dlrg-neuffen-beuren/id6751463655">
                {t("dlrg.linkIos")}
              </ExtLink>
              <ExtLink href="https://neuffen-beuren.dlrg.de/app-informationen/app-datenschutz">
                {t("dlrg.linkLegal")}
              </ExtLink>
            </div>
          </div>
        </div>

        <motion.div
          className="shot-row"
          aria-label={t("dlrg.screensLabel")}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {SHOTS.map((src, i) => (
            <motion.div
              key={src}
              className="phone-frame"
              variants={{
                hidden: { opacity: 0, y: 34 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={t(`dlrg.shot${i + 1}Alt`)}
                width={500}
                height={1113}
                decoding="async"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
