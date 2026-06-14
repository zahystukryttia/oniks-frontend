'use client';

import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';

import { usePathname } from '@/lib/i18n/navigation';
import { Link } from '@/lib/i18n/navigation';
import { cn } from '@/utils/cn.util';

import { BUTTON_SIZE, BUTTON_VARIANT } from './Button.constants';
import { BASE_CLASS, SIZE_CLASS, VARIANT_CLASS } from './Button.styles';
import type { TButtonSize, TButtonVariant } from './Button.types';

type TButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  children: ReactNode;
  variant?: TButtonVariant;
  size?: TButtonSize;
  href?: string;
  isExternal?: boolean;
  openInNewTab?: boolean;
  scroll?: boolean;
};

const Button = ({
  children,
  className,
  href,
  isExternal = false,
  openInNewTab = false,
  scroll,
  size = BUTTON_SIZE.Lg,
  variant = BUTTON_VARIANT.Primary,
  ...rest
}: TButtonProps) => {
  const pathname = usePathname();
  const composedClassName = cn(BASE_CLASS, SIZE_CLASS[size], className, VARIANT_CLASS[variant]);
  const targetAttr = openInNewTab ? '_blank' : undefined;
  const relAttr = openInNewTab ? 'noopener noreferrer' : undefined;

  if (href !== undefined && isExternal) {
    return (
      <a href={href} target={targetAttr} rel={relAttr} className={composedClassName}>
        {children}
      </a>
    );
  }

  if (href !== undefined) {
    const isSamePage = href === pathname && (typeof window === 'undefined' || !window.location.search);

    const handleSamePageClick = isSamePage
      ? (e: MouseEvent<HTMLAnchorElement>) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      : undefined;

    return (
      <Link
        href={href}
        target={targetAttr}
        rel={relAttr}
        scroll={scroll}
        className={composedClassName}
        onClick={handleSamePageClick}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={composedClassName} {...rest}>
      {children}
    </button>
  );
};

export default Button;
