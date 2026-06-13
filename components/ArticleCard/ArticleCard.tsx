import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import Badge from '@/components/Badge/Badge';
import Button from '@/components/Button/Button';
import ArticlePlaceholderIcon from '@/components/icons/ArticlePlaceholderIcon';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

import {
  BUTTON_CLASS,
  CARD_CLASS,
  CONTENT_CLASS,
  EXCERPT_CLASS,
  IMAGE_WRAPPER_CLASS,
  TAGS_CLASS,
  TITLE_CLASS,
} from './ArticleCard.styles';
import type { TArticleCardProps } from './ArticleCard.types';

const ArticleCard = async ({ article, locale }: TArticleCardProps) => {
  const t = await getTranslations({ locale, namespace: 'blog.card' });

  const { title, excerpt, coverImage, tags, slug } = article;
  const coverUrl = coverImage ? resolveStrapiMediaUrl(coverImage.url) : null;
  const href = `/blog/${slug}`;

  return (
    <article className={CARD_CLASS}>
      <div className={IMAGE_WRAPPER_CLASS}>
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={coverImage?.alternativeText ?? title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-300">
            <ArticlePlaceholderIcon />
          </div>
        )}
      </div>

      <div className={CONTENT_CLASS}>
        {tags.length > 0 && (
          <div className={TAGS_CLASS}>
            {tags.map((tag) => (
              <Badge key={tag.id}>{tag.name}</Badge>
            ))}
          </div>
        )}

        <h3 className={TITLE_CLASS}>{title}</h3>

        {excerpt && <p className={EXCERPT_CLASS}>{excerpt}</p>}

        <Button href={href} variant="primary" className={BUTTON_CLASS}>
          {t('readMore')}
          <ArrowIcon direction="right" />
        </Button>
      </div>
    </article>
  );
};

export default ArticleCard;
