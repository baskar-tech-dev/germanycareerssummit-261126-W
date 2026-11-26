import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { summitConfig } from '../config/summitConfig';
import { trackEvent } from '../utils/analytics';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleRegisterClick = () => {
    trackEvent('registration_cta_click', { location: 'navbar' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#E5E7EB] bg-[#F7F6F2]/95 backdrop-blur-md'
          : 'bg-[#F7F6F2]/80 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-8"
      >
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-2.5 sm:gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5]"
        >
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#17191F] text-[11px] font-bold tracking-wider text-[#C7F36B] sm:h-9 sm:w-9"
            aria-hidden="true"
          >
            GCS
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-editorial text-base font-semibold leading-none tracking-tight text-[#17191F] sm:text-xl">
              Germany Career Summit
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.12em] text-[#4B5563] uppercase sm:text-[11px]">
              2027 · Chennai
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 lg:flex">
          {summitConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#17191F]/80 transition-colors hover:text-[#315CF5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#registration"
            onClick={handleRegisterClick}
            className="inline-flex min-h-[42px] items-center rounded-full bg-[#315CF5] px-5 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2448CC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#315CF5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2]"
          >
            Register
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#17191F]/20 text-[#17191F] transition-colors hover:border-[#315CF5] hover:text-[#315CF5] lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E5E7EB] bg-[#F7F6F2] px-4 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col">
            {summitConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center border-b border-[#E5E7EB] py-3 text-base font-medium text-[#17191F] hover:text-[#315CF5]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-5">
              <a
                href="#registration"
                onClick={handleRegisterClick}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#315CF5] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#2448CC]"
              >
                Register
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
