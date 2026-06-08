const NAV_BTN_CLASS =
  'hidden h-[25px] w-[25px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--color-primary-main)] text-white transition-colors hover:bg-[var(--color-primary-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon md:flex';

const ARTICLE_CLASS = 'flex flex-col gap-6 py-10 xl:py-15';

const MOBILE_LAYOUT_CLASS = 'flex flex-col gap-8 xl:hidden';

const DESKTOP_LAYOUT_BASE_CLASS = 'hidden xl:flex xl:items-start xl:gap-16';

const TITLE_CLASS = 'heading-h3 font-sans leading-13.25';

const TAGS_CLASS = 'flex flex-wrap gap-2.5';

const SUMMARY_CLASS = 'text-text-primary text-[14px] leading-5.5 font-extralight';

const MOBILE_GALLERY_CLASS = 'xl:hidden';

const SLIDE_WRAPPER_CLASS = 'relative aspect-video w-full overflow-hidden [border-radius:var(--radius-lg)]';

const DESKTOP_GALLERY_CLASS = 'hidden w-full shrink-0 flex-col gap-5 xl:flex xl:w-[662px]';

const MAIN_PREVIEW_BTN_CLASS =
  'group focus-visible:ring-accent-lemon relative h-[408px] w-full cursor-pointer overflow-hidden [border-radius:var(--radius-lg)] bg-[#d9d9d9] focus-visible:ring-2 focus-visible:outline-none';

const MAIN_PREVIEW_OVERLAY_CLASS =
  'absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/15';

const ZOOM_ICON_CLASS = 'opacity-0 transition-opacity group-hover:opacity-100';

const THUMBS_WRAPPER_CLASS = 'flex items-center gap-2.5';

const THUMB_LIST_CLASS = 'flex flex-1 gap-2';

const THUMB_BASE_CLASS =
  'relative shrink-0 cursor-pointer overflow-hidden [border-radius:var(--radius-lg)] border-2 transition-colors';

const THUMB_ACTIVE_CLASS = 'border-accent-lemon';

const THUMB_INACTIVE_CLASS = 'hover:border-accent-lemon/50 border-transparent';

const SLIDE_PLAY_OVERLAY_CLASS = 'absolute inset-0 flex items-center justify-center';

const SLIDE_VIDEO_CLASS = 'h-full w-full object-cover';

const THUMB_FALLBACK_CLASS = 'h-full w-full bg-black';

export {
  NAV_BTN_CLASS,
  ARTICLE_CLASS,
  MOBILE_LAYOUT_CLASS,
  DESKTOP_LAYOUT_BASE_CLASS,
  TITLE_CLASS,
  TAGS_CLASS,
  SUMMARY_CLASS,
  MOBILE_GALLERY_CLASS,
  SLIDE_WRAPPER_CLASS,
  DESKTOP_GALLERY_CLASS,
  MAIN_PREVIEW_BTN_CLASS,
  MAIN_PREVIEW_OVERLAY_CLASS,
  ZOOM_ICON_CLASS,
  THUMBS_WRAPPER_CLASS,
  THUMB_LIST_CLASS,
  THUMB_BASE_CLASS,
  THUMB_ACTIVE_CLASS,
  THUMB_INACTIVE_CLASS,
  SLIDE_PLAY_OVERLAY_CLASS,
  SLIDE_VIDEO_CLASS,
  THUMB_FALLBACK_CLASS,
};
