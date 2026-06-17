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

  const lastFetchedPathname = useRef(initialValue ? pathname : null);
  const lastFetchedLocale = useRef(initialValue ? activeLocale : null);

  useEffect(() => {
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
