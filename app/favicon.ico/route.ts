import { routing } from '@/lib/i18n/routing';
import { getGlobal } from '@/lib/strapi/strapi.api';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

// Next.js only auto-serves a static /favicon.ico if a real file exists at
// app/favicon.ico or public/favicon.ico. This project has neither — the favicon
// is managed in Strapi and only ever gets wired up as a <link rel="icon"> tag on
// each rendered page (see lib/seo/buildMetadata.ts). That covers browser tabs,
// but anything that requests the well-known /favicon.ico path directly instead of
// parsing the page head (Google Ads' snippet crawler, some browsers' address bar,
// favicon scrapers, etc.) gets a plain 404/500 with nothing to show — which is why
// the sponsored search result has no icon while the organic one (rendered from the
// page HTML) does.
//
// This route handler makes /favicon.ico itself resolve to the CMS-configured icon
// so direct requests succeed too.
export const revalidate = 3600;

const GET = async (): Promise<Response> => {
  const global = await getGlobal({ locale: routing.defaultLocale });
  const faviconUrl = resolveStrapiMediaUrl(global.favicon?.url);

  if (!faviconUrl) {
    return new Response(null, { status: 404 });
  }

  const upstream = await fetch(faviconUrl, { next: { revalidate } });

  if (!upstream.ok || !upstream.body) {
    return new Response(null, { status: 404 });
  }

  return new Response(upstream.body, {
    headers: {
      'Content-Type': upstream.headers.get('Content-Type') ?? 'image/x-icon',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};

export { GET };
