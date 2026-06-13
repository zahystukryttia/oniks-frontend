'use client';

import { useTranslations } from 'next-intl';
import { useCallback } from 'react';

import { useRouter, usePathname } from '@/lib/i18n/navigation';

type TBlogSearchProps = {
  defaultValue?: string;
};

const BlogSearch = ({ defaultValue }: TBlogSearchProps) => {
  const t = useTranslations('blog.search');
  const router = useRouter();
  const pathname = usePathname();

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const q = (form.elements.namedItem('q') as HTMLInputElement).value.trim();
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ''}`);
    },
    [router, pathname]
  );

  return (
    <form onSubmit={handleSubmit} className="flex gap-[10px]">
      <input
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={t('placeholder')}
        className={[
          'h-[52px] flex-1 rounded-full border border-neutral-200 bg-[#ffffff]',
          'text-text-primary placeholder:text-text-secondary px-6 text-[15px]',
          'focus:border-accent-lemon transition-colors outline-none',
        ].join(' ')}
      />
      <button
        type="submit"
        className={[
          'bg-accent-lemon text-text-primary h-[52px] min-w-[140px] rounded-full px-10 font-medium',
          'hover:bg-accent-lemon-hover active:bg-accent-lemon-pressed transition-colors',
          'focus-visible:ring-accent-lemon focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
        ].join(' ')}
      >
        {t('button')}
      </button>
    </form>
  );
};

export default BlogSearch;
