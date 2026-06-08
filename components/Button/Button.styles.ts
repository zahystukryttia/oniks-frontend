import type { TButtonSize, TButtonVariant } from './Button.types';

const BASE_CLASS =
  'flex shrink-0 h-[52px] items-center justify-center rounded-full font-medium transition-colors cursor-pointer ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed';

const VARIANT_CLASS: Record<TButtonVariant, string> = {
  primary:
    'bg-primary-main text-text-inverse hover:bg-primary-hover active:bg-primary-pressed' +
    'disabled:bg-neutral-300 disabled:text-neutral-400',
  secondary:
    'bg-transparent text-text-primary border border-primary-main ' +
    'hover:bg-accent-lemon ' +
    'active:bg-accent-lemon-pressed ' +
    'disabled:bg-neutral-200 disabled:text-neutral-400 disabled:border-transparent',
  ghost: 'bg-transparent text-text-primary hover:bg-neutral-200 active:bg-neutral-300 disabled:text-neutral-400',
  link: 'bg-transparent text-text-primary underline-offset-4 hover:underline disabled:text-neutral-400',
};

const SIZE_CLASS: Record<TButtonSize, string> = {
  md: 'text-button px-8 py-3 min-w-[203px] text-sm leading-[19px] font-normal',
  lg: 'text-button px-8 py-3 md:py-4 min-w-[250px]',
};

const BUTTON_ON_DARK_PRIMARY_CLASS =
  'bg-accent-lemon! text-text-primary! hover:bg-accent-lemon-hover! active:bg-accent-lemon-pressed!';

const BUTTON_ON_DARK_SECONDARY_CLASS =
  'bg-transparent! text-neutral-100! border-neutral-100! ' +
  'hover:bg-transparent! hover:text-accent-lemon! hover:border-accent-lemon!';

export { BASE_CLASS, VARIANT_CLASS, SIZE_CLASS, BUTTON_ON_DARK_PRIMARY_CLASS, BUTTON_ON_DARK_SECONDARY_CLASS };
