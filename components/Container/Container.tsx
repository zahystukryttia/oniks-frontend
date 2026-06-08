import type { HTMLAttributes, PropsWithChildren } from 'react';

import { cn } from '@/utils/cn.util';

import { CONTAINER_SIZE } from './Container.constants';
import { SIZE_CLASS } from './Container.styles';
import type { TContainerSize } from './Container.types';

type TContainerProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>> & {
  size?: TContainerSize;
};

const Container = ({ children, className, size = CONTAINER_SIZE.Default, ...rest }: TContainerProps) => {
  return (
    <div className={cn(SIZE_CLASS[size], className)} {...rest}>
      {children}
    </div>
  );
};

export default Container;
