"use client";

/*
 * Contact section. The form POSTs to the external mailer (NEXT_PUBLIC_CONTACT_API
 * or settings.site.contactApiUrl) with idle / sending / sent / error states.
 * Labels are visible; the honeypot field "company" catches bots.
 */

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { sfx } from "@/lib/audio";
import { settings } from "@/lib/settings";

const API_URL =
  process.env.NEXT_PUBLIC_CONTACT_API || settings.site.contactApiUrl;

export default function ContactScene() {
  const { t } = useLang();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "",
  });

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    sfx.click();
    setState("sending");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("request failed");
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="section-pad" data-scene="practical">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-aside">
            <div className="section-head">
              <h2 className="h2">{t("contact.title")}</h2>
              <p className="lead">{t("contact.lead")}</p>
            </div>

            <div className="contact-direct">
              <span className="contact-direct-label">{t("contact.directLabel")}</span>
              <a
                href="mailto:kontakt@nizent.de"
                className="contact-email"
                onMouseEnter={() => sfx.hover()}
              >
                {t("contact.email")}
              </a>
            </div>
          </div>

          <div className="contact-form-wrap">
            <AnimatePresence mode="wait" initial={false}>
              {state === "sent" ? (
                <motion.div
                  key="sent"
                  className="form-success"
                  role="status"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <p>{t("contact.form.success")}</p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      sfx.click();
                      setForm({ name: "", email: "", message: "", company: "" });
                      setState("idle");
                    }}
                  >
                    {t("contact.form.again")}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  action={API_URL}
                  method="post"
                  onSubmit={submit}
                  initial={false}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {state === "error" && (
                    <p className="form-error" role="alert">
                      {t("contact.form.error")}
                    </p>
                  )}

                  <div className="form-row">
                    <div>
                      <label className="field-label" htmlFor="contact-name">
                        {t("contact.form.name")}
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder={t("contact.form.nameHint")}
                        value={form.name}
                        onChange={update("name")}
                        className="field"
                      />
                    </div>
                    <div>
                      <label className="field-label" htmlFor="contact-email">
                        {t("contact.form.email")}
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder={t("contact.form.emailHint")}
                        value={form.email}
                        onChange={update("email")}
                        className="field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="field-label" htmlFor="contact-message">
                      {t("contact.form.message")}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={6}
                      placeholder={t("contact.form.messageHint")}
                      value={form.message}
                      onChange={update("message")}
                      className="field"
                    />
                  </div>

                  {/* honeypot - hidden from people, catches bots */}
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={update("company")}
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={state === "sending"}
                      onMouseEnter={() => sfx.hover()}
                    >
                      {state === "sending"
                        ? t("contact.form.sending")
                        : t("contact.form.submit")}
                    </button>
                  </div>

                  <p className="form-note">
                    {t("contact.privacyNote")}{" "}
                    <Link href="/datenschutz" className="tlink">
                      {t("contact.privacyLink")}
                    </Link>
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
