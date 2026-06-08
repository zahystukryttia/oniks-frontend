import type { Variants } from 'framer-motion';

const EASE_OUT_QUART: [number, number, number, number] = [0.22, 1, 0.36, 1];

const DURATION_FAST = 0.5;
const DURATION_BASE = 1.0;
const DURATION_SLOW = 1.4;

const DURATION_COUNTER = 2.2;

const VIEWPORT_DEFAULTS = { once: true, amount: 0.35 } as const;

const FADE_IN_UP: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION_BASE, ease: EASE_OUT_QUART },
  },
};

const FADE_IN: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: DURATION_BASE, ease: EASE_OUT_QUART },
  },
};

const FADE_IN_UP_SUBTLE: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION_SLOW, ease: EASE_OUT_QUART },
  },
};

const STAGGER_CONTAINER: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION_FAST, ease: EASE_OUT_QUART },
  },
};

export {
  EASE_OUT_QUART,
  DURATION_FAST,
  DURATION_BASE,
  DURATION_SLOW,
  DURATION_COUNTER,
  VIEWPORT_DEFAULTS,
  FADE_IN,
  FADE_IN_UP,
  FADE_IN_UP_SUBTLE,
  STAGGER_CONTAINER,
  STAGGER_ITEM,
};
