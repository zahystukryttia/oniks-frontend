import type { PropsWithChildren } from 'react';

import type { TStrapiBlockOptions } from '@/models/section.model';
import type { TNullable } from '@/types/utility.type';
import { cn } from '@/utils/cn.util';

import { DEFAULT_BACKGROUND_VARIANT, DEFAULT_PADDING_BOTTOM, DEFAULT_PADDING_TOP } from './SectionWrapper.constants';
import { BACKGROUND_CLASS, PADDING_BOTTOM_CLASS, PADDING_TOP_CLASS } from './SectionWrapper.styles';

type TSectionWrapperProps = PropsWithChildren<{
  options?: TNullable<TStrapiBlockOptions>;
  className?: string;
}>;

const SectionWrapper = ({ children, className, options = null }: TSectionWrapperProps) => {
  if (options?.isHidden) {
    return null;
  }

  const backgroundClass = BACKGROUND_CLASS[options?.backgroundVariant ?? DEFAULT_BACKGROUND_VARIANT];
  const paddingTopClass = PADDING_TOP_CLASS[options?.paddingTop ?? DEFAULT_PADDING_TOP];
  const paddingBottomClass = PADDING_BOTTOM_CLASS[options?.paddingBottom ?? DEFAULT_PADDING_BOTTOM];

  return (
    <section className={cn('w-full', backgroundClass, paddingTopClass, paddingBottomClass, className)}>
      {children}
    </section>
  );
};

export default SectionWrapper;
