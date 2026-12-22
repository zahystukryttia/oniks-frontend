'use client';

import { useLocale } from 'next-intl';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { usePathname } from '@/lib/i18n/navigation';
import type { TNullable } from '@/types/utility.type';

type TSlugByLocaleValue = TNullable<Record<string, string>>;

const SlugByLocaleContext = createContext<TSlugByLocaleValue>(null);

const SlugByLocaleProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const activeLocale = useLocale();
  const requestKey = `${activeLocale}:${pathname}`;
  const [result, setResult] = useState<{ key: string; value: TSlugByLocaleValue }>({ key: '', value: null });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`/api/slug-by-locale?pathname=${encodeURIComponent(pathname)}&locale=${activeLocale}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((value: TSlugByLocaleValue) => setResult({ key: requestKey, value }))
      .catch(() => {});

    return () => controller.abort();
  }, [pathname, activeLocale, requestKey]);

  // Never hand out the previous page's map while the new one is loading.
  const slugByLocale = result.key === requestKey ? result.value : null;

  return <SlugByLocaleContext.Provider value={slugByLocale}>{children}</SlugByLocaleContext.Provider>;
};

const useSlugByLocale = () => useContext(SlugByLocaleContext);

export { SlugByLocaleProvider, useSlugByLocale };
