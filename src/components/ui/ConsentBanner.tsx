import React, { useEffect, useState } from 'react';
import {
  getStoredAnalyticsConsent,
  initializeAnalyticsIfConfigured,
  setAnalyticsConsent,
} from '../../utils/analytics';

export const ConsentBanner: React.FC = () => {
  const hasAnalyticsId = Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID);
  const [visible, setVisible] = useState(
    () => hasAnalyticsId && getStoredAnalyticsConsent() === null
  );

  useEffect(() => {
    if (hasAnalyticsId && getStoredAnalyticsConsent() === true) {
      initializeAnalyticsIfConfigured();
    }
  }, [hasAnalyticsId]);

  if (!visible) return null;

  return (
    <aside
      aria-label="Analytics privacy preference"
      className="fixed bottom-20 left-4 right-4 z-40 mx-auto max-w-md border border-[#E5E7EB] bg-[#FFFFFF] p-4 shadow-lg md:bottom-4 sm:left-6 sm:right-auto"
    >
      <p className="text-xs leading-relaxed text-[#4B5563]">
        We only use privacy-respecting analytics to measure registration and contact interactions if you opt in.
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setAnalyticsConsent(true);
            setVisible(false);
          }}
          className="min-h-[36px] rounded-full bg-[#315CF5] px-4 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2448CC] cursor-pointer"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => {
            setAnalyticsConsent(false);
            setVisible(false);
          }}
          className="min-h-[36px] rounded-full border border-[#E5E7EB] bg-transparent px-4 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:border-[#17191F] hover:text-[#17191F] cursor-pointer"
        >
          Decline
        </button>
      </div>
    </aside>
  );
};
