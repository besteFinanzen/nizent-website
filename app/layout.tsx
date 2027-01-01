import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Caveat } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nizent - Entwickeln, was wirklich hilft",
  description:
    "Nizent entwickelt Software, die Lücken schließt: Apps und Werkzeuge für Schulen, Vereine, den Alltag und Dich.",
  metadataBase: new URL("https://nizent.de"),
  openGraph: {
    title: "Nizent - Entwickeln, was wirklich hilft",
    description:
      "Apps und Werkzeuge, die eine Sache richtig machen. Für Schulen, Vereine, den Alltag und Dich.",
    url: "https://nizent.de",
    siteName: "Nizent",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      className={`${bricolage.variable} ${instrument.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem("nizent-theme");var d=s? s==="dark":matchMedia("(prefers-color-scheme: dark)").matches;var el=document.documentElement;if(d)el.classList.add("on-night");el.style.colorScheme=d?"dark":"light";}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
