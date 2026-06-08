import { draftMode } from 'next/headers';
import qs from 'qs';

import { strapiConfig } from './strapi.config';
import { DEFAULT_REVALIDATE_SECONDS } from './strapi.constants';

type TStrapiQuery = {
  locale?: string;
  filters?: Record<string, unknown>;
  populate?: Record<string, unknown> | string;
  sort?: string | string[];
  pagination?: { page?: number; pageSize?: number };
  fields?: string[];
  status?: 'draft' | 'published';
};

type TFetchOptions = {
  query?: TStrapiQuery;
  revalidate?: number | false;
  tags?: string[];
  cache?: RequestCache;
};

const buildUrl = (path: string, query?: TStrapiQuery): string => {
  const search = query ? qs.stringify(query, { encodeValuesOnly: true }) : '';
  const separator = search ? '?' : '';

  return `${strapiConfig.apiUrl}${path}${separator}${search}`;
};

const strapiFetch = async <T>(path: string, options: TFetchOptions = {}): Promise<T> => {
  let isDraft = false;
  try {
    const draft = await draftMode();
    isDraft = draft.isEnabled;
  } catch {}

  const query = isDraft ? { ...options.query, status: 'draft' as const } : options.query;
  const url = buildUrl(path, query);
  const revalidate = options.revalidate ?? DEFAULT_REVALIDATE_SECONDS;
  const tags = options.tags ?? [];

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (isDraft && process.env.STRAPI_API_TOKEN) {
    headers['Authorization'] = `Bearer ${process.env.STRAPI_API_TOKEN}`;
  }

  const response = await fetch(url, {
    cache: isDraft ? 'no-store' : options.cache,
    next: isDraft || options.cache ? undefined : { revalidate, tags },
    headers,
  });

  if (!response.ok) {
    const body = await response.text().catch(() => '');
    throw new Error(`Strapi ${response.status} ${response.statusText} — ${path}\n${body}`);
  }

  return response.json() as Promise<T>;
};

export { strapiFetch, buildUrl };
export type { TStrapiQuery, TFetchOptions };
