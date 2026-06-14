import Image from 'next/image';
import { useTranslations } from 'next-intl';

import ArticlePlaceholderIcon from '@/components/icons/ArticlePlaceholderIcon';
import { Link } from '@/lib/i18n/navigation';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import type { TArticle } from '@/models/article.model';
import type { TNullable } from '@/types/utility.type';

type TAdjacentArticle = Pick<TArticle, 'slug' | 'title' | 'coverImage'>;

type TArticleNavigationProps = {
  prev: TNullable<TAdjacentArticle>;
  next: TNullable<TAdjacentArticle>;
};

const ArticleNavItem = ({
  article,
  direction,
  label,
}: {
  article: TAdjacentArticle;
  direction: 'prev' | 'next';
  label: string;
}) => {
  const coverUrl = article.coverImage ? resolveStrapiMediaUrl(article.coverImage.url) : null;
  const isPrev = direction === 'prev';

  return (
    <Link
      href={`/blog/${article.slug}`}
      className={`group border-primary-main/30 bg-gradient-card-soft hover:border-primary-main/60 flex flex-1 flex-col gap-2 rounded-2xl border-[0.56px] p-4 shadow-sm transition-all hover:shadow-md sm:max-w-100 sm:gap-3 sm:p-5 ${isPrev ? 'items-start' : 'items-end'}`}
    >
      <div
        className={`flex items-center gap-1.5 text-[12px] font-medium text-[#4f4d4c]/70 sm:gap-2 sm:text-[13px] ${isPrev ? '' : 'flex-row-reverse'}`}
      >
        {isPrev ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 sm:h-4 sm:w-4"
          >
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 sm:h-4 sm:w-4"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        )}
        <span>{label}</span>
      </div>
      <div className={`flex w-full items-center gap-3 ${isPrev ? '' : 'flex-row-reverse'}`}>
        <div className="ring-primary-main/15 relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-300 ring-1 sm:h-14 sm:w-14">
          {coverUrl ? (
            <Image
              src={coverUrl}
              alt={article.coverImage?.alternativeText ?? article.title}
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="scale-50">
                <ArticlePlaceholderIcon />
              </div>
            </div>
          )}
        </div>
        <p
          className={`text-text-primary line-clamp-2 text-[13px] leading-[1.4] font-medium sm:text-[15px] ${isPrev ? '' : 'text-right'}`}
        >
          {article.title}
        </p>
      </div>
    </Link>
  );
};

const ArticleNavigation = ({ prev, next }: TArticleNavigationProps) => {
  const t = useTranslations('blog.article');

  if (!prev && !next) return null;

  return (
    <div className="flex flex-col gap-3 md:flex-row md:gap-4">
      {prev && <ArticleNavItem article={prev} direction="prev" label={t('prevArticle')} />}
      {!prev && next && <div className="hidden flex-1 md:block" />}
      {next && <ArticleNavItem article={next} direction="next" label={t('nextArticle')} />}
    </div>
  );
};

export default ArticleNavigation;
