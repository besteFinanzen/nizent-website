"use client";

/*
 * Just a good Gallery case study: story, facts and five real screens of the app.
 */

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { sfx } from "@/lib/audio";

const GALLERY_PLAY_URL =
  "https://play.google.com/store/apps/details?id=de.nizent.gallery.app";

const SHOTS = [
  "/screenshots/gallery/01_pictures.webp",
  "/screenshots/gallery/02_viewer.webp",
  "/screenshots/gallery/03_albums.webp",
  "/screenshots/gallery/04_search.webp",
  "/screenshots/gallery/05_album.webp",
];

export default function GalleryScene() {
  const { t } = useLang();

  return (
    <section id="gallery" className="section-pad" data-scene="quiet">
      <div className="wrap">
        <div className="section-head">
          <div className="title-row">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="app-icon"
              src="/screenshots/gallery/icon.webp"
              alt=""
              width={48}
              height={48}
              loading="lazy"
            />
            <h2 className="h2">{t("gallery.title")}</h2>
          </div>
          <p className="lead">{t("gallery.lead")}</p>
        </div>

        <div className="gallery-info">
          <motion.div
            className="gallery-col"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <dl className="fact-list">
              <div>
                <dt>{t("gallery.factForLabel")}</dt>
                <dd>{t("gallery.factFor")}</dd>
              </div>
              <div>
                <dt>{t("gallery.factLocalLabel")}</dt>
                <dd>{t("gallery.factLocal")}</dd>
              </div>
              <div>
                <dt>{t("gallery.factPrivateLabel")}</dt>
                <dd>{t("gallery.factPrivate")}</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            className="gallery-col"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <p className="list-label">{t("gallery.featuresLabel")}</p>
              <ul className="plain-list" data-list>
                <li>{t("gallery.f1")}</li>
                <li>{t("gallery.f2")}</li>
                <li>{t("gallery.f3")}</li>
                <li>{t("gallery.f5")}</li>
                <li>{t("gallery.f6")}</li>
                <li>{t("gallery.f7")}</li>
              </ul>
            </div>

            <div className="links-row">
              <a
                href={GALLERY_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.click()}
              >
                {t("gallery.linkPlay")}
              </a>
              <a
                href="/gallery/index.html"
                className="btn btn-secondary"
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.click()}
              >
                {t("gallery.linkLegal")}
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="shot-row"
          aria-label={t("gallery.screensLabel")}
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
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={t(`gallery.shot${i + 1}Alt`)}
                width={540}
                height={1200}
                decoding="async"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
