import React, { useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, MapPin, Ticket } from 'lucide-react';
import { SectionWrapper } from '../components/ui/SectionWrapper';
import { EditorialHeading } from '../components/ui/EditorialHeading';
import { PendingBadge } from '../components/ui/PendingBadge';
import { Button } from '../components/ui/Button';
import { summitConfig } from '../config/summitConfig';
import { trackEvent } from '../utils/analytics';

interface InterestFormState {
  fullName: string;
  email: string;
  phone: string;
  experienceYears: string;
  role: string;
}

export const RegistrationSection: React.FC = () => {
  const { registration, event, brand } = summitConfig;
  const [form, setForm] = useState<InterestFormState>({
    fullName: '',
    email: '',
    phone: '',
    experienceYears: '3–5 years',
    role: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InterestFormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InterestFormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.role.trim()) {
      nextErrors.role = 'Please share your current engineering role or domain.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    const webhookUrl = import.meta.env.VITE_INTEREST_WEBHOOK_URL;

    try {
      if (webhookUrl) {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...form,
            event: brand.eventName,
            submittedAt: new Date().toISOString(),
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
      }

      trackEvent('registration_form_submit', { experience: form.experienceYears });
      setStatus('submitted');
      setStatusMessage(
        webhookUrl
          ? 'Your interest has been recorded. B2 Consultants will share official 2027 ticket details when released.'
          : 'Your interest details are validated. Because no backend CRM endpoint is connected in this environment yet, please also join the official 2027 waitlist or message B2 Consultants on WhatsApp so you do not miss ticket release.'
      );
    } catch {
      setStatus('error');
      setStatusMessage(
        'We could not submit your interest right now. Please use the official 2027 waitlist link or email info@b2consultants.de.'
      );
    }
  };

  return (
    <SectionWrapper id="registration" surface="warm">
      <EditorialHeading eyebrow={registration.eyebrow} headline={registration.headline} />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Event & Waitlist Block */}
        <div className="lg:col-span-6">
          <div className="flex h-full flex-col justify-between bg-[#17191F] p-6 text-[#F7F6F2] sm:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F7F6F2]/15 pb-5">
                <div>
                  <span className="inline-block rounded-full bg-[#C7F36B] px-3 py-0.5 text-[11px] font-bold text-[#17191F]">
                    {event.dates}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#F7F6F2] sm:text-3xl">
                    {brand.eventName}
                  </h3>
                </div>
                <PendingBadge label="Pricing TBA" dark />
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#C7F36B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#E5E7EB]/60 uppercase">Format</dt>
                    <dd className="mt-0.5 font-medium text-[#F7F6F2]">
                      {event.dates} · {event.format}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7F36B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#E5E7EB]/60 uppercase">Location</dt>
                    <dd className="mt-0.5 font-medium text-[#F7F6F2]">{event.venue.name}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-[#C7F36B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-[#E5E7EB]/60 uppercase">Ticket & Inclusions</dt>
                    <dd className="mt-0.5 text-[#E5E7EB]/85">
                      {registration.ticketStatus.priceLabel}. {registration.ticketStatus.inclusionsLabel}.
                    </dd>
                  </div>
                </div>
              </dl>

              <p className="mt-6 border-l-2 border-[#C7F36B] pl-4 text-xs leading-relaxed text-[#E5E7EB]/75">
                {registration.externalPlatformNotice}
              </p>

              <div className="mt-6 border-t border-[#F7F6F2]/15 pt-5">
                <p className="text-xs font-semibold tracking-wider text-[#C7F36B] uppercase">
                  What happens after registration
                </p>
                <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#E5E7EB]/80">
                  {registration.whatHappensNext.map((step, idx) => (
                    <li key={step}>
                      <span className="font-semibold text-[#F7F6F2]">{idx + 1}. </span>
                      {step}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-xs text-[#E5E7EB]/70">
                  Support:{' '}
                  <a
                    href={`mailto:${summitConfig.contact.email}`}
                    className="text-[#F7F6F2] underline underline-offset-4 hover:text-[#C7F36B]"
                  >
                    {summitConfig.contact.email}
                  </a>{' '}
                  · WhatsApp: {summitConfig.contact.whatsappPrimary}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-[#F7F6F2]/15 pt-6">
              <Button
                href={registration.externalPlatformUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full"
                onClick={() =>
                  trackEvent('external_booking_click', {
                    destination: registration.externalPlatformName,
                  })
                }
              >
                <span>Join Official 2027 Waitlist</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="mt-2.5 text-center text-[11px] text-[#E5E7EB]/60">
                Opens {registration.externalPlatformName} in a new tab.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Single-Column Mobile-First Interest Form */}
        <div className="lg:col-span-6">
          <div className="border border-[#E5E7EB] bg-[#FFFFFF] p-6 text-[#17191F] sm:p-10">
            <h3 className="font-editorial text-2xl font-semibold text-[#17191F]">
              Register Your Interest
            </h3>
            <p className="mt-2 text-sm text-[#4B5563]">
              Receive priority notification when 2027 Chennai venue details and official ticket
              booking open.
            </p>

            {status === 'submitted' ? (
              <div
                role="status"
                className="mt-6 border-l-2 border-[#315CF5] bg-[#F7F6F2] p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#315CF5]"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-semibold text-[#17191F]">Interest Noted</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                      {statusMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setForm({
                          fullName: '',
                          email: '',
                          phone: '',
                          experienceYears: '3–5 years',
                          role: '',
                        });
                      }}
                      className="mt-4 text-xs font-semibold text-[#315CF5] underline underline-offset-4 cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="interest-name"
                    className="block text-xs font-semibold tracking-wide text-[#17191F]"
                  >
                    Full Name <span className="text-[#315CF5]">*</span>
                  </label>
                  <input
                    id="interest-name"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    aria-invalid={Boolean(errors.fullName)}
                    className="mt-1.5 block min-h-[46px] w-full border border-[#E5E7EB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#17191F] focus:border-[#315CF5] focus:outline-none"
                    placeholder="e.g. Karthik Subramanian"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="interest-email"
                    className="block text-xs font-semibold tracking-wide text-[#17191F]"
                  >
                    Email Address <span className="text-[#315CF5]">*</span>
                  </label>
                  <input
                    id="interest-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 block min-h-[46px] w-full border border-[#E5E7EB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#17191F] focus:border-[#315CF5] focus:outline-none"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="interest-phone"
                    className="block text-xs font-semibold tracking-wide text-[#17191F]"
                  >
                    WhatsApp / Phone (Optional)
                  </label>
                  <input
                    id="interest-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 block min-h-[46px] w-full border border-[#E5E7EB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#17191F] focus:border-[#315CF5] focus:outline-none"
                    placeholder="+91 98XXX XXXXX"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="interest-role"
                    className="block text-xs font-semibold tracking-wide text-[#17191F]"
                  >
                    Engineering Domain / Role <span className="text-[#315CF5]">*</span>
                  </label>
                  <input
                    id="interest-role"
                    type="text"
                    required
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    aria-invalid={Boolean(errors.role)}
                    className="mt-1.5 block min-h-[46px] w-full border border-[#E5E7EB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#17191F] focus:border-[#315CF5] focus:outline-none"
                    placeholder="e.g. Embedded / Software / Mechanical"
                  />
                  {errors.role && (
                    <p className="mt-1 text-xs text-red-700" role="alert">
                      {errors.role}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="interest-exp"
                    className="block text-xs font-semibold tracking-wide text-[#17191F]"
                  >
                    Work Experience
                  </label>
                  <select
                    id="interest-exp"
                    value={form.experienceYears}
                    onChange={(e) => setForm({ ...form, experienceYears: e.target.value })}
                    className="mt-1.5 block min-h-[46px] w-full border border-[#E5E7EB] bg-[#F7F6F2] px-3.5 py-2.5 text-sm text-[#17191F] focus:border-[#315CF5] focus:outline-none"
                  >
                    <option value="1–2 years">1–2 years</option>
                    <option value="3–5 years">3–5 years</option>
                    <option value="6–10 years">6–10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                </div>

                {status === 'error' && (
                  <p className="text-xs text-red-700" role="alert">
                    {statusMessage}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="ink"
                  className="w-full"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Submitting...' : 'Register Your Interest'}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
