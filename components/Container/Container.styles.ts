import type { TContainerSize } from './Container.types';

const SIZE_CLASS: Record<TContainerSize, string> = {
  default: 'container-page',
  narrow: 'mx-auto w-full max-w-[720px] px-4 md:px-8 lg:px-10',
  wide: 'mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-10 xl:px-16 2xl:px-20',
  fluid: 'w-full px-4 md:px-8 lg:px-10 xl:px-16 2xl:px-20',
  headerFooter: 'container-header-footer',
};

export { SIZE_CLASS };
