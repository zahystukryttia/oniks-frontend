import { revalidateTag } from 'next/cache';
import { type NextRequest, NextResponse } from 'next/server';

const MODEL_TO_TAGS: Record<string, string[]> = {
  page: ['strapi:page'],
  global: ['strapi:global'],
  'shelter-type': ['strapi:shelter-type', 'strapi:page'],
  'cta-block': ['strapi:cta-block', 'strapi:page', 'strapi:shelter-type'],
  'gallery-block': ['strapi:gallery-block'],
  'social-link': ['strapi:global'],
  'shared-button': ['strapi:page', 'strapi:cta-block', 'strapi:gallery-block', 'strapi:global', 'strapi:shelter-type'],
  article: ['strapi:article'],
  tag: ['strapi:tag', 'strapi:article'],
};

type TStrapiWebhookPayload = {
  event: string;
  model: string;
  entry?: Record<string, unknown>;
};

export const POST = async (request: NextRequest): Promise<NextResponse> => {
  const secret = request.headers.get('x-strapi-webhook-secret');
  const expectedSecret = process.env.STRAPI_WEBHOOK_SECRET;

  if (!expectedSecret) {
    console.error('[revalidate] STRAPI_WEBHOOK_SECRET env variable is not set');
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
  }

  if (secret !== expectedSecret) {
    return NextResponse.json({ error: 'Invalid webhook secret' }, { status: 401 });
  }

  let payload: TStrapiWebhookPayload;

  try {
    payload = (await request.json()) as TStrapiWebhookPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const { model, event } = payload;

  // Media replacement affects any content type — revalidate everything
  if (event.startsWith('media.')) {
    const allTags = Object.values(MODEL_TO_TAGS).flat();
    const uniqueTags = [...new Set(allTags)];

    for (const tag of uniqueTags) {
      revalidateTag(tag, {});
    }

    console.log(`[revalidate] ${event} on media → invalidated all tags: ${uniqueTags.join(', ')}`);

    return NextResponse.json({ revalidated: true, tags: uniqueTags });
  }

  if (!event.startsWith('entry.')) {
    return NextResponse.json({ revalidated: false, reason: 'Non-entry event ignored' });
  }

  const tags = MODEL_TO_TAGS[model];

  if (!tags) {
    return NextResponse.json({ revalidated: false, reason: `No cache tags mapped for model "${model}"` });
  }

  for (const tag of tags) {
    revalidateTag(tag, {});
  }

  console.log(`[revalidate] ${event} on "${model}" → invalidated: ${tags.join(', ')}`);

  return NextResponse.json({ revalidated: true, tags });
};
