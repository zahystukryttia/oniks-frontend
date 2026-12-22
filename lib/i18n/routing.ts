import { defineRouting } from 'next-intl/routing';

import { LOCALE } from './i18n.constants';

const routing = defineRouting({
  locales: [LOCALE.Uk, LOCALE.En],
  defaultLocale: LOCALE.Uk,
  localePrefix: 'as-needed',
  localeDetection: false,
  // The middleware's `Link` header only adds or strips the locale prefix, which is
  // wrong for translated slugs. hreflang is rendered from page metadata instead.
  alternateLinks: false,
});

export { routing };
