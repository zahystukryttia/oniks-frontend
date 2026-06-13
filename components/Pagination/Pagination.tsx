'use client';

import { useSearchParams } from 'next/navigation';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import { Link, usePathname } from '@/lib/i18n/navigation';
import { cn } from '@/utils/cn.util';

type TPaginationProps = {
  currentPage: number;
  pageCount: number;
};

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

const PAGE_BUTTON_BASE =
  'flex h-[45px] w-[45px] items-center justify-center rounded-full text-sm font-medium transition-colors';
const PAGE_BUTTON_INACTIVE = 'text-text-secondary hover:bg-neutral-100';
const PAGE_BUTTON_ACTIVE = 'bg-accent-lemon text-text-primary';
const ARROW_BUTTON_BASE =
  'flex h-[45px] w-[45px] items-center justify-center rounded-full transition-colors hover:bg-neutral-100 disabled:opacity-30 disabled:pointer-events-none';

const Pagination = ({ currentPage, pageCount }: TPaginationProps) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-[12px]">
      <Link
        href={buildPageUrl(pathname, searchParams, currentPage - 1)}
        aria-disabled={currentPage === 1}
        className={cn(ARROW_BUTTON_BASE, currentPage === 1 && 'pointer-events-none opacity-30')}
        aria-label="Previous page"
      >
        <ArrowIcon direction="left" />
      </Link>

      {pages.map((page) => (
        <Link
          key={page}
          href={buildPageUrl(pathname, searchParams, page)}
          className={cn(PAGE_BUTTON_BASE, page === currentPage ? PAGE_BUTTON_ACTIVE : PAGE_BUTTON_INACTIVE)}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </Link>
      ))}

      <Link
        href={buildPageUrl(pathname, searchParams, currentPage + 1)}
        aria-disabled={currentPage === pageCount}
        className={cn(ARROW_BUTTON_BASE, currentPage === pageCount && 'pointer-events-none opacity-30')}
        aria-label="Next page"
      >
        <ArrowIcon direction="right" />
      </Link>
    </div>
  );
};

export default Pagination;
