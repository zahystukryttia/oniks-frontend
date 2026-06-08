import { type NextRequest, NextResponse } from 'next/server';

import { buildSlugByLocale } from '@/lib/i18n/buildSlugByLocale';
import { routing } from '@/lib/i18n/routing';

export const GET = async (request: NextRequest): Promise<NextResponse> => {
  const { searchParams } = request.nextUrl;
  const pathname = searchParams.get('pathname') ?? '/';
  const locale = searchParams.get('locale') ?? routing.defaultLocale;

  const slugByLocale = await buildSlugByLocale(pathname, locale, routing.locales);

  return NextResponse.json(slugByLocale);
};
