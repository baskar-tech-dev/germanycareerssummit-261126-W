import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { Button } from '../components/ui/Button';
import { summitConfig } from '../config/summitConfig';
import { trackEvent } from '../utils/analytics';

export const FinalCtaSection: React.FC = () => {
  const { finalCta, event } = summitConfig;

  return (
    <SectionWrapper id="final-cta" surface="ink">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-[#C7F36B] px-3.5 py-1 text-xs font-bold tracking-wide text-[#17191F] uppercase">
          {event.dates} · {event.city}
        </span>

        <h2 className="mt-5 font-editorial text-[clamp(1.9rem,5vw,3.35rem)] font-semibold leading-[1.08] text-[#F7F6F2]">
          {finalCta.headline}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#E5E7EB]/85 sm:text-lg">
          {finalCta.supportingText}
        </p>

        <div className="mt-8 flex justify-center">
          <Button
            href="#registration"
            variant="primary"
            onClick={() => trackEvent('registration_cta_click', { location: 'final_cta' })}
          >
            <span>{finalCta.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
};
