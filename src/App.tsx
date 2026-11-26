import { Navbar } from './sections/Navbar';
import { HeroSection } from './sections/HeroSection';
import { TrustProofSection } from './sections/TrustProofSection';
import { RealitySection } from './sections/RealitySection';
import { DifferentSection } from './sections/DifferentSection';
import { SpeakerSection } from './sections/SpeakerSection';
import { AgendaSection } from './sections/AgendaSection';
import { Recap2026Section } from './sections/Recap2026Section';
import { AudienceSection } from './sections/AudienceSection';
import { OrganiserSection } from './sections/OrganiserSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { TakeawaysSection } from './sections/TakeawaysSection';
import { RegistrationSection } from './sections/RegistrationSection';
import { FaqSection } from './sections/FaqSection';
import { FinalCtaSection } from './sections/FinalCtaSection';
import { Footer } from './sections/Footer';
import { ConsentBanner } from './components/ui/ConsentBanner';
import { trackEvent } from './utils/analytics';

export function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F2] text-[#17191F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#315CF5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TrustProofSection />
        <RealitySection />
        <DifferentSection />
        <SpeakerSection />
        <AgendaSection />
        <Recap2026Section />
        <AudienceSection />
        <OrganiserSection />
        <TestimonialsSection />
        <TakeawaysSection />
        <RegistrationSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />

      {/* Mobile-friendly sticky registration bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E7EB] bg-[#F7F6F2]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[#17191F]">GCS 2027 · Chennai</p>
            <p className="text-[11px] font-medium text-[#676B75]">24–25 April 2027</p>
          </div>
          <a
            href="#registration"
            onClick={() => trackEvent('registration_cta_click', { location: 'mobile_sticky' })}
            className="inline-flex min-h-[42px] shrink-0 items-center rounded-full bg-[#315CF5] px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
          >
            Register Interest
          </a>
        </div>
      </div>

      <ConsentBanner />
    </div>
  );
}

export default App;
