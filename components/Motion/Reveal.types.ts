import type { Variants } from 'framer-motion';
import type { ElementType, ReactNode } from 'react';

type TRevealProps = {
  children: ReactNode;
  variants?: Variants;
  as?: ElementType;
  className?: string;
  amount?: number;
  delay?: number;
};

export type { TRevealProps };
