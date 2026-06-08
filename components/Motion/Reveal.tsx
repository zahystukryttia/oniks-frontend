'use client';

import { motion } from 'framer-motion';

import { FADE_IN_UP, VIEWPORT_DEFAULTS } from '@/lib/animations/motion.constants';

import type { TRevealProps } from './Reveal.types';

const Reveal = ({ children, variants = FADE_IN_UP, as = 'div', className, amount, delay }: TRevealProps) => {
  const MotionTag = motion[as as keyof typeof motion] as typeof motion.div;

  const viewport = amount !== undefined ? { ...VIEWPORT_DEFAULTS, amount } : VIEWPORT_DEFAULTS;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      transition={delay !== undefined ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
