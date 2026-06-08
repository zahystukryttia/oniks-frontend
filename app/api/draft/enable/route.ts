import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { type NextRequest } from 'next/server';

import { getGlobal } from '@/lib/strapi/strapi.api';

export const GET = async (request: NextRequest) => {
  const { searchParams } = request.nextUrl;
  const secret = searchParams.get('secret');

  if (!process.env.DRAFT_MODE_SECRET) {
    return new Response('DRAFT_MODE_SECRET is not configured', { status: 500 });
  }

  if (secret !== process.env.DRAFT_MODE_SECRET) {
    return new Response('Invalid draft mode secret', { status: 401 });
  }

  (await draftMode()).enable();

  if (searchParams.get('type') === 'shelter-type') {
    const locale = searchParams.get('locale') ?? 'uk';
    const childSlug = searchParams.get('childSlug') ?? '';

    const global = await getGlobal({ locale });
    const listingSlug = global.shelterListingSlug;

    if (!listingSlug || !childSlug) {
      return new Response('Missing locale, listingSlug, or childSlug', { status: 400 });
    }

    redirect(`/${locale}/${listingSlug}/${childSlug}`);
  }

  const slug = searchParams.get('slug') ?? '/';
  redirect(slug);
};
