'use client';

import { Link, usePathname } from '@/lib/i18n/navigation';

type TFooterLinkProps = {
  href: string;
  className?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
};

const FooterLink = ({ href, className, target, rel, children }: TFooterLinkProps) => {
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === href) {
      e.preventDefault();
      window.location.href = window.location.href;
    }
  };

  return (
    <Link href={href} className={className} target={target} rel={rel} onClick={handleClick}>
      {children}
    </Link>
  );
};

export default FooterLink;
