import React from 'react';
import { Clock } from 'lucide-react';
import { summitConfig } from '../../config/summitConfig';

interface PendingBadgeProps {
  label?: string;
  dark?: boolean;
  className?: string;
}

export const PendingBadge: React.FC<PendingBadgeProps> = ({
  label = 'Pending client confirmation',
  dark = false,
  className = '',
}) => {
  if (!summitConfig.confirmationStatus.showPendingIndicators) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
        dark
          ? 'bg-[#F7F6F2]/10 text-[#E5E7EB]'
          : 'bg-[#E5E7EB]/70 text-[#4B5563]'
      } ${className}`}
    >
      <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
