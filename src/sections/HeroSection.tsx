import React from 'react';
import { ArrowRight, Calendar, MapPin, ShieldCheck } from 'lucide-react';
import { summitConfig } from '../config/summitConfig';
import { Button } from '../components/ui/Button';
import { PendingBadge } from '../components/ui/PendingBadge';
import { getSummitSrcSet } from '../utils/imageSrcSet';

export const HeroSection: React.FC = () => {
  const { hero, event, brand } = summitConfig;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#F7F6F2] pt-24 pb-10 text-[#17191F] sm:pt-30 sm:pb-16 lg:pt-34 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Top Event Metadata Strip — Subtle Lime accent for key event details */}
        <div className="mb-5 flex flex-wrap items-center gap-2 sm:mb-7 sm:gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C7F36B] px-3 py-1 text-xs font-bold tracking-tight text-[#17191F]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{event.dates}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#101A35]/15 bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#101A35]">
            <MapPin className="h-3.5 w-3.5 text-[#315CF5]" aria-hidden="true" />
            <span>{event.city}</span>
          </span>
          <span className="text-xs font-medium text-[#676B75]">
            {event.format} · Organised by {brand.organiser}
          </span>
          {event.venue.pendingConfirmation && <PendingBadge label="Dates & venue pending confirmation" />}
        </div>

        {/* Primary Editorial Headline */}
        <h1 className="max-w-5xl font-editorial text-[clamp(2.1rem,6.4vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#101A35]">
          {hero.headline}
        </h1>

        {/* Main Asymmetric Split */}
        <div className="mt-7 grid items-start gap-8 border-t border-[#E5E7EB] pt-7 lg:mt-10 lg:grid-cols-12 lg:gap-12 lg:pt-9">
          {/* Left: Supporting Headline, Description & Non-Pressured Exploration CTAs */}
          <div className="lg:col-span-6">
            <p className="font-editorial text-xl font-medium leading-snug text-[#17191F] sm:text-2xl">
              {hero.supportingHeadline}
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#676B75] sm:text-[1.05rem]">
              {hero.supportingMessage}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#trust-proof" variant="primary">
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#why-attend" variant="secondary">
                {hero.secondaryCta}
              </Button>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-[#676B75]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#315CF5]" aria-hidden="true" />
              <span>
                Educational career-strategy summit — honest guidance, no job or visa guarantees.
              </span>
            </p>
          </div>

          {/* Right: Genuine Summit Photography (Compact 16:9 on mobile, 16:10.5 on desktop) */}
          <div className="lg:col-span-6">
            <figure className="overflow-hidden bg-[#101A35]">
              <img
                src={hero.image.src}
                srcSet={getSummitSrcSet(hero.image.src)}
                sizes="(max-width: 1023px) 100vw, 50vw"
                alt={hero.image.alt}
                width={1400}
                height={933}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/9] w-full object-cover object-top lg:aspect-[16/10.5]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-[#101A35] px-4 py-3 text-xs text-[#E5E7EB] sm:px-5">
                <span>Live stage session with Ameen · Chennai</span>
                <span className="font-semibold text-[#C7F36B]">GCS 2027</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Compact Verified Trust Bar Below Hero */}
        <div className="mt-10 grid grid-cols-2 gap-5 border-t border-[#E5E7EB] pt-7 sm:grid-cols-4 sm:gap-8">
          {hero.trustHighlights.map((item) => (
            <div key={item.label}>
              <p className="font-editorial text-xl font-semibold text-[#101A35] sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#676B75]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
