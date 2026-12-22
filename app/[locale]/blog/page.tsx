import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';

import ArticleCard from '@/components/ArticleCard/ArticleCard';
import BlogFilters from '@/components/BlogFilters/BlogFilters';
import BlogSearch from '@/components/BlogSearch/BlogSearch';
import Button from '@/components/Button/Button';
import Container from '@/components/Container/Container';
import Pagination from '@/components/Pagination/Pagination';
import { buildAlternates, toPathByLocale } from '@/lib/seo/buildAlternates';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getArticles, getGlobal, getPageBySlug, getTags } from '@/lib/strapi/strapi.api';
import { renderBlock } from '@/sections/sectionRegistry';

const PAGE_SIZE = 6;
const MAX_PAGE = 100;
const MAX_SEARCH_LENGTH = 80;

type TBlogPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; tag?: string | string[]; page?: string }>;
};

export const generateMetadata = async ({ params, searchParams }: TBlogPageProps): Promise<Metadata> => {
  const { locale } = await params;
  const { q, tag, page: pageParam } = await searchParams;
  const isFiltered = Boolean(q) || Boolean(tag) || Number(pageParam ?? 1) > 1;

  const [page, global] = await Promise.all([getPageBySlug({ slug: 'blog', locale }), getGlobal({ locale })]);

  // Filtered and paginated variants are consolidated onto the clean /blog URL.
  const meta = buildMetadata({
    seo: page?.seo ?? null,
    fallbackSeo: global.defaultSeo,
    fallbackOgImage: global.defaultOgImage,
    favicon: global.favicon,
    locale,
    alternates: page
      ? buildAlternates(
          locale,
          toPathByLocale(page, (slug) => slug)
        )
      : undefined,
  });

  // Crawlers are told not to index the filter combinations.
  return {
    ...meta,
    robots: isFiltered ? { index: false, follow: true } : meta.robots,
  };
};

const BlogPage = async ({ params, searchParams }: TBlogPageProps) => {
  const { locale } = await params;
  const { q, tag: tagParam, page: pageParam } = await searchParams;
  setRequestLocale(locale);

  // Normalize inputs so the number of distinct Strapi cache keys stays bounded:
  // dedupe + sort tags (so ?tag=a&tag=b and ?tag=b&tag=a collapse to one key),
  // clamp the page to a sane range, and cap search length.
  const rawTags = tagParam ? (Array.isArray(tagParam) ? tagParam : [tagParam]) : [];
  const activeTags = [...new Set(rawTags)].sort();
  const parsedPage = Math.floor(Number(pageParam));
  const currentPage = Number.isFinite(parsedPage) ? Math.min(Math.max(parsedPage, 1), MAX_PAGE) : 1;
  const search = (q ?? '').trim().slice(0, MAX_SEARCH_LENGTH) || undefined;

  const [blogPage, tags, articlesResponse] = await Promise.all([
    getPageBySlug({ slug: 'blog', locale }),
    getTags({ locale }),
    getArticles({ locale, search, tags: activeTags, page: currentPage, pageSize: PAGE_SIZE }),
  ]);

  const articles = articlesResponse?.data ?? [];
  const pageCount = articlesResponse?.meta.pagination.pageCount ?? 1;
  const hasActiveFilter = !!search || activeTags.length > 0;

  return (
    <main className="flex flex-1 flex-col">
      {blogPage?.blocks.map((block) => renderBlock(block))}

      <section id="blog-articles" className="bg-surface-muted py-12 lg:py-20">
        <Container size="wide">
          <div className="flex flex-col gap-[30px]">
            <div className="flex flex-col gap-6">
              <Suspense>
                <BlogSearch defaultValue={q} />
              </Suspense>
              <Suspense>
                <BlogFilters tags={tags} activeTags={activeTags} />
              </Suspense>
            </div>

            <div className="flex min-h-120 flex-col justify-start gap-10">
              {articles.length === 0 ? (
                <Suspense>
                  <BlogEmpty locale={locale} hasActiveFilter={hasActiveFilter} />
                </Suspense>
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-x-8.75 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {articles.map((article) => (
                      <ArticleCard key={article.id} article={article} locale={locale} />
                    ))}
                  </div>

                  {pageCount > 1 && (
                    <div className="mt-10">
                      <Suspense>
                        <Pagination currentPage={currentPage} pageCount={pageCount} />
                      </Suspense>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
};

const BlogEmpty = async ({ locale, hasActiveFilter }: { locale: string; hasActiveFilter: boolean }) => {
  const t = await getTranslations({ locale, namespace: 'blog.empty' });

  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-text-secondary text-[18px]">{hasActiveFilter ? t('noResults') : t('noArticles')}</p>
        {hasActiveFilter && (
          <Button href="/blog" variant="secondary" scroll={false}>
            {t('resetFilters')}
          </Button>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
