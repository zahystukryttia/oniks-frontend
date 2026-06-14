'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/lib/i18n/navigation';
import { cn } from '@/utils/cn.util';

import { CHIP_ACTIVE, CHIP_BASE, CHIP_INACTIVE, LABEL_CLASS, ROOT_CLASS } from './BlogFilters.styles';
import type { TBlogFiltersProps } from './BlogFilters.types';

const buildTagUrl = (pathname: string, searchParams: URLSearchParams, clickedSlug: string) => {
  const currentTags = searchParams.getAll('tag');
  const next = currentTags.includes(clickedSlug)
    ? currentTags.filter((t) => t !== clickedSlug)
    : [...currentTags, clickedSlug];

  const params = new URLSearchParams(searchParams.toString());
  params.delete('tag');
  params.delete('page');
  next.forEach((t) => params.append('tag', t));
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
};

const BlogFilters = ({ tags }: TBlogFiltersProps) => {
  const t = useTranslations('blog.filters');
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTags = searchParams.getAll('tag');

  if (tags.length === 0) return null;

  return (
    <div className={ROOT_CLASS}>
      <span className={LABEL_CLASS}>{t('label')}</span>
      {tags.map((tag) => {
        const isActive = activeTags.includes(tag.slug);
        const href = buildTagUrl(pathname, searchParams, tag.slug);

        return (
          <Link
            key={tag.id}
            href={href}
            scroll={false}
            className={cn(CHIP_BASE, isActive ? CHIP_ACTIVE : CHIP_INACTIVE)}
          >
            {tag.name}
          </Link>
        );
      })}
    </div>
  );
};

export default BlogFilters;
