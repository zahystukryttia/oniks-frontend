const SPLIT_TEXT_CLASS = {
  root: 'py-[60px] border-t border-b flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16 lg:justify-between',
  title: 'shrink-0 text-[50px] font-bold leading-[1.4] lg:w-[40%]',
  body: 'max-w-158.75 text-[18px] leading-7.25 font-extralight',
} as const;

const SPLIT_TEXT_SURFACE_CLASS = {
  light: {
    border: 'border-black/10',
    title: 'text-text-primary',
    body: 'text-text-secondary',
  },
  dark: {
    border: 'border-white/10',
    title: 'text-text-inverse',
    body: 'text-text-inverse/70',
  },
} as const;

export { SPLIT_TEXT_CLASS, SPLIT_TEXT_SURFACE_CLASS };
