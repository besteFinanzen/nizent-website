"use client";

/*
 * Internationalization. Two string tables (de, en); useLang() returns a t()
 * translator plus the active language and a setter. UI copy lives here so the
 * whole site can switch language without re-rendering route data. When adding
 * strings, add them to BOTH blocks under the same key.
 */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

type Lang = "de" | "en";

const LangContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}>({ lang: "de", setLang: () => {}, t: (k) => k });

const translations: Record<Lang, Record<string, string>> = {
  de: {
    // nav
    "nav.skip": "Zum Inhalt springen",
    "nav.work": "Arbeit",
    "nav.process": "Ablauf",
    "nav.about": "Über mich",
    "nav.services": "Leistungen",
    "nav.contact": "Kontakt",
    "nav.menu": "Menü öffnen",
    "nav.close": "Menü schließen",
    "nav.language": "Sprache",
    "nav.main": "Hauptnavigation",
    "sound.on": "Ton einschalten",
    "sound.off": "Ton ausschalten",

    // hero
    "hero.title": "Entwickeln, was wirklich hilft",
    "hero.lead":
      "Meine Software schließt Lücken, die der bestehende Markt offen lässt: für Schulen, Vereine, den Alltag und Dich.",
    "hero.ctaProject": "Projekt anfragen",
    "hero.ctaWork": "Arbeit ansehen",
    "hero.drag": "Ziehen zum Drehen",
    "hero.cubeLabel": "Das Nizent-Logo als drehbarer 3D-Körper",
    "hero.indexLabel": "Ausgelieferte Apps",
    "hero.indexMpg": "MPG App",
    "hero.indexMpgMeta": "Schul-App",
    "hero.indexDlrg": "DLRG App",
    "hero.indexDlrgMeta": "Vereins-App",
    "hero.indexGallery": "Just a good Gallery",
    "hero.indexGalleryMeta": "Galerie-App",

    // mpg
    "mpg.kicker": "Aus der Schule",
    "mpg.title": "MPG App",
    "mpg.lead":
      "Ich war der Meinung, dass es einen einfacheren Weg geben muss, um herauszufinden, ob eine Stunde ausfällt. Dies war der Beginn der MPG App, die ich zusammen mit einem Freund entwickelt habe.",
    "mpg.factForLabel": "Entwickelt für",
    "mpg.factFor": "Max-Planck-Gymnasium Nürtingen",
    "mpg.factUseLabel": "Nutzer",
    "mpg.factUse": "Über 1.500 Schüler und Eltern pro Monat",
    "mpg.factStatusLabel": "Status",
    "mpg.factStatus": "(Mittlerweile) Offizielle \"MPG-App\"",
    "mpg.awardLabel": "Auszeichnung",
    "mpg.award": "Landes-Schülermedienpreis 2023, erster Platz",
    "mpg.featuresLabel": "Was sie kann",
    "mpg.f1": "Vertretungsplan",
    "mpg.f2": "Stundenplan",
    "mpg.f3": "Mensaplan",
    "mpg.f4": "Notenrechner",
    "mpg.f5": "...",
    "mpg.tabsLabel": "Screenshots der MPG App",
    "mpg.tab1": "Start",
    "mpg.tab2": "Stundenplan",
    "mpg.tab3": "Vertretung",
    "mpg.tab4": "Mensaplan",
    "mpg.shot1Alt": "MPG App: Startbildschirm",
    "mpg.shot2Alt": "MPG App: Stundenplan",
    "mpg.shot3Alt": "MPG App: Vertretungsplan",
    "mpg.shot4Alt": "MPG App: Mensaplan",
    "mpg.linkSite": "mpg-app.de",
    "mpg.linkPlay": "Google Play",
    "mpg.linkIos": "App Store",

    // dlrg
    "dlrg.kicker": "Ehrenamtlich",
    "dlrg.title": "DLRG Neuffen-Beuren",
    "dlrg.lead":
      "Das Kommunizieren von kurzfristigen Änderungen beim Jugendtraining war umständlich und quasi nicht möglich. Also habe ich eine jugendfreundliche Chat-App für die Ortsgruppe gebaut.",
    "dlrg.factForLabel": "Entwickelt für",
    "dlrg.factFor": "DLRG Ortsgruppe Neuffen-Beuren",
    "dlrg.factUseLabel": "Genutzt für",
    "dlrg.factUse": "Jugendtraining und Absprachen innerhalb der Ortsgruppe",
    "dlrg.featuresLabel": "Was sie kann",
    "dlrg.f1": "Trainingsorganisation",
    "dlrg.f2": "Gruppenchat",
    "dlrg.f3": "Push-Benachrichtigungen",
    "dlrg.f4": "Terminkalender",
    "dlrg.f5": "Newsfeed",
    "dlrg.f6": "...",
    "dlrg.screensLabel": "Einblicke in die App",
    "dlrg.shot1Alt": "DLRG App: Startbildschirm",
    "dlrg.shot2Alt": "DLRG App: Login",
    "dlrg.shot3Alt": "DLRG App: Gruppenübersicht",
    "dlrg.shot4Alt": "DLRG App: Terminansicht",
    "dlrg.shot5Alt": "DLRG App: Startbildschirm",
    "dlrg.linkPlay": "Google Play",
    "dlrg.linkIos": "App Store",
    "dlrg.linkLegal": "Rechtliches",

    // gallery
    "gallery.kicker": "Privat gebaut",
    "gallery.title": "Just a good Gallery",
    "gallery.lead":
      "Nachdem ich mir ein neues Handy gekauft hatte, war ich frustriert, dass es dafür keine gute offline nutzbare Galerie-App gab. Damit war \"Just a good Gallery\" geboren.",
    "gallery.factForLabel": "Entwickelt für",
    "gallery.factFor": "Mich selbst",
    "gallery.factLocalLabel": "Auf dem Gerät",
    "gallery.factLocal": "Gesichts- und Objekterkennung",
    "gallery.factPrivateLabel": "Privat",
    "gallery.factPrivate": "Kein Konto, keine Cloud, keine Werbung",
    "gallery.featuresLabel": "Was sie kann",
    "gallery.f1": "Gesichtsgruppierung",
    "gallery.f2": "Objekterkennung und Suche",
    "gallery.f3": "Interaktive Karte",
    "gallery.f5": "Albenverwaltung",
    "gallery.f6": "Jahresrückblick",
    "gallery.f7": "...",
    "gallery.screensLabel": "Einblicke in die App",
    "gallery.shot1Alt": "Just a good Gallery: Fotos",
    "gallery.shot2Alt": "Just a good Gallery: Einzelansicht",
    "gallery.shot3Alt": "Just a good Gallery: Alben",
    "gallery.shot4Alt": "Just a good Gallery: Suche",
    "gallery.shot5Alt": "Just a good Gallery: Album",
    "gallery.linkPlay": "Google Play",
    "gallery.linkLegal": "Rechtliches",

    // process
    "process.kicker": "Zusammenarbeit",
    "process.title": "So bekommen auch Sie was Sie brauchen",
    "process.lead":
      "Vom ersten Gespräch bis zum laufenden Betrieb: genau was Sie benötigen.",
    "process.tabsLabel": "Projektphasen",
    "process.stepLabel": "Schritt",
    "process.resultLabel": "Ergebnis",
    "process.feedbackNote": "Rückmeldung: Sie testen, ich bessere nach",
    "process.diagramLabel":
      "Ablauf in fünf Schritten: Was fehlt?, Was kann helfen?!, Entwicklung mit Rückmeldung, Übergabe und Support.",
    "process.s1.title": "Was fehlt?",
    "process.s1.detail":
      "Sie erzählen, wo Ihnen eine zufriedenstellende Softwarelösung fehlt. Ich frage nach, bis ich wirklich verstehe wo das Problem liegt.",
    "process.s1.result": "Eine gemeinsame, klare Beschreibung des Problems",
    "process.s2.title": "Was kann helfen?!",
    "process.s2.detail":
      "Wir legen gemeinsam fest, was das Ergebnis können sollte, damit es Ihre Lücken schließt, und was bewusst nicht dazugehört.",
    "process.s2.result": "Ein kurzes, verständliches Konzept",
    "process.s3.title": "Entwicklung & Rückmeldung",
    "process.s3.detail":
      "Ich entwickle - Sie probieren aus, sagen mir, was fehlt, und ich passe an, bis es für Sie passt.",
    "process.s3.result": "Regelmäßige Zwischenstände zum Ausprobieren",
    "process.s4.title": "Übergabe",
    "process.s4.detail":
      "Sie erhalten die fertige Software und eine Einweisung, damit Sie sie sicher nutzen können.",
    "process.s4.result": "Eine Lösung in Ihren Händen, mit dem Know-how, sie zu nutzen",
    "process.s5.title": "Support",
    "process.s5.detail":
      "Wenn später etwas nicht rund läuft oder Sie etwas ergänzen möchten, bin ich weiterhin erreichbar.",
    "process.s5.result": "Hilfe, Updates und Weiterentwicklung",

    // about
    "about.kicker": "Über mich",
    "about.title": "Wer hinter Nizent steckt",
    "about.letter1":
      "Hallo, ich bin Niklas, Softwareentwickler aus Neuffen. Ich habe Nizent 2026 als Teenager gegründet, um meinen Projekten einen Rahmen zu geben.",
    "about.letter2":
      "Seitdem vertrauen zahlreiche Nutzer jeden Tag auf Software von Nizent: Ob herauszufinden, ob man durch eine entfallene Stunde noch etwas schlafen kann, ob diese Woche Prüfungen für neue Schwimmabzeichen anstehen oder um einfach das Bild von vor 7 Jahren mit der besten Freund*in zu finden. Für all das finden Sie Software, die genau zu Ihren Bedürfnissen passt.",
    "about.signatureName": "Niklas Kimmerle",
    "about.signatureRole": "Nizent, Neuffen",
    "about.factBaseLabel": "Standort",
    "about.factBase": "Neuffen, Baden-Württemberg",
    "about.factFoundedLabel": "Gegründet",
    "about.factFounded": "2026",
    "about.factBuildingLabel": "Grundsatz",
    "about.factBuilding": "\"Software, die genau Ihr Problem löst\"",

    // services
    "services.kicker": "Leistungen",
    "services.title": "Was ich für Sie tun kann",
    "services.lead": "Neues Erschaffen oder Bestehendes erhalten und verbessern. Denn wer aufhört besser zu werden, hört auf gut zu sein.",
    "services.col1.title": "Maßgeschneiderte Software",
    "services.col1.desc":
      "Eine App oder ein Tool, das genau Ihre Aufgabe löst, ohne Umschweife und ohne unnötigen Schnickschnack.",
    "services.col1.f1": "Konzept und Planung",
    "services.col1.f2": "Entwicklung und Umsetzung",
    "services.col1.f3": "Schnittstellen und Anbindung",
    "services.col1.f4": "Übergabe mit Einweisung",
    "services.col2.title": "Betreuung & Weiterentwicklung",
    "services.col2.desc":
      "Nachdem Ihr Produkt läuft, bleibe ich auf Bedarf erreichbar, behebe Fehler und entwickle gegebenenfalls neue Funktionen.",
    "services.col2.f1": "Erreichbarkeit für Fragen",
    "services.col2.f2": "Updates und Fehlerbehebungen",
    "services.col2.f3": "Neue Funktionen nach Bedarf",
    "services.col3.title": "Wartung & Betrieb",
    "services.col3.desc":
      "Sie wollen die Software nicht selbst betreiben? Dann übernehme ich den Betrieb für Sie.",
    "services.col3.f1": "Technischer Support",
    "services.col3.f2": "Updates und Fehlerbehebungen",
    "services.col3.f3": "Laufender Betrieb",
    "services.col4.title": "Beratung",
    "services.col4.desc":
      "Ich berate Sie bei der Planung, Entwicklung und Umsetzung Ihrer Softwareprojekte. Oder bei anderen Computer-bezogenen Fragen, die Sie beschäftigen.",
    "services.col4.f1": "Technische Beratung",
    "services.col4.f2": "Ehrliche Einschätzungen",
    "services.col4.f3": "Individuelle Lösungen",
    "services.col4.f4": "PC-Service und Support",
    "services.cta": "Erzählen Sie mir von Ihrem Projekt",

    // contact
    "contact.kicker": "Kontakt",
    "contact.title": "Schreiben Sie mir",
    "contact.lead":
      "Wie kann ich Ihnen helfen? Ein kurzer Text, der Ihre Anfrage beschreibt.",
    "contact.directLabel": "Oder direkt per E-Mail:",
    "contact.email": "kontakt@nizent.de",
    "contact.form.name": "Name",
    "contact.form.email": "E-Mail-Adresse",
    "contact.form.message": "Nachricht",
    "contact.form.nameHint": "Max Mustermann",
    "contact.form.emailHint": "max@beispiel.de",
    "contact.form.messageHint": "Erzählen Sie mir von Ihrem Projekt …",
    "contact.form.submit": "Nachricht senden",
    "contact.form.sending": "Wird gesendet...",
    "contact.form.success":
      "Vielen Dank! Ihre Nachricht wurde gesendet. Ich werde mich in Kürze bei Ihnen melden.",
    "contact.form.again": "Weitere Nachricht schreiben",
    "contact.form.error":
      "Das hat nicht geklappt. Bitte versuchen Sie es später noch einmal oder schreiben Sie mir direkt an kontakt@nizent.de.",
    "contact.privacyNote": "Ihre Angaben nutze ich nur zur Beantwortung.",
    "contact.privacyLink": "Datenschutz",

    // footer & legal
    "footer.tagline": "Entwickeln, was wirklich hilft",
    "footer.top": "Nach oben",
    "footer.legalLabel": "Rechtliches",
    "legal.imprint": "Impressum",
    "legal.privacy": "Datenschutz",
  },
  en: {
    // nav
    "nav.skip": "Skip to content",
    "nav.work": "Work",
    "nav.process": "Process",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "nav.menu": "Open menu",
    "nav.close": "Close menu",
    "nav.language": "Language",
    "nav.main": "Main navigation",
    "sound.on": "Turn sound on",
    "sound.off": "Turn sound off",

    // hero
    "hero.title": "Building what really helps",
    "hero.lead":
      "My software closes the gaps the market leaves open: for schools, clubs, everyday life and you.",
    "hero.ctaProject": "Start a project",
    "hero.ctaWork": "See the work",
    "hero.drag": "Drag to turn",
    "hero.cubeLabel": "The Nizent logo as a rotatable 3D object",
    "hero.indexLabel": "Shipped apps",
    "hero.indexMpg": "MPG App",
    "hero.indexMpgMeta": "School",
    "hero.indexDlrg": "DLRG App",
    "hero.indexDlrgMeta": "Club",
    "hero.indexGallery": "Just a good Gallery",
    "hero.indexGalleryMeta": "Photo gallery",

    // mpg
    "mpg.kicker": "From school",
    "mpg.title": "MPG App",
    "mpg.lead":
      "I believed there had to be an easier way to find out whether a lesson was cancelled. That was the start of the MPG App, which I developed together with a friend.",
    "mpg.factForLabel": "Developed for",
    "mpg.factFor": "Max-Planck-Gymnasium Nürtingen",
    "mpg.factUseLabel": "Users",
    "mpg.factUse": "Over 1,500 students and parents every month",
    "mpg.factStatusLabel": "Status",
    "mpg.factStatus": "Now the official school app",
    "mpg.awardLabel": "Award",
    "mpg.award": "State School Media Award 2023, first place",
    "mpg.featuresLabel": "What it does",
    "mpg.f1": "Substitution plan",
    "mpg.f2": "Timetable",
    "mpg.f3": "Canteen menu",
    "mpg.f4": "Grade calculator",
    "mpg.f5": "...",
    "mpg.tabsLabel": "MPG app screens",
    "mpg.tab1": "Home",
    "mpg.tab2": "Timetable",
    "mpg.tab3": "Substitutions",
    "mpg.tab4": "Canteen",
    "mpg.shot1Alt": "MPG app: home screen",
    "mpg.shot2Alt": "MPG app: timetable",
    "mpg.shot3Alt": "MPG app: substitution plan",
    "mpg.shot4Alt": "MPG app: canteen menu",
    "mpg.linkSite": "mpg-app.de",
    "mpg.linkPlay": "Google Play",
    "mpg.linkIos": "App Store",

    // dlrg
    "dlrg.kicker": "Voluntary",
    "dlrg.title": "DLRG Neuffen-Beuren",
    "dlrg.lead":
      "Telling everyone about short-notice changes to youth training was clumsy and nearly impossible. So I built a youth-friendly chat app for the local group.",
    "dlrg.factForLabel": "Developed for",
    "dlrg.factFor": "DLRG Neuffen-Beuren local group",
    "dlrg.factUseLabel": "Used for",
    "dlrg.factUse": "Youth training and coordination in the local group",
    "dlrg.featuresLabel": "What it does",
    "dlrg.f1": "Training organisation",
    "dlrg.f2": "Group chat",
    "dlrg.f3": "Push notifications",
    "dlrg.f4": "Calendar",
    "dlrg.f5": "News feed",
    "dlrg.f6": "...",
    "dlrg.screensLabel": "Screens from the app",
    "dlrg.shot1Alt": "DLRG app: home screen",
    "dlrg.shot2Alt": "DLRG app: login",
    "dlrg.shot3Alt": "DLRG app: groups overview",
    "dlrg.shot4Alt": "DLRG app: events view",
    "dlrg.shot5Alt": "DLRG app: home screen",
    "dlrg.linkPlay": "Google Play",
    "dlrg.linkIos": "App Store",
    "dlrg.linkLegal": "Legal",

    // gallery
    "gallery.kicker": "Built privately",
    "gallery.title": "Just a good Gallery",
    "gallery.lead":
      "After buying a new phone, I was frustrated that there was no good offline gallery app for it. That was how \"Just a good Gallery\" was born.",
    "gallery.factForLabel": "Developed for",
    "gallery.factFor": "Myself",
    "gallery.factLocalLabel": "On device",
    "gallery.factLocal": "Face and object recognition",
    "gallery.factPrivateLabel": "Private",
    "gallery.factPrivate": "No account, no cloud, no ads",
    "gallery.featuresLabel": "What it does",
    "gallery.f1": "Face grouping",
    "gallery.f2": "Object recognition and search",
    "gallery.f3": "Interactive map",
    "gallery.f5": "Album management",
    "gallery.f6": "Year recap",
    "gallery.f7": "...",
    "gallery.screensLabel": "Screens from the app",
    "gallery.shot1Alt": "Just a good Gallery: photos",
    "gallery.shot2Alt": "Just a good Gallery: single photo view",
    "gallery.shot3Alt": "Just a good Gallery: albums",
    "gallery.shot4Alt": "Just a good Gallery: search",
    "gallery.shot5Alt": "Just a good Gallery: album",
    "gallery.linkPlay": "Google Play",
    "gallery.linkLegal": "Legal",

    // process
    "process.kicker": "Working together",
    "process.title": "How you get what you need",
    "process.lead":
      "From the first talk to running operations: exactly what you need.",
    "process.tabsLabel": "Project phases",
    "process.stepLabel": "Step",
    "process.resultLabel": "Result",
    "process.feedbackNote": "Feedback: you test, I refine",
    "process.diagramLabel":
      "Five steps: What is missing?, What could help?!, development with feedback, handover and support.",
    "process.s1.title": "What is missing?",
    "process.s1.detail":
      "You tell me where a satisfying software solution is missing for you. I keep asking until I really understand the problem.",
    "process.s1.result": "A shared, clear description of the problem",
    "process.s2.title": "What could help?!",
    "process.s2.detail":
      "Together we decide what the result should be able to do to close your gaps, and what is deliberately left out.",
    "process.s2.result": "A short, readable concept",
    "process.s3.title": "Development & feedback",
    "process.s3.detail":
      "I develop - you try it out, tell me what is missing, and I adjust until it fits for you.",
    "process.s3.result": "Regular previews to try out",
    "process.s4.title": "Handover",
    "process.s4.detail":
      "You receive the finished software and an introduction, so you can use it confidently.",
    "process.s4.result": "A solution in your hands, with the know-how to use it",
    "process.s5.title": "Support",
    "process.s5.detail":
      "If something does not run smoothly later or you want to add something, I stay reachable.",
    "process.s5.result": "Help, updates and further development",

    // about
    "about.kicker": "About",
    "about.title": "Who is behind Nizent",
    "about.letter1":
      "Hi, I am Niklas, a software developer from Neuffen. I founded Nizent in 2026 as a teenager to give my projects a framework.",
    "about.letter2":
      "Since then, many users rely on software from Nizent every day: whether it is finding out whether you can sleep in because a lesson was cancelled, whether this week holds exams for new swimming badges, or simply finding that photo from 7 years ago with your best friend. For all of that you find software that fits exactly your needs.",
    "about.signatureName": "Niklas Kimmerle",
    "about.signatureRole": "Nizent, Neuffen",
    "about.factBaseLabel": "Based in",
    "about.factBase": "Neuffen, Baden-Württemberg",
    "about.factFoundedLabel": "Founded",
    "about.factFounded": "2026",
    "about.factBuildingLabel": "Principle",
    "about.factBuilding": "\"Software that solves exactly your problem\"",

    // services
    "services.kicker": "Services",
    "services.title": "What I can do for you",
    "services.lead":
      "Create something new, or keep and improve what already exists. Because whoever stops getting better stops being good.",
    "services.col1.title": "Custom software",
    "services.col1.desc":
      "An app or a tool that solves exactly your task, without detours and without unnecessary extras.",
    "services.col1.f1": "Concept and planning",
    "services.col1.f2": "Development and implementation",
    "services.col1.f3": "Interfaces and integrations",
    "services.col1.f4": "Handover with introduction",
    "services.col2.title": "Care & further development",
    "services.col2.desc":
      "Once your product runs, I stay reachable on demand, fix errors and add new features if needed.",
    "services.col2.f1": "Reachable for questions",
    "services.col2.f2": "Updates and bug fixes",
    "services.col2.f3": "New features as needed",
    "services.col3.title": "Maintenance & operations",
    "services.col3.desc":
      "You don't want to run the software yourself? Then I take care of the operation for you.",
    "services.col3.f1": "Technical support",
    "services.col3.f2": "Updates and bug fixes",
    "services.col3.f3": "Running operations",
    "services.col4.title": "Consulting",
    "services.col4.desc":
      "I advise you on planning, developing and implementing your software projects. Or on other computer-related questions you may have.",
    "services.col4.f1": "Technical advice",
    "services.col4.f2": "Honest assessments",
    "services.col4.f3": "Individual solutions",
    "services.col4.f4": "PC service and support",
    "services.cta": "Tell me about your project",

    // contact
    "contact.kicker": "Contact",
    "contact.title": "Write to me",
    "contact.lead":
      "How can I help you? A short text describing your request.",
    "contact.directLabel": "Or directly by email:",
    "contact.email": "kontakt@nizent.de",
    "contact.form.name": "Name",
    "contact.form.email": "Email address",
    "contact.form.message": "Message",
    "contact.form.nameHint": "Jane Doe",
    "contact.form.emailHint": "jane@example.com",
    "contact.form.messageHint": "Tell me about your project …",
    "contact.form.submit": "Send message",
    "contact.form.sending": "Sending...",
    "contact.form.success": "Message sent. I will reply by email.",
    "contact.form.again": "Send another message",
    "contact.form.error":
      "That did not work. Please try again later or write directly to kontakt@nizent.de.",
    "contact.privacyNote": "I only use your details to reply.",
    "contact.privacyLink": "Privacy policy",

    // footer & legal
    "footer.tagline": "Building what really helps",
    "footer.top": "Back to top",
    "footer.legalLabel": "Legal",
    "legal.imprint": "Imprint",
    "legal.privacy": "Privacy Policy",
  },
};

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("de");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (key: string) => translations[lang][key] ?? key,
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
