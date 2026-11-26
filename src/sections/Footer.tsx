import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Mail, MessageCircle } from 'lucide-react';
import { summitConfig } from '../config/summitConfig';
import { PendingBadge } from '../components/ui/PendingBadge';
import { trackEvent } from '../utils/analytics';

export const Footer: React.FC = () => {
  const { brand, contact, legal } = summitConfig;
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="border-t border-[#F7F6F2]/10 bg-[#17191F] pt-14 pb-24 text-[#E5E7EB] md:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-semibold text-[#F7F6F2]">
              {brand.eventName}
            </p>
            <p className="mt-2 text-sm text-[#E5E7EB]/75">
              Organised by <strong className="font-semibold text-[#F7F6F2]">{contact.organiser}</strong>
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#E5E7EB]/60">
              An educational and career-strategy summit for Indian engineering professionals
              exploring opportunities in Germany.
            </p>
          </div>

          {/* Verified Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C7F36B] uppercase">
              Contact the Organiser
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2.5 text-[#E5E7EB] hover:text-[#C7F36B]"
                >
                  <Mail className="h-4 w-4 text-[#315CF5]" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappPrimaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_contact_click', { number: contact.whatsappPrimary })
                  }
                  className="inline-flex items-center gap-2.5 text-[#E5E7EB] hover:text-[#C7F36B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#315CF5]" aria-hidden="true" />
                  <span>WhatsApp: {contact.whatsappPrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappSecondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_contact_click', { number: contact.whatsappSecondary })
                  }
                  className="inline-flex items-center gap-2.5 text-[#E5E7EB] hover:text-[#C7F36B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#315CF5]" aria-hidden="true" />
                  <span>WhatsApp: {contact.whatsappSecondary}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#C7F36B] uppercase">
              Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="text-left text-[#E5E7EB]/85 underline-offset-4 hover:text-[#C7F36B] hover:underline cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="text-left text-[#E5E7EB]/85 underline-offset-4 hover:text-[#C7F36B] hover:underline cursor-pointer"
                >
                  Terms and Conditions
                </button>
              </li>
              {contact.socialLinksPending && (
                <li className="pt-2">
                  <PendingBadge label="Social links pending client supply" dark />
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#F7F6F2]/10 pt-6 text-xs text-[#E5E7EB]/55 sm:flex-row sm:items-center">
          <p>{legal.copyright}</p>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>Chennai, India · 24–25 April 2027</span>
            <span aria-hidden="true">·</span>
            <span>
              Built by{' '}
              <a
                href={contact.agency.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E5E7EB]/85 underline underline-offset-4 hover:text-[#C7F36B]"
              >
                {contact.agency.name}
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={contact.agency.phoneHref}
              className="text-[#E5E7EB]/85 underline underline-offset-4 hover:text-[#C7F36B]"
            >
              Call: {contact.agency.phone}
            </a>
          </p>
        </div>
      </div>

      {/* Portaled Legal Policy Notice Modal */}
      {legalModal &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#17191F]/80 p-4"
            onClick={() => setLegalModal(null)}
          >
            <div
              className="max-w-lg border border-[#E5E7EB] bg-[#FFFFFF] p-6 text-[#17191F] shadow-xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h2 id="legal-modal-title" className="font-editorial text-2xl font-semibold">
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
                </h2>
                <PendingBadge label="Pending legal approval" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#4B5563]">
                {legalModal === 'privacy'
                  ? 'The official 2027 Privacy Policy for Germany Career Summit (B2 Consultants) is pending final client legal approval before publication. For data or privacy inquiries, please contact info@b2consultants.de.'
                  : 'The official 2027 Terms and Conditions, including ticket transfer and cancellation rules, are pending final client legal approval before publication. For inquiries, please contact info@b2consultants.de.'}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  className="min-h-[42px] rounded-full bg-[#315CF5] px-5 py-2 text-sm font-semibold text-[#FFFFFF] hover:bg-[#2448CC] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </footer>
  );
};
