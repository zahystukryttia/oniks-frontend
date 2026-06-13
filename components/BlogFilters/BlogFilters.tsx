'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/lib/i18n/navigation';
import { cn } from '@/utils/cn.util';

import { CHIP_ACTIVE, CHIP_BASE, CHIP_INACTIVE, LABEL_CLASS, ROOT_CLASS } from './BlogFilters.styles';
import type { TBlogFiltersProps } from './BlogFilters.types';

const buildTagUrl = (pathname: string, activeTags: string[], clickedSlug: string) => {
  const next = activeTags.includes(clickedSlug)
    ? activeTags.filter((t) => t !== clickedSlug)
    : [...activeTags, clickedSlug];

  const params = new URLSearchParams();
  next.forEach((t) => params.append('tag', t));
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
};

const BlogFilters = ({ tags, activeTags }: TBlogFiltersProps) => {
  const t = useTranslations('blog.filters');
  const pathname = usePathname();

  if (tags.length === 0) return null;

  return (
    <div className={ROOT_CLASS}>
      <span className={LABEL_CLASS}>{t('label')}</span>
      {tags.map((tag) => {
        const isActive = activeTags.includes(tag.slug);
        const href = buildTagUrl(pathname, activeTags, tag.slug);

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
