const FEATURE_CARD_VARIANT = {
  Tile: 'tile',
  Medallion: 'medallion',
} as const;

const FEATURE_CARD_ALIGNMENT = {
  Center: 'center',
  Left: 'left',
} as const;

const FEATURE_CARD_ICON_SIZE = {
  Sm: 'sm',
  Lg: 'lg',
} as const;

const FEATURE_CARD_TYPOGRAPHY = {
  Compact: 'compact',
  Large: 'large',
} as const;

const DEFAULT_ICON_DIMENSION = 32;

export {
  FEATURE_CARD_VARIANT,
  FEATURE_CARD_ALIGNMENT,
  FEATURE_CARD_ICON_SIZE,
  FEATURE_CARD_TYPOGRAPHY,
  DEFAULT_ICON_DIMENSION,
};
