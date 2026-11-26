import { Header } from "./site/Header";
import { Hero } from "./site/Hero";
import {
  AlternanceSection,
  BtsSection,
  CertificationsSection,
  ParcoursSection,
} from "./site/ProfileSections";
import { TcsSection } from "./site/TcsSection";
import { ProjetsSection } from "./site/ProjetsSection";
import { VeilleSection } from "./site/VeilleSection";
import { ContactSection } from "./site/ContactSection";
import { SmoothScroll } from "./site/SmoothScroll";

export function PortfolioApp() {
  return (
    <>
      <SmoothScroll />
      <a
        href="#contenu"
        className="sr-only z-50 rounded bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Aller au contenu
      </a>
      <Header />
      <main id="contenu">
        <Hero />
        <BtsSection />
        <ParcoursSection />
        <AlternanceSection />
        <CertificationsSection />
        <TcsSection />
        <ProjetsSection />
        <VeilleSection />
        <ContactSection />
      </main>
    </>
  );
}
