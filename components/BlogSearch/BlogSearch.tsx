'use client';

import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useCallback, useRef, useState } from 'react';

import { usePathname, useRouter } from '@/lib/i18n/navigation';

import {
  CLEAR_BUTTON_CLASS,
  FORM_CLASS,
  INPUT_BASE_CLASS,
  INPUT_WRAPPER_CLASS,
  SUBMIT_BUTTON_CLASS,
} from './BlogSearch.styles';
import type { TBlogSearchProps } from './BlogSearch.types';

const BlogSearch = ({ defaultValue }: TBlogSearchProps) => {
  const t = useTranslations('blog.search');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const [hasValue, setHasValue] = useState(!!defaultValue);

  const navigate = useCallback(
    (q: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (q) params.set('q', q);
      else params.delete('q');
      params.delete('page');
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      navigate(inputRef.current?.value.trim() ?? '');
    },
    [navigate]
  );

  const handleClear = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
    setHasValue(false);
    navigate('');
  }, [navigate]);

  return (
    <form onSubmit={handleSubmit} className={FORM_CLASS}>
      <div className={INPUT_WRAPPER_CLASS}>
        <input
          ref={inputRef}
          name="q"
          type="text"
          defaultValue={defaultValue}
          placeholder={t('placeholder')}
          onChange={(e) => setHasValue(e.target.value.length > 0)}
          className={`${INPUT_BASE_CLASS} ${hasValue ? 'pr-12' : 'pr-6'}`}
        />
        {hasValue && (
          <button type="button" onClick={handleClear} aria-label="Clear search" className={CLEAR_BUTTON_CLASS}>
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4L4 12M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
      <button type="submit" className={SUBMIT_BUTTON_CLASS}>
        {t('button')}
      </button>
    </form>
  );
};

export default BlogSearch;
