import type { TBackgroundVariantClassMap, TPaddingScaleClassMap } from './SectionWrapper.types';

const BACKGROUND_CLASS: TBackgroundVariantClassMap = {
  white: 'bg-surface-page',
  gray: 'bg-surface-muted',
  dark: 'bg-gradient-dark text-text-inverse',
  darkGray: 'bg-gradient-dark-gray',
  whiteToGray: 'bg-gradient-white-to-gray',
  grayToWhite: 'bg-gradient-gray-to-white',
};

const PADDING_TOP_CLASS: TPaddingScaleClassMap = {
  none: 'pt-0',
  sm: 'pt-8 md:pt-12',
  md: 'pt-12 md:pt-20',
  lg: 'pt-20 md:pt-32',
};

const PADDING_BOTTOM_CLASS: TPaddingScaleClassMap = {
  none: 'pb-0',
  sm: 'pb-8 md:pb-12',
  md: 'pb-12 md:pb-20',
  lg: 'pb-20 md:pb-32',
};

export { BACKGROUND_CLASS, PADDING_TOP_CLASS, PADDING_BOTTOM_CLASS };
