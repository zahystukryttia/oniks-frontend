import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Suspense } from 'react';

import ArticleCard from '@/components/ArticleCard/ArticleCard';
import BlogFilters from '@/components/BlogFilters/BlogFilters';
import BlogSearch from '@/components/BlogSearch/BlogSearch';
import Container from '@/components/Container/Container';
import Pagination from '@/components/Pagination/Pagination';
import { Link } from '@/lib/i18n/navigation';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getArticles, getGlobal, getPageBySlug, getTags } from '@/lib/strapi/strapi.api';
import { renderBlock } from '@/sections/sectionRegistry';

const PAGE_SIZE = 6;

type TBlogPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; tag?: string | string[]; page?: string }>;
};

export const generateMetadata = async ({ params }: TBlogPageProps): Promise<Metadata> => {
  const { locale } = await params;
  const [page, global] = await Promise.all([getPageBySlug({ slug: 'blog', locale }), getGlobal({ locale })]);

  return buildMetadata({
    seo: page?.seo ?? null,
    fallbackSeo: global.defaultSeo,
    fallbackOgImage: global.defaultOgImage,
    favicon: global.favicon,
    locale,
  });
};

const BlogPage = async ({ params, searchParams }: TBlogPageProps) => {
  const { locale } = await params;
  const { q, tag: tagParam, page: pageParam } = await searchParams;
  setRequestLocale(locale);

  const activeTags = tagParam ? (Array.isArray(tagParam) ? tagParam : [tagParam]) : [];
  const currentPage = Math.max(1, Number(pageParam ?? 1));

  const [blogPage, tags, articlesResponse] = await Promise.all([
    getPageBySlug({ slug: 'blog', locale }),
    getTags({ locale }),
    getArticles({ locale, search: q, tags: activeTags, page: currentPage, pageSize: PAGE_SIZE }),
  ]);

  const articles = articlesResponse?.data ?? [];
  const pageCount = articlesResponse?.meta.pagination.pageCount ?? 1;
  const hasActiveFilter = !!q || activeTags.length > 0;

  return (
    <main className="flex flex-1 flex-col">
      {blogPage?.blocks.map((block) => renderBlock(block))}

      <section id="blog-articles" className="bg-surface-muted py-12 lg:py-20">
        <Container size="wide">
          <div className="flex flex-col gap-[30px]">
            <div className="flex flex-col gap-6">
              <BlogSearch defaultValue={q} />
              <BlogFilters tags={tags} activeTags={activeTags} />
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
          <Link
            href="/blog"
            scroll={false}
            className="text-text-primary hover:text-accent-lemon text-[14px] font-medium underline underline-offset-2 transition-colors"
          >
            {t('resetFilters')}
          </Link>
        )}
      </div>
    </div>
  );
};

export default BlogPage;
