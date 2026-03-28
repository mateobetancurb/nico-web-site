import { AboutSections } from "@/components/about/AboutSections";
import { ContactSections } from "@/components/contact/ContactSections";
import { HomeSections } from "@/components/home/HomeSections";
import { FloatingWhatsapp } from "@/components/layout/FloatingWhatsapp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { ServicesSections } from "@/components/services/ServicesSections";

export default function App() {
  return (
    <div className="min-h-svh bg-surface font-body text-on-surface">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <HomeSections />
        <AboutSections />
        <ServicesSections />
        <ContactSections />
      </main>
      <SiteFooter />
      <FloatingWhatsapp />
    </div>
  );
}
