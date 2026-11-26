import React from 'react';
import { BookOpen } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';

export const SpeakerSection: React.FC = () => {
  const { speaker } = summitConfig;

  return (
    <SectionWrapper id="speakers" surface="warm">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Portrait & Authored Books */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden bg-[#17191F]">
            <img
              src={speaker.image.src}
              alt={speaker.image.alt}
              loading="lazy"
              decoding="async"
              width={1254}
              height={1254}
              className="aspect-square w-full object-cover object-top"
            />
            <div className="p-5 text-[#F7F6F2] sm:p-6">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-editorial text-2xl font-semibold">{speaker.name}</p>
                <span className="rounded-full bg-[#C7F36B] px-2.5 py-0.5 text-[11px] font-bold text-[#17191F]">
                  Keynote Speaker
                </span>
              </div>
              <p className="mt-1 text-xs text-[#E5E7EB]/80">{speaker.role}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {speaker.books.map((book) => (
                  <span
                    key={book}
                    className="inline-flex items-center gap-1.5 border border-[#F7F6F2]/15 px-3 py-1 text-xs text-[#E5E7EB]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#C7F36B]" aria-hidden="true" />
                    {book}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Headline, Bio, Verified Metrics & Journey */}
        <div className="lg:col-span-7">
          <EditorialHeading
            eyebrow={speaker.eyebrow}
            headline={speaker.headline}
            description={speaker.bioSummary}
          />

          {/* Verified 4-Metric Strip */}
          <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#E5E7EB] py-6 sm:grid-cols-4">
            {speaker.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-editorial text-3xl font-semibold text-[#17191F]">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-[#4B5563]">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Verified Journey Timeline */}
          <div className="mt-8">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#315CF5] uppercase">
              Verified Journey Milestones
            </h3>
            <ol className="mt-5 space-y-5 border-l-2 border-[#E5E7EB] pl-5">
              {speaker.timeline.map((step) => (
                <li key={step.year} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#315CF5]"
                  />
                  <span className="text-xs font-bold tracking-wider text-[#315CF5] uppercase">
                    {step.year}
                  </span>
                  <h4 className="mt-0.5 text-base font-semibold text-[#17191F]">{step.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-8 border-l-2 border-[#17191F] pl-4 text-xs leading-relaxed text-[#4B5563]">
            {speaker.distinctionNote}
          </p>

          <div className="mt-6 border border-dashed border-[#E5E7EB] bg-[#FFFFFF] p-4 text-xs text-[#676B75]">
            <strong className="font-semibold text-[#17191F]">Additional Speakers:</strong> Guest
            speaker line-up and session assignments for 2027 are pending client confirmation.
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
