"use client";

/*
 * Services: four plain columns (custom software, care & further development,
 * maintenance & operations, consulting) and one call to action that leads to
 * the contact form.
 */

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { scrollToId } from "@/lib/dom";
import { sfx } from "@/lib/audio";

const COLS = [
  { n: 1, features: 4 },
  { n: 2, features: 3 },
  { n: 3, features: 3 },
  { n: 4, features: 4 },
];

export default function ServicesScene() {
  const { t } = useLang();

  return (
    <section id="services" className="section-pad" data-scene="quiet">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">{t("services.title")}</h2>
          <p className="lead">{t("services.lead")}</p>
        </div>

        <motion.div
          className="services-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {COLS.map((col) => (
            <motion.article
              key={col.n}
              className="service-col"
              variants={{
                hidden: { opacity: 0, y: 22 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <h3>{t(`services.col${col.n}.title`)}</h3>
              <p>{t(`services.col${col.n}.desc`)}</p>
              <ul className="plain-list" data-list>
                {Array.from({ length: col.features }, (_, i) => (
                  <li key={i}>{t(`services.col${col.n}.f${i + 1}`)}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        <div className="services-cta">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              sfx.click();
              scrollToId("contact");
            }}
            onMouseEnter={() => sfx.hover()}
          >
            {t("services.cta")}
          </button>
        </div>
      </div>
    </section>
  );
}
