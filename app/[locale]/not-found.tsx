import { getLocale } from 'next-intl/server';

import { redirect } from '@/lib/i18n/navigation';

const NotFound = async () => {
  const locale = await getLocale();
  redirect({ href: '/', locale });
};

export default NotFound;
