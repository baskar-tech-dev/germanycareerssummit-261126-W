import React, { useEffect, useState } from 'react';
import { Expand, Film, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { PendingBadge } from '../components/ui/PendingBadge';
import { summitConfig } from '../config/summitConfig';
import { getSummitSrcSet } from '../utils/imageSrcSet';

export const Recap2026Section: React.FC = () => {
  const { recap2026 } = summitConfig;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const featuredPhoto = recap2026.photos[selectedIdx];

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <SectionWrapper id="previous-edition" surface="white">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <EditorialHeading
          eyebrow={recap2026.eyebrow}
          headline={recap2026.headline}
          description={recap2026.summary}
        />
        <span className="inline-flex w-fit items-center rounded-full bg-[#C7F36B] px-3.5 py-1 text-xs font-bold text-[#17191F]">
          2026 Edition Proof · Separate from 2027
        </span>
      </div>

      {/* Verified 2026 Facts Strip */}
      <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#E5E7EB] py-6 sm:grid-cols-4">
        {recap2026.facts.map((fact) => (
          <div key={fact.label}>
            <p className="text-[11px] font-semibold tracking-wider text-[#315CF5] uppercase">
              {fact.label}
            </p>
            <p className="mt-1 font-editorial text-xl font-semibold text-[#17191F] sm:text-2xl">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      {/* Bento Documentary Gallery + Highlight Video Slot */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Highlight Video Area */}
        <div className="lg:col-span-5">
          {recap2026.highlightVideo.available && recap2026.highlightVideo.url ? (
            <div className="aspect-video w-full overflow-hidden bg-[#17191F]">
              <iframe
                src={recap2026.highlightVideo.url}
                title="Germany Career Summit 2026 Highlight Video"
                className="h-full w-full"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex h-full min-h-[240px] flex-col justify-between bg-[#F7F6F2] p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-[#17191F] text-[#C7F36B]">
                    <Film className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <PendingBadge label="Asset Requested" />
                </div>
                <h3 className="mt-5 font-editorial text-2xl font-semibold text-[#17191F]">
                  2026 Event Highlight Video
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {recap2026.highlightVideo.pendingMessage}
                </p>
              </div>
              <p className="mt-6 border-t border-[#E5E7EB] pt-4 text-xs text-[#4B5563]">
                Documentary photography from 20 June 2026 at MMA Hall, Chennai is shown alongside.
              </p>
            </div>
          )}
        </div>

        {/* Documentary Photo Showcase */}
        <div className="lg:col-span-7">
          <figure className="overflow-hidden bg-[#F7F6F2]">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Open full-size view: ${featuredPhoto.caption}`}
              className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5]"
            >
              <img
                src={featuredPhoto.src}
                srcSet={getSummitSrcSet(featuredPhoto.src)}
                sizes="(max-width: 1023px) 100vw, 58vw"
                alt={featuredPhoto.alt}
                loading="lazy"
                decoding="async"
                width={1400}
                height={933}
                className="aspect-[16/10] w-full object-cover"
              />
              <span className="absolute right-3 bottom-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#17191F]/85 px-3.5 py-1.5 text-xs font-medium text-[#F7F6F2]">
                <Expand className="h-3.5 w-3.5 text-[#C7F36B]" aria-hidden="true" />
                <span>Tap to enlarge</span>
              </span>
            </button>
            <figcaption className="px-4 py-3 text-sm text-[#4B5563] sm:px-5">
              {featuredPhoto.caption}
            </figcaption>
          </figure>

          {/* Touch-friendly Thumbnail Selector */}
          <div
            className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6"
            role="group"
            aria-label="Select 2026 summit photograph"
          >
            {recap2026.photos.map((photo, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                  aria-pressed={active}
                  className={`min-h-[44px] overflow-hidden border-2 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5] ${
                    active
                      ? 'border-[#315CF5]'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    srcSet={getSummitSrcSet(photo.src)}
                    sizes="(max-width: 639px) 30vw, 120px"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portaled Tap-to-View Lightbox Modal */}
      {lightboxOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={featuredPhoto.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17191F]/92 p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative max-h-[90dvh] w-full max-w-4xl bg-[#17191F] p-3 sm:p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4 px-1">
                <p className="text-xs text-[#E5E7EB] sm:text-sm">{featuredPhoto.caption}</p>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close photo preview"
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#F7F6F2]/30 bg-[#17191F] text-[#F7F6F2] hover:border-[#C7F36B] hover:text-[#C7F36B] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <img
                src={featuredPhoto.src}
                alt={featuredPhoto.alt}
                className="max-h-[75dvh] w-full object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </SectionWrapper>
  );
};
