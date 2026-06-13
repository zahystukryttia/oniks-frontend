const CARD_CLASS =
  'group flex flex-col rounded-2xl border border-neutral-200 bg-white overflow-hidden ' +
  'transition-all duration-200 hover:shadow-lg hover:border-neutral-300 cursor-pointer';

const IMAGE_WRAPPER_CLASS = 'relative w-full aspect-[16/9] overflow-hidden bg-neutral-100 shrink-0';

const CONTENT_CLASS = 'flex flex-col flex-1 gap-3 p-5';

const TAGS_CLASS = 'flex flex-wrap gap-2';

const TITLE_CLASS = 'text-[18px] font-bold leading-[1.35] text-text-primary line-clamp-3';

const EXCERPT_CLASS = 'text-[14px] leading-[1.65] text-text-secondary line-clamp-4 flex-1';

const FOOTER_CLASS = 'mt-auto pt-3 border-t border-neutral-100';

const READ_MORE_CLASS =
  'inline-flex items-center gap-2 text-[14px] font-semibold text-text-primary ' +
  'transition-colors duration-200 group-hover:text-accent-lemon';

export {
  CARD_CLASS,
  IMAGE_WRAPPER_CLASS,
  CONTENT_CLASS,
  TAGS_CLASS,
  TITLE_CLASS,
  EXCERPT_CLASS,
  FOOTER_CLASS,
  READ_MORE_CLASS,
};
