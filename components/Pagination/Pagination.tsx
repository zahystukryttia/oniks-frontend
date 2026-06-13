'use client';

import { useSearchParams } from 'next/navigation';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import { usePathname, useRouter } from '@/lib/i18n/navigation';
import { cn } from '@/utils/cn.util';

import {
  ARROW_BUTTON_BASE,
  ARROW_BUTTON_DISABLED,
  ELLIPSIS_CLASS,
  PAGE_BUTTON_ACTIVE,
  PAGE_BUTTON_BASE,
  PAGE_BUTTON_INACTIVE,
} from './Pagination.styles';
import type { TPaginationProps } from './Pagination.types';

const SECTION_ID = 'blog-articles';
const ELLIPSIS = '...' as const;

const buildPageUrl = (pathname: string, searchParams: URLSearchParams, page: number) => {
  const params = new URLSearchParams(searchParams.toString());
  if (page === 1) {
    params.delete('page');
  } else {
    params.set('page', String(page));
  }
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
};

const getPageItems = (currentPage: number, pageCount: number): (number | typeof ELLIPSIS)[] => {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, i) => i + 1);

  const delta = 1;
  const left = Math.max(2, currentPage - delta);
  const right = Math.min(pageCount - 1, currentPage + delta);

  const items: (number | typeof ELLIPSIS)[] = [1];

  if (left > 2) items.push(ELLIPSIS);
  for (let i = left; i <= right; i++) items.push(i);
  if (right < pageCount - 1) items.push(ELLIPSIS);

  items.push(pageCount);
  return items;
};

const Pagination = ({ currentPage, pageCount }: TPaginationProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const navigate = (page: number) => {
    const url = buildPageUrl(pathname, searchParams, page);
    document.getElementById(SECTION_ID)?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => router.push(url, { scroll: false }), 300);
  };

  const items = getPageItems(currentPage, pageCount);

  return (
    <div className="flex items-center justify-between gap-4">
      <button
        onClick={() => navigate(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={cn(ARROW_BUTTON_BASE, currentPage === 1 && ARROW_BUTTON_DISABLED)}
      >
        <ArrowIcon direction="left" />
      </button>

      <div className="flex items-center gap-3">
        {items.map((item, index) =>
          item === ELLIPSIS ? (
            <span key={`ellipsis-${index}`} className={ELLIPSIS_CLASS}>
              {ELLIPSIS}
            </span>
          ) : (
            <button
              key={item}
              onClick={() => navigate(item)}
              disabled={item === currentPage}
              aria-current={item === currentPage ? 'page' : undefined}
              className={cn(PAGE_BUTTON_BASE, item === currentPage ? PAGE_BUTTON_ACTIVE : PAGE_BUTTON_INACTIVE)}
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        onClick={() => navigate(currentPage + 1)}
        disabled={currentPage === pageCount}
        aria-label="Next page"
        className={cn(ARROW_BUTTON_BASE, currentPage === pageCount && ARROW_BUTTON_DISABLED)}
      >
        <ArrowIcon direction="right" />
      </button>
    </div>
  );
};

export default Pagination;
