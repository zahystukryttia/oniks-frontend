const ROOT_CLASS = 'flex flex-col gap-5';

const MAIN_PREVIEW_BTN_CLASS = 'relative w-full aspect-[16/9] overflow-hidden rounded-3xl cursor-zoom-in group';

const MAIN_PREVIEW_OVERLAY_CLASS =
  'absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/20';

const ZOOM_ICON_CLASS = 'text-white opacity-0 transition-opacity group-hover:opacity-100 drop-shadow-md';

const THUMBS_WRAPPER_CLASS = 'flex items-center gap-3';

const THUMB_LIST_CLASS = 'flex flex-1 gap-2 overflow-x-auto min-w-0 scrollbar-none';

const NAV_BTN_CLASS =
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-main text-text-inverse transition-colors hover:bg-primary-hover cursor-pointer';

export {
  ROOT_CLASS,
  MAIN_PREVIEW_BTN_CLASS,
  MAIN_PREVIEW_OVERLAY_CLASS,
  ZOOM_ICON_CLASS,
  THUMBS_WRAPPER_CLASS,
  THUMB_LIST_CLASS,
  NAV_BTN_CLASS,
};
