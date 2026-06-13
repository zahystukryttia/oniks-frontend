const FORM_CLASS = 'flex gap-[10px]';

const INPUT_WRAPPER_CLASS = 'relative flex-1';

const INPUT_BASE_CLASS = [
  'h-13 w-full rounded-[50px] border border-primary-main/20 bg-surface-page',
  'text-text-primary px-6 text-[15px] placeholder:text-[14px] placeholder:font-normal placeholder:text-primary-main/50',
  'focus:border-accent-lemon transition-colors outline-none focus:border',
].join(' ');

const CLEAR_BUTTON_CLASS =
  'text-text-secondary hover:text-text-primary absolute top-0 right-0 flex h-full w-12 cursor-pointer items-center justify-center transition-colors';

const SUBMIT_BUTTON_CLASS = [
  'bg-accent-lemon text-text-primary h-13 min-w-35 cursor-pointer rounded-full px-10 font-medium',
  'hover:bg-accent-lemon-hover active:bg-accent-lemon-pressed transition-colors',
  'focus-visible:ring-accent-lemon focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none',
].join(' ');

export { FORM_CLASS, INPUT_WRAPPER_CLASS, INPUT_BASE_CLASS, CLEAR_BUTTON_CLASS, SUBMIT_BUTTON_CLASS };
