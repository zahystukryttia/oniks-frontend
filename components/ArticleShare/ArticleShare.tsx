'use client';

import { useTranslations } from 'next-intl';

import { usePathname } from '@/lib/i18n/navigation';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? '';

const ArticleShare = () => {
  const t = useTranslations('blog.article');
  const pathname = usePathname();
  const url = `${BASE_URL}${pathname}`;
  const encoded = encodeURIComponent(url);

  const links = [
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}`,
      bg: '#1877f2',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#fb)">
            <path
              d="M20 10.0608C20 4.53829 15.5225 0.060791 10 0.060791C4.4775 0.060791 0 4.53829 0 10.0608C0 15.0525 3.65667 19.1891 8.4375 19.9391V12.9516H5.89833V10.06H8.4375V7.85829C8.4375 5.35246 9.93083 3.96746 12.215 3.96746C13.3083 3.96746 14.4533 4.16329 14.4533 4.16329V6.62412H13.1917C11.9492 6.62412 11.5617 7.39496 11.5617 8.18579V10.0608H14.335L13.8917 12.9525H11.5617V19.94C16.3433 19.1891 20 15.0516 20 10.0608Z"
              fill="white"
            />
          </g>
          <defs>
            <clipPath id="fb">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
    },
    {
      label: 'Twitter',
      href: `https://twitter.com/intent/tweet?url=${encoded}`,
      bg: '#1da1f2',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#tw)">
            <path
              d="M19.9608 3.80832C19.2121 4.138 18.4188 4.35561 17.6067 4.45416C18.4618 3.9402 19.102 3.1342 19.4092 2.18499C18.6167 2.64749 17.7383 2.98416 16.8033 3.17166C16.1865 2.51202 15.3691 2.07451 14.478 1.92708C13.587 1.77964 12.6722 1.93053 11.8758 2.35632C11.0793 2.7821 10.4457 3.45895 10.0734 4.28176C9.70104 5.10457 9.6108 6.0273 9.81667 6.90666C6.40833 6.74582 3.38917 5.10832 1.36667 2.63499C0.998995 3.25984 0.80722 3.97251 0.811667 4.69749C0.811667 6.12249 1.53667 7.37499 2.635 8.11082C1.98405 8.0901 1.34748 7.9141 0.778333 7.59749V7.64749C0.777964 8.59448 1.10522 9.51244 1.70459 10.2456C2.30395 10.9788 3.13851 11.4821 4.06667 11.67C3.46525 11.8311 2.83534 11.8553 2.22333 11.7408C2.48677 12.5558 2.99805 13.2683 3.68585 13.7787C4.37364 14.2892 5.20363 14.5722 6.06 14.5883C4.60961 15.7266 2.81873 16.3444 0.975 16.3425C0.65 16.3425 0.325833 16.3233 0 16.2867C1.87976 17.4903 4.06543 18.1292 6.2975 18.1275C13.8417 18.1275 17.9625 11.8808 17.9625 6.47332C17.9625 6.29832 17.9625 6.12332 17.95 5.94832C18.755 5.36904 19.4494 4.64984 20 3.82499L19.9608 3.80832Z"
              fill="white"
            />
          </g>
          <defs>
            <clipPath id="tw">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
    },
    {
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encoded}`,
      bg: '#0088cc',
      icon: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clipPath="url(#tg)">
            <path
              d="M9.95333 2.72223e-05C7.30926 0.0123664 4.7777 1.07138 2.91241 2.94541C1.04713 4.81944 -2.87909e-05 7.35593 5.93696e-10 10C5.937e-10 12.6522 1.05357 15.1957 2.92893 17.0711C4.8043 18.9465 7.34784 20 10 20C12.6522 20 15.1957 18.9465 17.0711 17.0711C18.9464 15.1957 20 12.6522 20 10C20 7.34786 18.9464 4.80432 17.0711 2.92896C15.1957 1.0536 12.6522 2.72223e-05 10 2.72223e-05C9.98444 -9.07409e-06 9.96889 -9.07409e-06 9.95333 2.72223e-05ZM14.0883 6.02003C14.1717 6.01836 14.3558 6.03919 14.4758 6.13669C14.5556 6.20594 14.6064 6.30259 14.6183 6.40753C14.6317 6.48503 14.6483 6.66253 14.635 6.80086C14.485 8.38253 13.8333 12.2192 13.5017 13.99C13.3617 14.74 13.0858 14.9909 12.8183 15.015C12.2383 15.0692 11.7975 14.6317 11.235 14.2634C10.355 13.6859 9.8575 13.3267 9.00333 12.7634C8.01583 12.1134 8.65583 11.755 9.21833 11.1717C9.36583 11.0184 11.9242 8.69086 11.9742 8.48003C11.98 8.45336 11.9858 8.35503 11.9275 8.30336C11.8692 8.25169 11.7825 8.26919 11.72 8.28336C11.6317 8.30336 10.2258 9.23336 7.5025 11.0709C7.1025 11.3459 6.74167 11.4792 6.4175 11.4709C6.06083 11.4642 5.37417 11.27 4.86333 11.1042C4.23667 10.9 3.73917 10.7925 3.7825 10.4467C3.805 10.2667 4.05333 10.0825 4.52667 9.89419C7.44167 8.62419 9.385 7.78669 10.3583 7.38253C13.135 6.22753 13.7125 6.02669 14.0883 6.02003Z"
              fill="white"
            />
          </g>
          <defs>
            <clipPath id="tg">
              <rect width="20" height="20" fill="white" />
            </clipPath>
          </defs>
        </svg>
      ),
    },
  ];

  return (
    <div className="flex items-center justify-between border-t py-8" style={{ borderColor: 'rgba(26, 26, 26, 0.1)' }}>
      <span className="font-heading text-[16px] leading-normal font-bold text-[#2d2624]">{t('share')}</span>
      <div className="flex items-center gap-3">
        {links.map(({ label, href, bg, icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            style={{ backgroundColor: bg }}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-opacity hover:opacity-85"
          >
            {icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ArticleShare;
