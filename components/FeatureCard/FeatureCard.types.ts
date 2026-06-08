import type { TStrapiFeatureItem } from '@/models/section.model';
import type { TValueOf } from '@/types/utility.type';

import type {
  FEATURE_CARD_ALIGNMENT,
  FEATURE_CARD_ICON_SIZE,
  FEATURE_CARD_TYPOGRAPHY,
  FEATURE_CARD_VARIANT,
} from './FeatureCard.constants';

type TFeatureCardVariant = TValueOf<typeof FEATURE_CARD_VARIANT>;

type TFeatureCardAlignment = TValueOf<typeof FEATURE_CARD_ALIGNMENT>;

type TFeatureCardIconSize = TValueOf<typeof FEATURE_CARD_ICON_SIZE>;

type TFeatureCardTypography = TValueOf<typeof FEATURE_CARD_TYPOGRAPHY>;

type TFeatureCardProps = {
  item: TStrapiFeatureItem;
  variant?: TFeatureCardVariant;
  alignment?: TFeatureCardAlignment;
  iconSize?: TFeatureCardIconSize;
  typographyVariant?: TFeatureCardTypography;
  isDark?: boolean;
};

export type {
  TFeatureCardVariant,
  TFeatureCardAlignment,
  TFeatureCardIconSize,
  TFeatureCardTypography,
  TFeatureCardProps,
};
