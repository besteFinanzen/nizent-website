"use client";

/*
 * How a project runs: five steps as a tablist paired with a text panel,
 * plus a five-node flow diagram with the feedback loop drawn back from
 * step three. Nothing advances on its own; the visitor opens each step.
 */

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { sfx } from "@/lib/audio";

const STEPS = [1, 2, 3, 4, 5];

function FeedbackIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 12a8 8 0 0114-5.3M20 12a8 8 0 01-14 5.3M18 3v4h-4M6 21v-4h4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M6 14h14m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ProcessScene() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const select = (i: number) => {
    sfx.click();
    setActive(i);
  };

  const onKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    i: number,
    refs: Array<HTMLButtonElement | null>
  ) => {
    let next = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % STEPS.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + STEPS.length) % STEPS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = STEPS.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    refs[next]?.focus();
  };

  return (
    <section id="process" className="section-pad" data-scene="practical">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2">{t("process.title")}</h2>
          <p className="lead">{t("process.lead")}</p>
        </div>

        <div className="process-grid">
          <div
            className="step-panel"
            id="process-panel"
            role="tabpanel"
            aria-labelledby={`process-tab-${active}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <p className="step-index">
                  {t("process.stepLabel")} {active + 1} / {STEPS.length}
                </p>
                <h3>{t(`process.s${active + 1}.title`)}</h3>
                <p className="step-detail">{t(`process.s${active + 1}.detail`)}</p>
                <dl className="step-result">
                  <dt>{t("process.resultLabel")}</dt>
                  <dd>{t(`process.s${active + 1}.result`)}</dd>
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="step-list" role="tablist" aria-label={t("process.tabsLabel")} aria-orientation="vertical">
            {STEPS.map((n, i) => (
              <div className="step-item" key={n}>
                <button
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={active === i}
                  aria-controls="process-panel"
                  tabIndex={active === i ? 0 : -1}
                  className="step-btn"
                  onClick={() => select(i)}
                  onMouseEnter={() => sfx.hover()}
                  onKeyDown={(e) => onKeyDown(e, i, tabRefs.current)}
                >
                  <span className="step-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{t(`process.s${n}.title`)}</span>
                </button>

                {i === 2 && (
                  <p className="loop-note">
                    <span>{t("process.feedbackNote")}</span>
                    <FeedbackIcon />
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="process-diagram" data-diagram="" role="group" aria-label={t("process.diagramLabel")}>
          <div className="diagram-flow">
            {STEPS.map((n, i) => (
              <div className="diagram-cell" key={n}>
                <button
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  type="button"
                  aria-pressed={active === i}
                  tabIndex={active === i ? 0 : -1}
                  className={"diagram-node" + (active === i ? " is-active" : "")}
                  onClick={() => select(i)}
                  onMouseEnter={() => sfx.hover()}
                  onKeyDown={(e) => onKeyDown(e, i, nodeRefs.current)}
                >
                  <span className="diagram-node-num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span className="diagram-node-title">{t(`process.s${n}.title`)}</span>
                </button>
                {i === 2 && (
                  <div className="diagram-loop" data-on={active === 2}>
                    <svg viewBox="0 0 240 64" fill="none" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        d="M226 10 C226 54, 14 54, 14 10"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M4 21 L14 9 L24 21"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{t("process.feedbackNote")}</span>
                  </div>
                )}
                {i < STEPS.length - 1 && <ArrowIcon className="diagram-next" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
