"use client";

/*
 * Hero: single editorial stage on warm paper. Copy and a short index of
 * the three shipped apps sit in the left column; the bounded, draggable
 * logo cube shares the same stage on the right (and stacks under the copy
 * on narrow screens).
 */

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { scrollToId } from "@/lib/dom";
import { sfx } from "@/lib/audio";

const CubeCanvas = dynamic(() => import("@/components/CubeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="cube-fallback" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.svg" alt="" width={220} height={220} />
    </div>
  ),
});

const WORK = [
  {
    id: "mpg",
    name: "hero.indexMpg",
    meta: "hero.indexMpgMeta",
    icon: "/screenshots/mpg/images/app_icon.png",
  },
  {
    id: "dlrg",
    name: "hero.indexDlrg",
    meta: "hero.indexDlrgMeta",
    icon: "/screenshots/dlrg/icon.webp",
  },
  {
    id: "gallery",
    name: "hero.indexGallery",
    meta: "hero.indexGalleryMeta",
    icon: "/screenshots/gallery/icon.webp",
  },
];

export default function HeroScene() {
  const { t } = useLang();

  return (
    <section
      id="home"
      className="hero section-pad"
      data-scene="split"
      data-hero-scale="quiet"
    >
      <div className="wrap">
        <div className="hero-text">
          <div className="hero-copy">
            <motion.h1
              className="h1"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {t("hero.title")}
            </motion.h1>

            <motion.p
              className="lead hero-lead"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              {t("hero.lead")}
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  sfx.click();
                  scrollToId("contact");
                }}
                onMouseEnter={() => sfx.hover()}
              >
                {t("hero.ctaProject")}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  sfx.click();
                  scrollToId("mpg");
                }}
                onMouseEnter={() => sfx.hover()}
              >
                {t("hero.ctaWork")}
              </button>
            </motion.div>

            <motion.p
              className="drag-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              {t("hero.drag")}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                <path
                  d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.p>
          </div>

          <div className="hero-stage">
            <div className="hero-canvas-wrap">
              <div className="cube-shadow" aria-hidden="true" />
              <CubeCanvas label={t("hero.cubeLabel")} />
            </div>
          </div>

          <motion.ul
            className="work-index"
            aria-label={t("hero.indexLabel")}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.32 } },
            }}
          >
            {WORK.map((w) => (
              <motion.li
                key={w.id}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <div className="work-row">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.icon} alt="" width={40} height={40} loading="lazy" />
                  <span className="work-text">
                    <span className="work-name">{t(w.name)}</span>
                    <span className="work-meta">{t(w.meta)}</span>
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
