'use client';

import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';

import { DURATION_COUNTER, EASE_OUT_QUART } from '@/lib/animations/motion.constants';

import type { TStatCounterProps } from './StatCounter.types';

const NUMERIC_PATTERN = /^(\D*)(\d[\d.,]*)(\D*)$/;

const StatCounter = ({ value, className, duration = DURATION_COUNTER }: TStatCounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  const match = value.match(NUMERIC_PATTERN);

  if (!match) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  const [, prefix, numericStr, suffix] = match;
  const target = parseFloat(numericStr.replace(/,/g, ''));

  if (!Number.isFinite(target)) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  const isInteger = Number.isInteger(target);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <AnimatedNumber target={target} duration={duration} isActive={isInView} isInteger={isInteger} />
      {suffix}
    </span>
  );
};

type TAnimatedNumberProps = {
  target: number;
  duration: number;
  isActive: boolean;
  isInteger: boolean;
};

const AnimatedNumber = ({ target, duration, isActive, isInteger }: TAnimatedNumberProps) => {
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) =>
    isInteger ? Math.round(latest).toLocaleString() : latest.toFixed(1)
  );

  useEffect(() => {
    if (!isActive) {
      return;
    }
    const controls = animate(count, target, { duration, ease: EASE_OUT_QUART });
    return () => controls.stop();
  }, [count, target, duration, isActive]);

  return <motion.span>{display}</motion.span>;
};

export default StatCounter;
