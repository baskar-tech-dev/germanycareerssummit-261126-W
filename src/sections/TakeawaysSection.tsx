import React from 'react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';

export const TakeawaysSection: React.FC = () => {
  const { takeaways } = summitConfig;

  return (
    <SectionWrapper id="takeaways" surface="white">
      <EditorialHeading eyebrow={takeaways.eyebrow} headline={takeaways.headline} />

      <div className="mt-10 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] lg:grid lg:grid-cols-5 lg:divide-x lg:divide-y-0">
        {takeaways.items.map((item) => (
          <div key={item.number} className="py-6 lg:px-6 lg:py-8 lg:first:pl-0 lg:last:pr-0">
            <span className="inline-block rounded-full bg-[#C7F36B] px-2.5 py-0.5 font-editorial text-sm font-bold text-[#17191F]">
              {item.number}
            </span>
            <h3 className="mt-4 text-base font-semibold leading-snug text-[#17191F]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{item.detail}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};
