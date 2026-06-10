const OVERLAY_CLASS =
  'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/80';

const CONTENT_CLASS =
  'fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto p-4 md:p-6 ' +
  'focus-visible:outline-none ' +
  'data-[state=open]:animate-in data-[state=closed]:animate-out ' +
  'data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 ' +
  'data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95';

const DIALOG_INNER_CLASS =
  'relative my-auto flex w-full max-w-[92vw] flex-col gap-4 [border-radius:var(--radius-lg)] bg-white p-10 shadow-xl xl:max-w-7xl';

const CLOSE_BTN_CLASS =
  'text-text-primary focus-visible:ring-accent-lemon absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:outline-none';

const NAV_BTN_CLASS =
  'hidden h-[25px] w-[25px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-primary-main)] text-white transition-colors hover:bg-[var(--color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon md:flex';

const META_WRAPPER_CLASS = 'flex flex-col gap-2 pr-10';

const META_TAGS_CLASS = 'flex flex-wrap gap-1.5';

const TAG_CLASS = 'text-text-secondary rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium';

const META_TITLE_CLASS = 'text-text-primary text-base leading-snug font-semibold';

const MEDIA_WRAPPER_CLASS = 'relative aspect-video w-full overflow-hidden [border-radius:var(--radius-lg)]';

const THUMBNAIL_STRIP_CLASS = 'flex items-center gap-2';

const THUMBNAIL_LIST_CLASS = 'flex flex-1 gap-2 overflow-x-auto min-w-0 scrollbar-none';

const THUMBNAIL_BASE_CLASS =
  'relative shrink-0 cursor-pointer overflow-hidden [border-radius:var(--radius-lg)] border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon';

const THUMBNAIL_ACTIVE_CLASS = 'border-accent-lemon';

const THUMBNAIL_INACTIVE_CLASS = 'hover:border-accent-lemon/50 border-transparent';

const THUMBNAIL_FALLBACK_CLASS = 'h-full w-full bg-black';

const THUMBNAIL_PLAY_OVERLAY_CLASS = 'absolute inset-0 flex items-center justify-center';

const MEDIA_ITEM_VIDEO_CLASS = 'h-full w-full object-cover';

const MEDIA_ITEM_IFRAME_CLASS = 'h-full w-full';

export {
  OVERLAY_CLASS,
  CONTENT_CLASS,
  DIALOG_INNER_CLASS,
  CLOSE_BTN_CLASS,
  NAV_BTN_CLASS,
  META_WRAPPER_CLASS,
  META_TAGS_CLASS,
  TAG_CLASS,
  META_TITLE_CLASS,
  MEDIA_WRAPPER_CLASS,
  THUMBNAIL_STRIP_CLASS,
  THUMBNAIL_LIST_CLASS,
  THUMBNAIL_BASE_CLASS,
  THUMBNAIL_ACTIVE_CLASS,
  THUMBNAIL_INACTIVE_CLASS,
  THUMBNAIL_FALLBACK_CLASS,
  THUMBNAIL_PLAY_OVERLAY_CLASS,
  MEDIA_ITEM_VIDEO_CLASS,
  MEDIA_ITEM_IFRAME_CLASS,
};
