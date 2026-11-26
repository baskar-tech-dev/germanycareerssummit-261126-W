import React from 'react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { summitConfig } from '../config/summitConfig';
import { getSummitSrcSet } from '../utils/imageSrcSet';

export const TrustProofSection: React.FC = () => {
  const { trustProof } = summitConfig;

  return (
    <SectionWrapper id="trust-proof" surface="white">
      <EditorialHeading eyebrow={trustProof.eyebrow} headline={trustProof.headline} />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Verified Stats Bento */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {trustProof.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col justify-between p-6 ${
                idx === 0 ? 'bg-[#101A35] text-[#F7F6F2]' : 'bg-[#F7F6F2] text-[#17191F]'
              }`}
            >
              <p
                className={`font-editorial text-3xl font-semibold sm:text-4xl ${
                  idx === 0 ? 'text-[#C7F36B]' : 'text-[#17191F]'
                }`}
              >
                {stat.value}
              </p>
              <p
                className={`mt-4 text-sm leading-snug ${
                  idx === 0 ? 'text-[#E5E7EB]/85' : 'text-[#676B75]'
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Verified Auditorium Photo */}
        <figure className="flex flex-col overflow-hidden bg-[#17191F] lg:col-span-6">
          <img
            src={trustProof.image.src}
            srcSet={getSummitSrcSet(trustProof.image.src)}
            sizes="(max-width: 1023px) 100vw, 50vw"
            alt={trustProof.image.alt}
            loading="lazy"
            decoding="async"
            width={1400}
            height={933}
            className="aspect-[16/10] w-full flex-1 object-cover"
          />
          <figcaption className="px-5 py-3 text-xs text-[#E5E7EB]">
            {trustProof.image.caption}
          </figcaption>
        </figure>
      </div>
    </SectionWrapper>
  );
};
