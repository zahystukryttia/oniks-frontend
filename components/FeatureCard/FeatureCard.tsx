import Image from 'next/image';

import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { cn } from '@/utils/cn.util';

import {
  DEFAULT_ICON_DIMENSION,
  FEATURE_CARD_ALIGNMENT,
  FEATURE_CARD_ICON_SIZE,
  FEATURE_CARD_TYPOGRAPHY,
  FEATURE_CARD_VARIANT,
} from './FeatureCard.constants';
import {
  ALIGNMENT_CLASS,
  ICON_SIZE_CLASS,
  MEDALLION_CLASS,
  TEXT_COLOR_CLASS,
  TILE_BASE_CLASS,
  TILE_SURFACE_CLASS,
  TYPOGRAPHY_CLASS,
} from './FeatureCard.styles';
import type {
  TFeatureCardAlignment,
  TFeatureCardIconSize,
  TFeatureCardProps,
  TFeatureCardTypography,
  TFeatureCardVariant,
} from './FeatureCard.types';

const FeatureCard = ({
  item,
  variant = FEATURE_CARD_VARIANT.Tile,
  alignment = FEATURE_CARD_ALIGNMENT.Center,
  iconSize = FEATURE_CARD_ICON_SIZE.Lg,
  typographyVariant = FEATURE_CARD_TYPOGRAPHY.Compact,
  isDark = false,
}: TFeatureCardProps) => {
  const { description, icon, title } = item;
  const alignmentStyles = ALIGNMENT_CLASS[alignment];

  if (variant === FEATURE_CARD_VARIANT.Medallion) {
    return (
      <article className={cn(MEDALLION_CLASS.root, alignmentStyles.root)}>
        {icon && (
          <div className={MEDALLION_CLASS.iconWrapper}>
            <Image
              src={resolveStrapiMediaUrl(icon.url)!}
              alt=""
              width={icon.width ?? DEFAULT_ICON_DIMENSION}
              height={icon.height ?? DEFAULT_ICON_DIMENSION}
              className={MEDALLION_CLASS.icon}
              aria-hidden="true"
            />
          </div>
        )}
        <div className={cn(MEDALLION_CLASS.textWrapper, alignmentStyles.textWrapper)}>
          <h3 className={MEDALLION_CLASS.title}>{title}</h3>
          {description && <p className={MEDALLION_CLASS.description}>{description}</p>}
        </div>
      </article>
    );
  }

  const surface = isDark ? 'dark' : 'light';
  const typography = TYPOGRAPHY_CLASS[typographyVariant];
  const textColor = TEXT_COLOR_CLASS[surface];

  return (
    <article className={cn(TILE_BASE_CLASS.root, TILE_SURFACE_CLASS[surface], alignmentStyles.root)}>
      {icon && (
        <div
          className={cn(
            isDark ? TILE_BASE_CLASS.iconWrapperDark : TILE_BASE_CLASS.iconWrapper,
            ICON_SIZE_CLASS[iconSize]
          )}
        >
          <Image
            src={resolveStrapiMediaUrl(icon.url)!}
            alt=""
            width={icon.width ?? DEFAULT_ICON_DIMENSION}
            height={icon.height ?? DEFAULT_ICON_DIMENSION}
            className={TILE_BASE_CLASS.icon}
            aria-hidden="true"
          />
        </div>
      )}
      <div className={cn(TILE_BASE_CLASS.textWrapper, alignmentStyles.textWrapper)}>
        <h3 className={cn(typography.title, textColor.title)}>{title}</h3>
        {description && <p className={cn(typography.description, textColor.description)}>{description}</p>}
      </div>
    </article>
  );
};

export default FeatureCard;
