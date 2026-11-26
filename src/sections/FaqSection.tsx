import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { PendingBadge } from '../components/ui/PendingBadge';
import { summitConfig } from '../config/summitConfig';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(summitConfig.faqs[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <SectionWrapper id="faq" surface="white">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <EditorialHeading
              eyebrow="FAQs"
              headline="Questions before you decide"
              description="Direct answers on format, eligibility, language, and expectations."
            />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {summitConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const btnId = `faq-btn-${faq.id}`;

              return (
                <div key={faq.id} className="py-1">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(faq.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-sans text-base font-semibold text-[#17191F] transition-colors hover:text-[#315CF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5] cursor-pointer sm:text-lg"
                    >
                      <span className="flex flex-wrap items-center gap-2.5">
                        <span>{faq.question}</span>
                        {faq.pendingConfirmation && (
                          <PendingBadge label="Pending confirmation" />
                        )}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#315CF5] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className="pb-5 pr-6 text-sm leading-relaxed text-[#4B5563] sm:text-base"
                  >
                    {faq.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
