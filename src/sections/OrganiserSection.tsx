import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';

export const OrganiserSection: React.FC = () => {
  const { organiserSection, contact } = summitConfig;

  return (
    <SectionWrapper id="organiser" surface="white">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <EditorialHeading
            eyebrow={organiserSection.eyebrow}
            headline={organiserSection.headline}
            description={organiserSection.mission}
          />
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`mailto:${contact.email}`}
              className="font-semibold text-[#315CF5] underline underline-offset-4 hover:text-[#2448CC]"
            >
              {contact.email}
            </a>
            <span className="text-[#E5E7EB]" aria-hidden="true">
              |
            </span>
            <a
              href={contact.whatsappPrimaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#17191F] hover:text-[#315CF5]"
            >
              WhatsApp: {contact.whatsappPrimary}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {organiserSection.highlights.map((item) => (
            <div key={item.label} className="border-t-2 border-[#17191F] bg-[#F7F6F2] p-5">
              <p className="text-[11px] font-semibold tracking-wider text-[#676B75] uppercase">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-editorial text-xl font-semibold text-[#315CF5] hover:underline"
                >
                  <span>{item.value}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <p className="mt-2 font-editorial text-2xl font-semibold text-[#17191F]">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
