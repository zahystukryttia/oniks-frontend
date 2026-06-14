const ROOT_CLASS = 'flex flex-col gap-4';

const MAIN_PREVIEW_BTN_CLASS = 'relative w-full aspect-[16/9] overflow-hidden rounded-2xl cursor-zoom-in group';

const MAIN_PREVIEW_OVERLAY_CLASS =
  'absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20';

const ZOOM_ICON_CLASS = 'text-white opacity-0 transition-opacity group-hover:opacity-100 drop-shadow-md';

const THUMBS_WRAPPER_CLASS = 'flex items-center gap-3';

const THUMB_LIST_CLASS = 'flex flex-1 gap-3 overflow-hidden';

const THUMB_BASE_CLASS = 'relative shrink-0 overflow-hidden rounded-xl transition-all cursor-pointer';

const THUMB_ACTIVE_CLASS = 'ring-2 ring-accent-lemon ring-offset-2';

const THUMB_INACTIVE_CLASS = 'opacity-70 hover:opacity-100';

const THUMB_FALLBACK_CLASS = 'absolute inset-0 bg-neutral-300';

const NAV_BTN_CLASS =
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-main text-text-inverse transition-colors hover:bg-primary-hover cursor-pointer';

export {
  ROOT_CLASS,
  MAIN_PREVIEW_BTN_CLASS,
  MAIN_PREVIEW_OVERLAY_CLASS,
  ZOOM_ICON_CLASS,
  THUMBS_WRAPPER_CLASS,
  THUMB_LIST_CLASS,
  THUMB_BASE_CLASS,
  THUMB_ACTIVE_CLASS,
  THUMB_INACTIVE_CLASS,
  THUMB_FALLBACK_CLASS,
  NAV_BTN_CLASS,
};
