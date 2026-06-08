import { defineRouting } from 'next-intl/routing';

import { LOCALE } from './i18n.constants';

const routing = defineRouting({
  locales: [LOCALE.Uk, LOCALE.En],
  defaultLocale: LOCALE.Uk,
  localePrefix: 'as-needed',
  localeDetection: false,
});

export { routing };
