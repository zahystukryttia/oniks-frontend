const PAGE_BUTTON_BASE =
  'flex h-[45px] w-[45px] items-center justify-center rounded-[50px] border border-primary-main text-sm font-medium transition-colors cursor-pointer';

const PAGE_BUTTON_INACTIVE = 'text-text-primary hover:border-accent-lemon';

const PAGE_BUTTON_ACTIVE = 'border-primary-main bg-accent-lemon text-text-primary';

const ARROW_BUTTON_BASE =
  'flex h-[45px] w-[45px] shrink-0 items-center justify-center rounded-full bg-primary-main text-text-inverse transition-colors hover:bg-primary-hover cursor-pointer';

const ARROW_BUTTON_DISABLED = 'opacity-30 pointer-events-none';

const ELLIPSIS_CLASS = 'flex h-[45px] w-[45px] items-center justify-center text-sm text-text-secondary select-none';

export {
  PAGE_BUTTON_BASE,
  PAGE_BUTTON_INACTIVE,
  PAGE_BUTTON_ACTIVE,
  ARROW_BUTTON_BASE,
  ARROW_BUTTON_DISABLED,
  ELLIPSIS_CLASS,
};
