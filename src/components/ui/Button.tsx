import React from 'react';

type Variant = 'primary' | 'ink' | 'secondary' | 'secondaryDark';

interface ButtonBaseProps {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}

type AnchorProps = ButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-[#315CF5] text-[#FFFFFF] hover:bg-[#2448CC] border border-[#315CF5] focus-visible:ring-[#315CF5]',
  ink: 'bg-[#17191F] text-[#F7F6F2] hover:bg-[#2A2D37] border border-[#17191F] focus-visible:ring-[#17191F]',
  secondary:
    'bg-transparent text-[#17191F] border border-[#17191F]/25 hover:border-[#17191F] hover:bg-[#17191F]/5 focus-visible:ring-[#17191F]',
  secondaryDark:
    'bg-transparent text-[#F7F6F2] border border-[#F7F6F2]/30 hover:border-[#C7F36B] hover:text-[#C7F36B] focus-visible:ring-[#C7F36B]',
};

const baseClasses =
  'inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer';

export const Button: React.FC<AnchorProps | NativeButtonProps> = (props) => {
  const { variant = 'primary', className = '', children, ...rest } = props;
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if ('href' in props && props.href !== undefined) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
};
