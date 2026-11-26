import React, { useEffect, useRef, useState } from 'react';

interface SectionWrapperProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  surface?: 'warm' | 'white' | 'ink';
  noPadding?: boolean;
}

const surfaceClasses: Record<NonNullable<SectionWrapperProps['surface']>, string> = {
  warm: 'bg-[#F7F6F2] text-[#17191F]',
  white: 'bg-[#FFFFFF] text-[#17191F]',
  ink: 'bg-[#17191F] text-[#F7F6F2]',
};

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  children,
  className = '',
  surface = 'warm',
  noPadding = false,
}) => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section
      id={id}
      ref={ref}
      className={`${surfaceClasses[surface]} ${noPadding ? '' : 'py-14 sm:py-20 lg:py-28'} ${className}`}
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-8 transition-opacity duration-500 ${
          visible ? 'reveal-visible' : 'reveal-hidden'
        }`}
      >
        {children}
      </div>
    </section>
  );
};
