"use client";

/*
 * About: a short letter in first person, signed by hand, with the plain facts
 * beside it.
 */

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

export default function AboutScene() {
  const { t } = useLang();

  return (
    <section id="about" className="section-pad" data-scene="quiet" data-signature data-own>
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">{t("about.title")}</h2>
        </div>

        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="letter">
              <p>{t("about.letter1")}</p>
              <p>{t("about.letter2")}</p>
            </div>
            <div className="signature">
              <span className="signature-name">{t("about.signatureName")}</span>
              <span className="signature-role">{t("about.signatureRole")}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <dl className="fact-list">
              <div>
                <dt>{t("about.factBaseLabel")}</dt>
                <dd>{t("about.factBase")}</dd>
              </div>
              <div>
                <dt>{t("about.factFoundedLabel")}</dt>
                <dd>{t("about.factFounded")}</dd>
              </div>
              <div>
                <dt>{t("about.factBuildingLabel")}</dt>
                <dd>{t("about.factBuilding")}</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
