import React from 'react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';

export const RealitySection: React.FC = () => {
  const { realitySection } = summitConfig;

  return (
    <SectionWrapper id="the-summit" surface="ink">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        {/* Left: Large Editorial Typography & Transition Pull-Quote */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <EditorialHeading
              eyebrow={realitySection.eyebrow}
              headline={realitySection.headline}
              description={realitySection.intro}
              dark
            />

            <blockquote className="mt-8 border-l-2 border-[#C7F36B] pl-5">
              <p className="font-editorial text-xl font-medium italic leading-snug text-[#F7F6F2] sm:text-2xl">
                “{realitySection.transitionStatement}”
              </p>
            </blockquote>
          </div>
        </div>

        {/* Right: Typographic Storytelling List (no icon boxes, no card grids) */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#F7F6F2]/15 border-y border-[#F7F6F2]/15">
            {realitySection.challenges.map((item) => (
              <article key={item.number} className="py-6 sm:py-8">
                <div className="flex items-baseline gap-4 sm:gap-7">
                  <span className="font-editorial text-3xl font-semibold text-[#315CF5] sm:text-4xl">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-sans text-lg font-semibold leading-snug text-[#F7F6F2] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E5E7EB]/75 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
