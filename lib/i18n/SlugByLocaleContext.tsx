'use client';

import { useLocale } from 'next-intl';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

import { usePathname } from '@/lib/i18n/navigation';
import type { TNullable } from '@/types/utility.type';

type TSlugByLocaleValue = TNullable<Record<string, string>>;

const SlugByLocaleContext = createContext<TSlugByLocaleValue>(null);

type TSlugByLocaleProviderProps = {
  initialValue: TSlugByLocaleValue;
  children: ReactNode;
};

const SlugByLocaleProvider = ({ initialValue, children }: TSlugByLocaleProviderProps) => {
  const pathname = usePathname();
  const activeLocale = useLocale();
  const [slugByLocale, setSlugByLocale] = useState(initialValue);

  // Track the last pathname/locale we fetched for so we can skip re-fetching
  // when the effect fires on initial mount (and on React 18 Strict Mode remount).
  // We intentionally do NOT update these refs in the "skip" branch — that way
  // any real navigation away and back still triggers a fresh fetch.
  const lastFetchedPathname = useRef(pathname);
  const lastFetchedLocale = useRef(activeLocale);

  useEffect(() => {
    // Same page as when we last fetched (or initial mount) — nothing to do.
    if (pathname === lastFetchedPathname.current && activeLocale === lastFetchedLocale.current) {
      return;
    }

    lastFetchedPathname.current = pathname;
    lastFetchedLocale.current = activeLocale;

    const controller = new AbortController();

    fetch(`/api/slug-by-locale?pathname=${encodeURIComponent(pathname)}&locale=${activeLocale}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: TSlugByLocaleValue) => setSlugByLocale(data))
      .catch(() => {});

    return () => controller.abort();
  }, [pathname, activeLocale]);

  return <SlugByLocaleContext.Provider value={slugByLocale}>{children}</SlugByLocaleContext.Provider>;
};

const useSlugByLocale = () => useContext(SlugByLocaleContext);

export { SlugByLocaleProvider, useSlugByLocale };
