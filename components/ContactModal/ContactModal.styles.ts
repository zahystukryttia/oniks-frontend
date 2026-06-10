const OVERLAY_CLASS =
  'fixed inset-0 z-50 bg-black/80 ' +
  'data-[state=open]:animate-in data-[state=open]:fade-in-0 ' +
  'data-[state=closed]:animate-out data-[state=closed]:fade-out-0';

const CONTENT_CLASS =
  'fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 md:p-6 ' +
  'focus-visible:outline-none ' +
  'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 ' +
  'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95';

const DIALOG_INNER_CLASS =
  'relative my-auto flex flex-col gap-5 w-full max-w-2xl [border-radius:var(--radius-lg)] bg-white p-8 shadow-xl md:p-10';

const CLOSE_BTN_CLASS =
  'text-text-primary focus-visible:ring-accent-lemon absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:outline-none';

const TITLE_CLASS = 'font-display font-bold leading-[1.4] tracking-[0] text-[26px] md:text-[38px] pr-10';

const DESCRIPTION_CLASS = 'text-[18px] font-[200] leading-[1.6]';

export { OVERLAY_CLASS, CONTENT_CLASS, DIALOG_INNER_CLASS, CLOSE_BTN_CLASS, TITLE_CLASS, DESCRIPTION_CLASS };
