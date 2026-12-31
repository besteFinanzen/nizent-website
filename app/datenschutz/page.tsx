/*
 * Legal: Datenschutzerklärung (German, legally binding) + English translation
 * (non-binding). Content preserved; German copy uses formal address; §5 lists
 * the current self-hosted fonts.
 */

import Link from "next/link";

export const metadata = {
  title: "Datenschutzerklärung - Nizent",
};

export default function Datenschutz() {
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
            Datenschutz
          </p>
          <h1 className="h1 legal-title">Datenschutzerklärung</h1>
        </div>

        {/* ===== German (legally binding) ===== */}
        <div className="legal-body">
          <section>
            <h2>1. Verantwortlicher</h2>
            <p>
              Nizent
              <br />
              Niklas Kimmerle
              <br />
              Schulweg 19
              <br />
              72639 Neuffen
              <br />
              E-Mail:{" "}
              <a href="mailto:kontakt@nizent.de">kontakt@nizent.de</a>
            </p>
            <p>
              Ein Datenschutzbeauftragter ist nicht bestellt; eine Pflicht zur
              Bestellung besteht nicht (Art. 37 DSGVO).
            </p>
          </section>

          <section>
            <h2>2. Hosting und Server-Log-Dateien</h2>
            <p>
              Diese Website wird über netcup GmbH, Daimlerstraße 25, 76185
              Karlsruhe (https://www.netcup.de) gehostet. Der Hoster erhebt und
              speichert automatisch Informationen in sogenannten
              Server-Log-Dateien, die Ihr Browser bei jedem Zugriff
              übermittelt. Dies umfasst in der Regel: IP-Adresse, Datum und
              Uhrzeit der Anfrage, abgerufene Seite/Datei, Referrer-URL,
              Browsertyp und Betriebssystem. Die Daten werden nicht mit anderen
              Datenquellen zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1
              lit. f DSGVO (berechtigtes Interesse an einem störungsfreien und
              sicheren Betrieb).
            </p>
          </section>

          <section>
            <h2>3. Kontaktformular und E-Mail-Kontakt</h2>
            <p>
              Wenn Sie uns über das Kontaktformular oder per E-Mail erreichen,
              verarbeiten wir die von Ihnen angegebenen Daten (Name,
              E-Mail-Adresse, Nachricht) zur Bearbeitung Ihrer Anfrage.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung eines
              Vertragsverhältnisses) sowie lit. f DSGVO (berechtigtes Interesse
              an der Beantwortung). Die Übermittlung erfolgt über unseren
              Mail-Dienst (netcup GmbH) an{" "}
              <a href="mailto:kontakt@nizent.de">kontakt@nizent.de</a>. Eine
              Weitergabe an Dritte erfolgt nicht ohne Ihre Einwilligung.
            </p>
          </section>

          <section>
            <h2>4. Speicherung auf dem Endgerät (Ton-Einstellung)</h2>
            <p>
              Wenn Sie die Ton-Steuerung nutzen, speichern wir Ihre Präferenz
              lokal in Ihrem Browser (localStorage, Schlüssel
              &quot;nizent-sound&quot;). Dies ist technisch notwendig, um Ihre
              Auswahl über Sitzungen hinweg beizubehalten (§ 25 Abs. 2 Nr. 2
              TTDSG). Es werden dabei keine personenbezogenen Daten an uns
              übertragen.
            </p>
          </section>

          <section>
            <h2>5. Keine Cookies, keine Analyse, lokale Schriftarten</h2>
            <p>
              Diese Website setzt keine Cookies (außer der unter Punkt 4
              genannten lokalen Speicherung der Toneinstellung) und verwendet
              keine Analyse- oder Tracking-Tools (etwa Google Analytics). Die
              verwendeten Schriftarten (Bricolage Grotesque, Instrument Sans,
              Caveat) werden lokal ausgeliefert; es erfolgt keine Verbindung zu
              Servern von Google.
            </p>
          </section>

          <section>
            <h2>6. Auftragsverarbeiter</h2>
            <p>
              Wir setzen folgenden Auftragsverarbeiter ein: netcup GmbH,
              Daimlerstraße 25, 76185 Karlsruhe (Hosting und E-Mail-Versand).
              Die Auftragsverarbeitung erfolgt auf Grundlage von Art. 28 DSGVO.
            </p>
          </section>

          <section>
            <h2>7. Speicherdauer</h2>
            <p>
              Server-Log-Dateien werden in der Regel nach wenigen Tagen
              automatisch gelöscht. Anfragen über Kontaktformular und E-Mail
              speichern wir so lange, wie es zur Bearbeitung erforderlich ist,
              längstens jedoch bis zum Ablauf gesetzlicher
              Aufbewahrungsfristen, und löschen sie danach.
            </p>
          </section>

          <section>
            <h2>8. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
              (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung
              (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen
              die Verarbeitung (Art. 21 DSGVO). Sie haben zudem das Recht, sich
              bei einer Aufsichtsbehörde zu beschweren (Art. 77 DSGVO).
              Zuständige Aufsichtsbehörde ist der Landesbeauftragte für den
              Datenschutz und die Informationsfreiheit Baden-Württemberg,
              Lautenschlagerstraße 20, 70173 Stuttgart,{" "}
              www.baden-wuerttemberg.datenschutz.de.
            </p>
          </section>

          <section>
            <h2>9. SSL-/TLS-Verschlüsselung</h2>
            <p>
              Diese Website nutzt aus Sicherheitsgründen eine
              SSL-/TLS-Verschlüsselung. Sie erkennen dies an dem
              &quot;https://&quot; in der Adresszeile Ihres Browsers.
            </p>
          </section>

          <section>
            <h2>10. Übermittlung in Drittländer</h2>
            <p>
              Eine Übermittlung personenbezogener Daten in Drittländer
              (außerhalb der Europäischen Union bzw. des Europäischen
              Wirtschaftsraums) findet nicht statt.
            </p>
          </section>

          <section>
            <h2>11. Automatisierte Entscheidungsfindung</h2>
            <p>
              Eine automatisierte Entscheidungsfindung einschließlich Profiling
              im Sinne des Art. 22 DSGVO findet nicht statt.
            </p>
          </section>

          <section>
            <h2>12. Änderung dieser Datenschutzerklärung</h2>
            <p>
              Wir behalten uns vor, diese Datenschutzerklärung an geänderte
              rechtliche Vorgaben oder bei neuen Funktionen anzupassen.
            </p>
          </section>
        </div>

        {/* ===== English (non-binding) ===== */}
        <div className="legal-sep">
          <p className="kicker">English - non-binding</p>
          <h2 className="h1 legal-subtitle">Privacy Policy</h2>
          <p className="legal-note">
            Informational translation only. The German version above is legally
            binding.
          </p>

          <div className="legal-body" style={{ marginTop: 0 }}>
            <section>
              <h3>1. Controller</h3>
              <p>
                Nizent
                <br />
                Niklas Kimmerle
                <br />
                Schulweg 19
                <br />
                72639 Neuffen
                <br />
                Email:{" "}
                <a href="mailto:kontakt@nizent.de">kontakt@nizent.de</a>
              </p>
              <p>
                No data protection officer has been appointed; there is no
                legal obligation to do so (Art. 37 GDPR).
              </p>
            </section>

            <section>
              <h3>2. Hosting and server log files</h3>
              <p>
                This website is hosted by netcup GmbH, Daimlerstraße 25, 76185
                Karlsruhe (https://www.netcup.de). The host automatically
                collects information in so-called server log files that your
                browser transmits on each request, typically: IP address, date
                and time of the request, requested page/file, referrer URL,
                browser type and operating system. This data is not merged with
                other data sources. The legal basis is Art. 6(1)(f) GDPR
                (legitimate interest in secure and uninterrupted operation).
              </p>
            </section>

            <section>
              <h3>3. Contact form and email</h3>
              <p>
                If you contact us via the contact form or by email, we process
                the data you provide (name, email address, message) to handle
                your request. The legal basis is Art. 6(1)(b) GDPR (steps
                preceding a contract) and Art. 6(1)(f) GDPR (legitimate
                interest in replying). Transmission is handled by our mail
                service (netcup GmbH) to{" "}
                <a href="mailto:kontakt@nizent.de">kontakt@nizent.de</a>. We do
                not disclose your data to third parties without your consent.
              </p>
            </section>

            <section>
              <h3>4. Storage on your device (sound setting)</h3>
              <p>
                When you use the sound toggle, we store your preference locally
                in your browser (localStorage, key &quot;nizent-sound&quot;).
                This is technically necessary to keep your choice across
                sessions (Section 25(2) no. 2 TTDSG). No personal data is
                transmitted to us in the process.
              </p>
            </section>

            <section>
              <h3>5. No cookies, no analytics, local fonts</h3>
              <p>
                This website does not use cookies (apart from the local sound
                preference storage mentioned in section 4) and does not use any
                analytics or tracking tools (e.g. Google Analytics). The fonts
                used (Bricolage Grotesque, Instrument Sans, Caveat) are served
                locally; no connection to Google servers is made.
              </p>
            </section>

            <section>
              <h3>6. Data processors</h3>
              <p>
                We engage the following data processor: netcup GmbH,
                Daimlerstraße 25, 76185 Karlsruhe (hosting and email delivery).
                Processing is based on Art. 28 GDPR.
              </p>
            </section>

            <section>
              <h3>7. Retention period</h3>
              <p>
                Server log files are usually deleted automatically after a few
                days. Requests submitted via the contact form or email are
                stored only as long as necessary to handle them, and at most
                until applicable statutory retention periods expire, after
                which they are deleted.
              </p>
            </section>

            <section>
              <h3>8. Your rights</h3>
              <p>
                You have the right to access (Art. 15), rectification (Art. 16),
                erasure (Art. 17), restriction of processing (Art. 18), data
                portability (Art. 20) and to object to processing (Art. 21
                GDPR). You also have the right to lodge a complaint with a
                supervisory authority (Art. 77 GDPR). The competent supervisory
                authority is the State Commissioner for Data Protection and
                Freedom of Information of Baden-Württemberg, Lautenschlagerstraße
                20, 70173 Stuttgart, Germany,{" "}
                www.baden-wuerttemberg.datenschutz.de.
              </p>
            </section>

            <section>
              <h3>9. SSL/TLS encryption</h3>
              <p>
                For security reasons this website uses SSL/TLS encryption, which
                you can recognise by the &quot;https://&quot; in your browser
                address bar.
              </p>
            </section>

            <section>
              <h3>10. Transfer to third countries</h3>
              <p>
                No transfer of personal data to third countries (outside the
                European Union or the European Economic Area) takes place.
              </p>
            </section>

            <section>
              <h3>11. Automated decision-making</h3>
              <p>
                Automated decision-making, including profiling within the
                meaning of Art. 22 GDPR, does not take place.
              </p>
            </section>

            <section>
              <h3>12. Changes to this privacy policy</h3>
              <p>
                We reserve the right to adapt this privacy policy to changed
                legal requirements or new features.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
