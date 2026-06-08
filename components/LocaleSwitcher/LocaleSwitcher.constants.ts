import { LOCALE } from '@/lib/i18n/i18n.constants';
import type { TLocale } from '@/lib/i18n/i18n.types';

const LOCALE_DISPLAY: Record<TLocale, { short: string; name: string }> = {
  [LOCALE.Uk]: { short: 'UА', name: 'Українська' },
  [LOCALE.En]: { short: 'EN', name: 'English' },
};

export { LOCALE_DISPLAY };
