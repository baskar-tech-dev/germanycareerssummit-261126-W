import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';
import { getSummitSrcSet } from '../utils/imageSrcSet';

const roadmapPillars = [
  { step: '01', label: 'Market Clarity', detail: 'Understand how German hiring teams filter & evaluate engineers.' },
  { step: '02', label: 'Positioning', detail: 'Rebuild your CV and LinkedIn around skill-first German expectations.' },
  { step: '03', label: 'Action Plan', detail: 'Leave with a sequenced roadmap instead of scattered advice.' },
];

export const DifferentSection: React.FC = () => {
  const { differentSection } = summitConfig;

  return (
    <SectionWrapper id="why-attend" surface="warm">
      <EditorialHeading
        eyebrow={differentSection.eyebrow}
        headline={differentSection.headline}
        description={differentSection.description}
      />

      {/* 3-Step Visual Process Strip */}
      <div className="mt-10 grid gap-4 border-y border-[#E5E7EB] py-8 md:grid-cols-3 md:gap-8">
        {roadmapPillars.map((pillar, idx) => (
          <div key={pillar.step} className="flex items-start gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#17191F] font-editorial text-sm font-semibold text-[#C7F36B]">
              {pillar.step}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold text-[#17191F]">{pillar.label}</h3>
                {idx < roadmapPillars.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-[#315CF5] md:inline-block" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{pillar.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Asymmetric Photo + Confirmed Benefits Index */}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <figure className="overflow-hidden bg-[#17191F]">
            <img
              src={differentSection.image.src}
              srcSet={getSummitSrcSet(differentSection.image.src)}
              sizes="(max-width: 1023px) 100vw, 42vw"
              alt={differentSection.image.alt}
              loading="lazy"
              decoding="async"
              width={1400}
              height={933}
              className="aspect-[16/10] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs text-[#E5E7EB]">
              Live stage instruction at Germany Career Summit, Chennai.
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-[#315CF5] uppercase">
            Confirmed Practical Value
          </h3>
          <ul className="mt-4 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB]">
            {differentSection.benefits.map((benefit, idx) => (
              <li key={benefit.title} className="flex items-baseline gap-4 py-4">
                <span className="font-editorial text-base font-semibold text-[#315CF5]">
                  0{idx + 1}
                </span>
                <div>
                  <h4 className="text-base font-semibold text-[#17191F]">{benefit.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{benefit.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
};
