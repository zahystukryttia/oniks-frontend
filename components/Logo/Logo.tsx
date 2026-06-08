import Image from 'next/image';

import { Link } from '@/lib/i18n/navigation';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { cn } from '@/utils/cn.util';

import { LOGO_FALLBACK_DIMENSION, LOGO_VARIANT } from './Logo.constants';
import { ICON_CLASS, ROOT_CLASS, WORDMARK_CLASS } from './Logo.styles';
import type { TLogoProps, TLogoVariant } from './Logo.types';

const renderWordmark = (text: string) => {
  const words = text.split(/\s+/).filter(Boolean);

  if (words.length <= 1) {
    return text;
  }

  const mid = Math.ceil(words.length / 2);

  return (
    <>
      {words.slice(0, mid).join(' ')}
      <br />
      {words.slice(mid).join(' ')}
    </>
  );
};

const Logo = ({ brandLogo, className, priority = false, variant = LOGO_VARIANT.Default }: TLogoProps) => {
  const useDarkIcon = variant === LOGO_VARIANT.Dark && brandLogo.iconDark !== null;
  const iconSource = useDarkIcon ? brandLogo.iconDark! : brandLogo.icon;

  if (!iconSource?.url) return null;

  return (
    <Link href={brandLogo.href} className={cn(ROOT_CLASS, className)}>
      <Image
        src={resolveStrapiMediaUrl(iconSource.url)!}
        alt={brandLogo.alt}
        width={iconSource.width ?? LOGO_FALLBACK_DIMENSION}
        height={iconSource.height ?? LOGO_FALLBACK_DIMENSION}
        className={ICON_CLASS}
        priority={priority}
      />
      <span className={WORDMARK_CLASS}>{renderWordmark(brandLogo.wordmark)}</span>
    </Link>
  );
};

export default Logo;
