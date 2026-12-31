/*
 * Legal: Impressum (German, legally binding) + English translation (non-binding).
 * Based on the previous version; EU ODR reference removed (the ODR platform was
 * discontinued on 20 July 2025 per Regulation (EU) 2024/3228).
 */

import Link from "next/link";

export const metadata = {
  title: "Impressum - Nizent",
};

export default function Impressum() {
  return (
    <main className="legal-page">
      <div className="wrap legal-wrap">
        <div className="legal-top">
          <Link href="/" className="tlink">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M19 12H5m6-6-6 6 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>{" "}
            Nizent
          </Link>
          <p className="kicker" style={{ marginTop: "1.5rem" }}>
            Rechtliche Angaben
          </p>
          <h1 className="h1 legal-title">Impressum</h1>
        </div>

        {/* ===== German (legally binding) ===== */}
        <div className="legal-body">
          <section>
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
              Nizent
              <br />
              Niklas Kimmerle
              <br />
              Schulweg 19
              <br />
              72639 Neuffen
            </p>
          </section>

          <section>
            <h2>Kontakt</h2>
            <p>
              E-Mail:{" "}
              <a href="mailto:kontakt@nizent.de">kontakt@nizent.de</a>
            </p>
          </section>

          <section>
            <h2>Umsatzsteuer</h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: nicht
              erforderlich (Kleinunternehmer gemäß § 19 UStG).
            </p>
          </section>

          <section>
            <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
            <p>
              Niklas Kimmerle
              <br />
              Schulweg 19
              <br />
              72639 Neuffen
            </p>
          </section>

          <section>
            <h2>Verbraucherstreitbeilegung</h2>
            <p>
              Wir sind nicht verpflichtet und nicht bereit, an
              Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>

          <section>
            <h2>Haftung für Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch
              nicht verpflichtet, übermittelte oder gespeicherte fremde
              Informationen zu überwachen oder nach Umständen zu forschen, die
              auf eine rechtswidrige Tätigkeit hinweisen.
            </p>
          </section>

          <section>
            <h2>Haftung für Links</h2>
            <p>
              Unser Angebot kann Hyperlinks zu Seiten Dritter enthalten, auf
              deren Inhalte wir keinen Einfluss haben. Deshalb können wir für
              diese fremden Inhalte auch keine Gewähr übernehmen.
            </p>
          </section>

          <section>
            <h2>Urheberrecht</h2>
            <p>
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
              diesen Seiten unterliegen dem deutschen Urheberrecht. Beiträge
              Dritter sind als solche gekennzeichnet.
            </p>
          </section>
        </div>

        {/* ===== English (non-binding) ===== */}
        <div className="legal-sep">
          <p className="kicker">English - non-binding</p>
          <h2 className="h1 legal-subtitle">Imprint</h2>
          <p className="legal-note">
            Informational translation only. The German version above is legally
            binding.
          </p>

          <div className="legal-body" style={{ marginTop: 0 }}>
            <section>
              <h3>Information pursuant to § 5 DDG</h3>
              <p>
                Nizent
                <br />
                Niklas Kimmerle
                <br />
                Schulweg 19
                <br />
                72639 Neuffen
              </p>
            </section>

            <section>
              <h3>Contact</h3>
              <p>
                Email:{" "}
                <a href="mailto:kontakt@nizent.de">kontakt@nizent.de</a>
              </p>
            </section>

            <section>
              <h3>VAT</h3>
              <p>
                VAT identification number pursuant to § 27a of the German VAT
                Act: not required (small-business owner under § 19 UStG).
              </p>
            </section>

            <section>
              <h3>Responsible for content pursuant to § 18 (2) MStV</h3>
              <p>
                Niklas Kimmerle
                <br />
                Schulweg 19
                <br />
                72639 Neuffen
              </p>
            </section>

            <section>
              <h3>Consumer dispute resolution</h3>
              <p>
                We are neither obliged nor willing to participate in dispute
                resolution proceedings before a consumer arbitration board.
              </p>
            </section>

            <section>
              <h3>Liability for content / links / copyright</h3>
              <p>
                As a service provider we are responsible for our own content on
                these pages in accordance with the general laws. We are not
                obligated to monitor transmitted or stored third-party
                information. Our offer may contain hyperlinks to third-party
                sites whose content we have no influence over and for which we
                accept no liability. Content and works created by the site
                operators are subject to German copyright law; third-party
                contributions are marked as such.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
