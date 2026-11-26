import React from 'react';
import { Check, X } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';

export const AudienceSection: React.FC = () => {
  const { audienceQualification } = summitConfig;

  return (
    <SectionWrapper id="who-should-attend" surface="warm">
      <EditorialHeading
        eyebrow={audienceQualification.eyebrow}
        headline={audienceQualification.headline}
      />

      {/* Concise Visitor Categories */}
      <div className="mt-8 grid gap-4 border-y border-[#E5E7EB] py-8 sm:grid-cols-2 lg:grid-cols-5">
        {audienceQualification.categories.map((cat) => (
          <div key={cat.title}>
            <h3 className="text-sm font-semibold text-[#17191F]">{cat.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#676B75]">{cat.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Suitable For */}
        <div className="border-t-2 border-[#315CF5] bg-[#FFFFFF] p-6 sm:p-9">
          <h3 className="font-editorial text-2xl font-semibold text-[#17191F]">
            {audienceQualification.suitableTitle}
          </h3>
          <ul className="mt-6 space-y-4">
            {audienceQualification.suitable.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#315CF5] text-[#FFFFFF]"
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-[#17191F] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Not Suitable For */}
        <div className="border-t-2 border-[#17191F]/25 bg-[#FFFFFF]/60 p-6 sm:p-9">
          <h3 className="font-editorial text-2xl font-semibold text-[#17191F]">
            {audienceQualification.notSuitableTitle}
          </h3>
          <ul className="mt-6 space-y-4">
            {audienceQualification.notSuitable.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E5E7EB] text-[#4B5563]"
                  aria-hidden="true"
                >
                  <X className="h-3 w-3" />
                </span>
                <span className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
};
