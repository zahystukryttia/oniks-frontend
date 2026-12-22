import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound, permanentRedirect } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import ArticleBackButton from '@/components/ArticleBackButton/ArticleBackButton';
import ArticleGallery from '@/components/ArticleGallery/ArticleGallery';
import ArticleNavigation from '@/components/ArticleNavigation/ArticleNavigation';
import ArticleShare from '@/components/ArticleShare/ArticleShare';
import Badge from '@/components/Badge/Badge';
import Container from '@/components/Container/Container';
import RichText from '@/components/RichText/RichText';
import { getPathname } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';
import { buildAlternates, toPathByLocale } from '@/lib/seo/buildAlternates';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import {
  getAdjacentArticles,
  getArticleBySlug,
  getArticleSlugs,
  getGlobal,
  getLocalizationsBySlug,
} from '@/lib/strapi/strapi.api';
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
  const [article, global, localized] = await Promise.all([
    getArticleBySlug({ slug, locale }),
    getGlobal({ locale }),
    getLocalizationsBySlug({ collection: 'articles', slug, locale }),
  ]);

  if (!article) return {};

  return buildMetadata({
    seo: article.seo,
    fallbackSeo: global.defaultSeo,
    fallbackOgImage: article.coverImage ?? global.defaultOgImage,
    favicon: global.favicon,
    locale,
    alternates: localized
      ? buildAlternates(
          locale,
          toPathByLocale(localized, (articleSlug) => `blog/${articleSlug}`)
        )
      : undefined,
  });
};

// A URL can carry the slug of another language (e.g. /en/blog/<ukrainian-slug>).
// Returns the path of the matching translation, if there is one.
const findTranslatedPath = async (slug: string, locale: string): Promise<string | null> => {
  for (const sourceLocale of routing.locales.filter((item) => item !== locale)) {
    const entry = await getLocalizationsBySlug({ collection: 'articles', slug, locale: sourceLocale });
    const translation = entry?.localizations?.find((item) => item.locale === locale);

    if (translation) {
      return getPathname({ href: `/blog/${translation.slug}`, locale });
    }
  }

  return null;
};

const ArticlePage = async ({ params }: TArticlePageProps) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const [article, t] = await Promise.all([
    getArticleBySlug({ slug, locale }),
    getTranslations({ locale, namespace: 'blog.article' }),
  ]);

  if (!article) {
    const translatedPath = await findTranslatedPath(slug, locale);
    if (translatedPath) permanentRedirect(translatedPath);
    notFound();
  }

  const { prev, next } = await getAdjacentArticles({ locale, slug, publishedAt: article.publishedAt });

  const { title, excerpt, coverImage, tags, author, readingTime, publishedAt, body, gallery } = article;
  const coverUrl = coverImage ? resolveStrapiMediaUrl(coverImage.url) : null;

  const formattedDate = new Intl.DateTimeFormat(locale === 'uk' ? 'uk-UA' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(publishedAt));

  return (
    <main className="flex flex-1 flex-col pt-[115px] pb-12 md:pt-36 md:pb-20">
      <Container>
        <div className="mx-auto flex max-w-[800px] flex-col gap-8">
          <div className="mb-2">
            <ArticleBackButton label={t('back')} fallback="/blog" />
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="heading-h2 text-text-primary">{title}</h1>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <Badge key={tag.id}>{tag.name}</Badge>
                ))}
              </div>
            )}
            {excerpt && <p className="mt-4 text-[18px] leading-[1.6] font-light text-[#4f4d4c]">{excerpt}</p>}
            <div className="mt-4 flex flex-col gap-1.5 md:hidden">
              {author && (
                <span className="text-[14px] leading-[1.5] text-[#4f4d4c]">
                  <span className="font-normal">{t('author')}</span>
                  <span className="ml-2 font-bold">{author}</span>
                </span>
              )}
              <div className="flex items-center justify-between text-[14px] leading-[1.5] font-normal text-[#4f4d4c]">
                <span>{formattedDate}</span>
                {readingTime && <span>{t('readingTime', { minutes: readingTime })}</span>}
              </div>
            </div>
            <div className="mt-8 hidden flex-wrap items-center md:flex">
              {author && (
                <>
                  <span className="text-[14px] leading-[1.5] text-[#4f4d4c]">
                    <span className="font-normal">{t('author')}</span>
                    <span className="ml-2 font-bold">{author}</span>
                  </span>
                  <Dot />
                </>
              )}
              <span className="text-[14px] leading-[1.5] font-normal text-[#4f4d4c]">{formattedDate}</span>
              {readingTime && (
                <>
                  <Dot />
                  <span className="text-[14px] leading-[1.5] font-normal text-[#4f4d4c]">
                    {t('readingTime', { minutes: readingTime })}
                  </span>
                </>
              )}
            </div>
          </div>

          {coverUrl && (
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl">
              <Image
                src={coverUrl}
                alt={coverImage?.alternativeText || title}
                fill
                sizes="(min-width: 1024px) 680px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          )}

          {body && <RichText content={body} className={BODY_CLASS} />}

          {gallery.length > 0 && <ArticleGallery items={gallery} title={title} />}

          <ArticleShare />

          <ArticleNavigation prev={prev} next={next} />
        </div>
      </Container>
    </main>
  );
};

const Dot = () => <span className="mx-6 inline-block h-[3px] w-[3px] shrink-0 rounded-full bg-[#4f4d4c]" />;

export default ArticlePage;
