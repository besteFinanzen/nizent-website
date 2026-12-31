import { MotionConfig } from "framer-motion";
import { LangProvider } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import HeroScene from "@/components/HeroScene";
import MpgScene from "@/components/MpgScene";
import DlrgScene from "@/components/DlrgScene";
import GalleryScene from "@/components/GalleryScene";
import ProcessScene from "@/components/ProcessScene";
import AboutScene from "@/components/AboutScene";
import ServicesScene from "@/components/ServicesScene";
import ContactScene from "@/components/ContactScene";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="skip-link">
          Zum Inhalt springen
        </a>
        <Navbar />
        <main id="main">
          <HeroScene />
          <MpgScene />
          <DlrgScene />
          <GalleryScene />
          <ProcessScene />
          <AboutScene />
          <ServicesScene />
          <ContactScene />
        </main>
        <SiteFooter />
      </MotionConfig>
    </LangProvider>
  );
}
