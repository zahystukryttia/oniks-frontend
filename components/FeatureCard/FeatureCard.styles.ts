import type { TFeatureCardAlignment, TFeatureCardIconSize, TFeatureCardTypography } from './FeatureCard.types';

const MEDALLION_CLASS = {
  root: 'flex flex-col gap-6',
  iconWrapper:
    'flex h-40 w-40 items-center justify-center overflow-hidden rounded-full border-[0.56px] border-[#1A1A1A]/10 bg-gradient-card shadow-sm',
  icon: '',
  textWrapper: 'flex flex-col gap-2',
  title: 'text-text-primary text-[20px] leading-7.5 font-bold',
  description: 'text-text-secondary leading-6.5 font-extralight',
} as const;

const TILE_BASE_CLASS = {
  root: 'flex h-full flex-col gap-6 rounded-3xl p-6 md:p-8',
  iconWrapper: 'flex items-center justify-center rounded-full bg-accent-lemon/15',
  iconWrapperDark: 'flex items-center justify-center rounded-full bg-transparent border border-[#ffbb27]',
  icon: 'object-contain',
  textWrapper: 'flex flex-col gap-4',
} as const;

const TILE_SURFACE_CLASS = {
  light: 'bg-gradient-card border-[0.56px] border-[#1A1A1A]/10',
  dark: 'bg-gradient-card-dark border-[0.56px] border-white/10',
} as const;

const ICON_SIZE_CLASS: Record<TFeatureCardIconSize, string> = {
  sm: 'h-[45px] w-[45px]',
  lg: 'h-[75px] w-[75px]',
} as const;

const TYPOGRAPHY_CLASS: Record<TFeatureCardTypography, { title: string; description: string }> = {
  compact: {
    title: 'text-[24px] leading-[34px] font-bold',
    description: 'text-[14px] leading-[20px] font-extralight',
  },
  large: {
    title: 'text-[28px] leading-[36px] xl:text-[30px] xl:leading-[40px] font-bold break-all',
    description: 'text-[18px] leading-[28px] font-extralight',
  },
} as const;

const TEXT_COLOR_CLASS = {
  light: { title: 'text-text-primary', description: 'text-text-secondary' },
  dark: { title: 'text-text-inverse', description: 'text-text-inverse/70' },
} as const;

const ALIGNMENT_CLASS: Record<TFeatureCardAlignment, { root: string; textWrapper: string }> = {
  center: {
    root: 'items-center',
    textWrapper: 'text-center',
  },
  left: {
    root: 'items-start',
    textWrapper: 'text-left',
  },
} as const;

export {
  MEDALLION_CLASS,
  TILE_BASE_CLASS,
  TILE_SURFACE_CLASS,
  ICON_SIZE_CLASS,
  TYPOGRAPHY_CLASS,
  TEXT_COLOR_CLASS,
  ALIGNMENT_CLASS,
};
