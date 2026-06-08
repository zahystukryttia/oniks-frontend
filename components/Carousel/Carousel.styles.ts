const ROOT_CLASS = 'relative w-full lg:px-[65px]';

const SWIPER_CLASS = 'w-full';

const ARROW_BUTTON_BASE_CLASS =
  'hidden lg:flex absolute top-1/2 z-10 -translate-y-1/2 cursor-pointer ' +
  'h-[45px] w-[45px] items-center justify-center rounded-full ' +
  'border border-neutral-300 bg-primary-main text-surface-page shadow-md transition-colors ' +
  'hover:bg-primary-hover active:primary-pressed ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon focus-visible:ring-offset-2 ' +
  'aria-[disabled=true]:opacity-40 aria-[disabled=true]:pointer-events-none';

const ARROW_PREV_CLASS = 'left-0';
const ARROW_NEXT_CLASS = 'right-0';

const BOTTOM_CONTROLS_CLASS = 'mt-8 flex items-center justify-between lg:justify-center';

const MOBILE_ARROW_BUTTON_CLASS =
  'lg:hidden flex h-[45px] w-[45px] items-center justify-center rounded-full cursor-pointer ' +
  'border border-neutral-300 bg-primary-main text-surface-page transition-colors ' +
  'hover:bg-primary-hover active:primary-pressed ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon focus-visible:ring-offset-2';

const PAGINATION_CLASS =
  'flex items-center justify-center gap-2.5 ' +
  '[&_.carousel-bullet]:size-2.5 ' +
  '[&_.carousel-bullet]:cursor-pointer ' +
  '[&_.carousel-bullet]:rounded-full ' +
  '[&_.carousel-bullet]:bg-neutral-400 ' +
  '[&_.carousel-bullet]:transition-all ' +
  '[&_.carousel-bullet]:duration-200 ' +
  '[&_.carousel-bullet:hover]:bg-neutral-400 ' +
  '[&_.carousel-bullet--active]:bg-accent-lemon';

export {
  ROOT_CLASS,
  SWIPER_CLASS,
  ARROW_BUTTON_BASE_CLASS,
  ARROW_PREV_CLASS,
  ARROW_NEXT_CLASS,
  BOTTOM_CONTROLS_CLASS,
  MOBILE_ARROW_BUTTON_CLASS,
  PAGINATION_CLASS,
};
