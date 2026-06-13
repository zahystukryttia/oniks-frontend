'use client';

import { useTranslations } from 'next-intl';

import { Link, usePathname } from '@/lib/i18n/navigation';
import type { TTag } from '@/models/article.model';
import { cn } from '@/utils/cn.util';

type TBlogFiltersProps = {
  tags: TTag[];
  activeTags: string[];
};

const CHIP_BASE = 'inline-flex items-center rounded-full border px-4 py-1.5 text-sm leading-5 transition-colors';
const CHIP_INACTIVE = 'border-neutral-300 text-text-secondary hover:border-accent-lemon hover:text-text-primary';
const CHIP_ACTIVE = 'border-accent-lemon bg-accent-lemon text-text-primary font-medium';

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
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-text-primary text-sm">{t('label')}</span>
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
