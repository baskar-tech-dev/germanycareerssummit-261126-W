import React from 'react';

interface EditorialHeadingProps {
  eyebrow: string;
  headline: string;
  description?: string;
  dark?: boolean;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2' | 'h3';
}

export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  eyebrow,
  headline,
  description,
  dark = false,
  align = 'left',
  as = 'h2',
}) => {
  const HeadingTag = as;
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <div
        className={`mb-3.5 flex items-center gap-2.5 ${
          align === 'center' ? 'justify-center' : 'justify-start'
        }`}
      >
        <span
          className={`inline-block h-2 w-2 rounded-full ${
            dark ? 'bg-[#C7F36B]' : 'bg-[#315CF5]'
          }`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-semibold tracking-[0.12em] uppercase ${
            dark ? 'text-[#C7F36B]' : 'text-[#315CF5]'
          }`}
        >
          {eyebrow}
        </span>
      </div>

      <HeadingTag
        className={`font-editorial text-[clamp(1.85rem,4.6vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.02em] ${
          dark ? 'text-[#F7F6F2]' : 'text-[#17191F]'
        }`}
      >
        {headline}
      </HeadingTag>

      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-[#E5E7EB]/85' : 'text-[#4B5563]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
