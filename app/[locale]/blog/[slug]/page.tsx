import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import Badge from '@/components/Badge/Badge';
import Container from '@/components/Container/Container';
import RichText from '@/components/RichText/RichText';
import { Link } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getArticleBySlug, getArticleSlugs, getGlobal } from '@/lib/strapi/strapi.api';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { BODY_CLASS } from '@/sections/ProseSection/ProseSection.styles';

type TArticlePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const generateStaticParams = async () => {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of routing.locales) {
    const articles = await getArticleSlugs({ locale });
    for (const article of articles) {
      params.push({ locale, slug: article.slug });
    }
  }

  return params;
};

export const generateMetadata = async ({ params }: TArticlePageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  const [article, global] = await Promise.all([getArticleBySlug({ slug, locale }), getGlobal({ locale })]);

  if (!article) return {};

  return buildMetadata({
    seo: article.seo,
    fallbackSeo: global.defaultSeo,
    fallbackOgImage: article.coverImage ?? global.defaultOgImage,
    favicon: global.favicon,
    locale,
  });
};

const ArticlePage = async ({ params }: TArticlePageProps) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const [article, t] = await Promise.all([
    getArticleBySlug({ slug, locale }),
    getTranslations({ locale, namespace: 'blog.article' }),
  ]);

  if (!article) notFound();

  const { title, excerpt, coverImage, tags, author, readingTime, publishedAt, body } = article;
  const coverUrl = coverImage ? resolveStrapiMediaUrl(coverImage.url) : null;

  const formattedDate = new Intl.DateTimeFormat(locale === 'uk' ? 'uk-UA' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(publishedAt));

  return (
    <main className="flex flex-1 flex-col py-8 lg:py-12">
      <Container>
        <div className="mx-auto flex max-w-[680px] flex-col gap-8">
          <Link
            href="/blog"
            className="text-text-secondary hover:text-text-primary inline-flex items-center gap-2 text-sm transition-colors"
          >
            <ArrowIcon direction="left" className="shrink-0" />
            {t('back')}
          </Link>

          <div className="flex flex-col gap-4 pt-4">
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag.id}>{tag.name}</Badge>
                ))}
              </div>
            )}
            <h1 className="heading-h2 text-text-primary">{title}</h1>
            {excerpt && <p className="text-text-secondary text-[18px] leading-[1.6] font-light">{excerpt}</p>}
            <div className="text-text-secondary flex flex-wrap items-center gap-4 border-t border-neutral-200 pt-4 text-sm">
              {author && (
                <span>
                  <span className="font-medium">{t('author')}</span> {author}
                </span>
              )}
              <span>{formattedDate}</span>
              {readingTime && <span>{t('readingTime', { minutes: readingTime })}</span>}
            </div>
          </div>

          {coverUrl && (
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={coverUrl}
                alt={coverImage?.alternativeText ?? title}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          )}

          {body && <RichText content={body} className={BODY_CLASS} />}
        </div>
      </Container>
    </main>
  );
};

export default ArticlePage;
