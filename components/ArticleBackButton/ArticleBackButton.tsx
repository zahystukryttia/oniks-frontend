'use client';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import { useRouter } from '@/lib/i18n/navigation';

type TArticleBackButtonProps = {
  label: string;
  fallback: string;
};

const ArticleBackButton = ({ label, fallback }: TArticleBackButtonProps) => {
  const router = useRouter();

  const handleClick = () => {
    try {
      const referrer = document.referrer;
      if (referrer) {
        const referrerPath = new URL(referrer).pathname;
        const isFromBlogListing = /\/blog\/?$/.test(referrerPath);
        if (isFromBlogListing) {
          router.back();
          return;
        }
      }
    } catch {}
    router.push(fallback);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="text-text-secondary hover:text-text-primary inline-flex cursor-pointer items-center gap-2 text-sm transition-colors"
    >
      <ArrowIcon direction="left" className="shrink-0" />
      {label}
    </button>
  );
};

export default ArticleBackButton;
