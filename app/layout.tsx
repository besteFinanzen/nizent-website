import type { Metadata } from "next";
import {
  Space_Grotesk,
  Fragment_Mono,
  Caveat,
  Saira,
} from "next/font/google";
import "./globals.css";

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const fragment = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const saira = Saira({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-saira",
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
      className={`${space.variable} ${fragment.variable} ${caveat.variable} ${saira.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var mq=matchMedia("(prefers-color-scheme: dark)");function apply(){var el=document.documentElement;var d=mq.matches;el.classList.toggle("on-night",d);el.style.colorScheme=d?"dark":"light";}apply();mq.addEventListener("change",apply);}catch(e){}})();`,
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
