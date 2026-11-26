import React from 'react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = summitConfig;

  return (
    <SectionWrapper id="testimonials" surface="ink">
      <EditorialHeading
        eyebrow={testimonials.eyebrow}
        headline={testimonials.headline}
        dark
      />

      {/* Typography-Led Editorial Proof (no repetitive card grid) */}
      <div className="mt-10 divide-y divide-[#F7F6F2]/15 border-y border-[#F7F6F2]/15">
        {testimonials.items.map((item) => (
          <figure
            key={item.id}
            className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8 sm:py-10"
          >
            <figcaption className="sm:col-span-4">
              <p className="text-base font-semibold text-[#F7F6F2]">{item.name}</p>
              <p className="mt-1 inline-block rounded-full bg-[#C7F36B]/15 px-2.5 py-0.5 text-xs font-medium text-[#C7F36B]">
                {item.role}
              </p>
            </figcaption>
            <blockquote className="sm:col-span-8 font-editorial text-xl leading-relaxed text-[#F7F6F2] sm:text-2xl">
              “{item.quote}”
            </blockquote>
          </figure>
        ))}
      </div>

      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-[#E5E7EB]/65">
        {testimonials.disclaimer}
      </p>
    </SectionWrapper>
  );
};
