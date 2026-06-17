'use client';

import { useLocale } from 'next-intl';
import { useTransition } from 'react';

import type { TLocale } from '@/lib/i18n/i18n.types';
import { usePathname, useRouter } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';
import { useSlugByLocale } from '@/lib/i18n/SlugByLocaleContext';
import { cn } from '@/utils/cn.util';

import { LOCALE_DISPLAY } from './LocaleSwitcher.constants';
import { TRIGGER_CLASS, TRIGGER_GLOBE_CLASS } from './LocaleSwitcher.styles';
import type { TLocaleSwitcherProps } from './LocaleSwitcher.types';

const LocaleSwitcher = ({ className }: TLocaleSwitcherProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = useLocale() as TLocale;
  const slugByLocale = useSlugByLocale();

  const [isPending, startTransition] = useTransition();

  const activeDisplay = LOCALE_DISPLAY[activeLocale];
  const nextLocale = (routing.locales.find((locale) => locale !== activeLocale) ?? activeLocale) as TLocale;
  const nextDisplay = LOCALE_DISPLAY[nextLocale];

  const handleToggle = async () => {
    // The slug map is loaded client-side (pages are statically rendered), so on a
    // fresh page it may not be ready at click time. Prefer the cached map, but if the
    // target slug is missing, resolve it on demand instead of falling back to the
    // current path — otherwise locales with different slugs (e.g. kontakty ↔ contacts)
    // would navigate to a non-existent URL.
    let targetSlug = slugByLocale?.[nextLocale];

    if (targetSlug === undefined) {
      try {
        const res = await fetch(`/api/slug-by-locale?pathname=${encodeURIComponent(pathname)}&locale=${activeLocale}`);
        const data = (await res.json()) as Record<string, string> | null;
        targetSlug = data?.[nextLocale];
      } catch {
        // Network failure — fall through to the path-based fallback below.
      }
    }

    let targetHref: string;
    if (targetSlug !== undefined) {
      const childSegments = pathname.split('/').filter(Boolean).slice(1);
      targetHref = childSegments.length > 0 ? `/${targetSlug}/${childSegments.join('/')}` : `/${targetSlug}`;
    } else {
      targetHref = pathname;
    }

    startTransition(() => {
      router.replace(targetHref, { locale: nextLocale });
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      className={cn(TRIGGER_CLASS, className)}
      aria-label={`Switch language to ${nextDisplay.name}`}
    >
      {activeDisplay.short}
      <GlobeIcon className={TRIGGER_GLOBE_CLASS} />
    </button>
  );
};

type TIconProps = { className?: string };

const GlobeIcon = ({ className }: TIconProps) => (
  <svg
    className={className}
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z" />
  </svg>
);

export default LocaleSwitcher;
