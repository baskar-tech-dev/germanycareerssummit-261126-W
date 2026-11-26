import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { PendingBadge } from '../components/ui/PendingBadge';
import { summitConfig } from '../config/summitConfig';

export const AgendaSection: React.FC = () => {
  const { agenda } = summitConfig;
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const activeDay = agenda.days[activeDayIndex];

  return (
    <SectionWrapper id="agenda" surface="white">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <EditorialHeading eyebrow={agenda.eyebrow} headline={agenda.headline} />
        <PendingBadge label="Proposed structure · Timings pending confirmation" />
      </div>

      {/* Explicit Client Confirmation Notice */}
      <div
        role="note"
        className="mt-7 flex items-start gap-3 border-l-2 border-[#315CF5] bg-[#F7F6F2] px-4 py-3.5 text-sm text-[#4B5563]"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#315CF5]" aria-hidden="true" />
        <p>{agenda.pendingNotice}</p>
      </div>

      {/* Day 01 / Day 02 Touch-Friendly Pill Switcher */}
      <div className="mt-8">
        <div
          role="tablist"
          aria-label="Two-day summit agenda"
          className="inline-flex rounded-full border border-[#E5E7EB] bg-[#F7F6F2] p-1"
        >
          {agenda.days.map((day, idx) => {
            const isSelected = idx === activeDayIndex;
            return (
              <button
                key={day.dayNumber}
                role="tab"
                type="button"
                id={`tab-day-${day.dayNumber}`}
                aria-selected={isSelected}
                aria-controls={`panel-day-${day.dayNumber}`}
                onClick={() => setActiveDayIndex(idx)}
                className={`min-h-[44px] rounded-full px-6 py-2 text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5] ${
                  isSelected
                    ? 'bg-[#315CF5] text-[#FFFFFF]'
                    : 'text-[#4B5563] hover:text-[#17191F]'
                }`}
              >
                {day.label}
              </button>
            );
          })}
        </div>

        {/* Active Day Panel */}
        <div
          role="tabpanel"
          id={`panel-day-${activeDay.dayNumber}`}
          aria-labelledby={`tab-day-${activeDay.dayNumber}`}
          className="mt-8 border-t-2 border-[#17191F] pt-6"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-3 pb-6">
            <div>
              <span className="inline-block rounded-full bg-[#C7F36B] px-3 py-0.5 text-[11px] font-bold tracking-wide text-[#17191F] uppercase">
                {activeDay.label} · 24–25 April 2027
              </span>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#17191F] sm:text-3xl">
                {activeDay.theme}
              </h3>
            </div>
            <span className="text-xs font-medium text-[#4B5563]">
              Exact session timings TBA
            </span>
          </div>

          <ol className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {activeDay.items.map((item, idx) => (
              <li
                key={item.id}
                className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
              >
                <div className="flex flex-wrap items-center gap-2 sm:col-span-4 sm:flex-col sm:items-start sm:gap-1">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-xl font-semibold text-[#315CF5]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#676B75] uppercase">
                      {item.focusTag}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#676B75]">
                    Time &amp; duration: Pending confirmation
                  </p>
                </div>
                <div className="sm:col-span-8">
                  <h4 className="text-base font-semibold text-[#17191F] sm:text-lg">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    {item.summary}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#17191F]">
                    Speaker: Ameen (additional speakers TBA)
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SectionWrapper>
  );
};
