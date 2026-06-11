const HERO_PADDING_CLASS = 'pt-[115px]';

const HERO_DEFAULT_BG_CLASS =
  'bg-[radial-gradient(176.64%_79.9%_at_2.47%_3.33%,_#aeb0b4_0%,_#d4d4d5_74.02%,_#d4d6d8_100%)]';

const HERO_HAS_BG_IMAGE_CLASS = 'relative isolate overflow-hidden bg-none';

const HERO_BACKGROUND_IMAGE_CLASS = 'absolute inset-0 -z-20 object-cover';

const HERO_BACKGROUND_OVERLAY_CLASS = 'absolute inset-0 -z-10';

const CONTENT_GRID_CLASS = 'md:mt-14 2xl:mt-20 grid grid-cols-1 gap-6 md:gap-10';

const CONTENT_GRID_WITH_MEDIA_CLASS = 'xl:grid-cols-[1fr_670px] xl:gap-[70px] xl:items-center';

const TEXT_COLUMN_CLASS = 'flex flex-col gap-6';

const TEXT_COLUMN_NO_MEDIA_MAX_WIDTH_CLASS: Record<'narrow' | 'wide', string> = {
  narrow: 'max-w-[870px]',
  wide: 'max-w-[1089px]',
};

const CONTAINER_NO_MEDIA_PADDING_CLASS = 'xl:px-[150px]! 2xl:px-[150px]!';

const HERO_TEXT_ON_DARK_CLASS = 'text-text-inverse';

const TITLE_CLASS = 'heading-h1 text-text-primary';

const SUBTITLE_CLASS = 'text-text-secondary !text-body-lg !text-[22px]';

const CTA_GROUP_CLASS = 'hidden xl:flex mt-2 flex-wrap gap-6 justify-start';

const MOBILE_CTA_CLASS = 'mt-6 flex flex-row flex-wrap justify-center gap-4 md:mt-10 md:gap-6 xl:hidden';

const IMAGE_CLASS = 'h-full w-full object-cover';

const STATS_LAYOUT_CLASS =
  'mt-8 md:mt-10 lg:mt-[60px] grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-8 lg:flex lg:justify-between';

const MEDIA_COLUMN_CLASS = 'aspect-[4/3] w-full overflow-hidden rounded-md';

const BREADCRUMB_DESKTOP_REVEAL_CLASS = 'absolute mb-6 hidden xl:block';

const BREADCRUMB_LINK_BASE_CLASS = 'flex items-center gap-2.5 text-[14px] leading-5 font-extralight tracking-wide';

const BREADCRUMB_LINK_MOBILE_BASE_CLASS =
  'flex items-center gap-2.5 text-[14px] leading-5 font-extralight tracking-wide xl:hidden';

const BREADCRUMB_LINK_DARK_CLASS = 'text-text-inverse/60 hover:text-text-inverse';

const BREADCRUMB_LINK_LIGHT_CLASS = 'text-text-primary hover:text-text-secondary';

export {
  HERO_PADDING_CLASS,
  HERO_DEFAULT_BG_CLASS,
  HERO_HAS_BG_IMAGE_CLASS,
  HERO_BACKGROUND_IMAGE_CLASS,
  HERO_BACKGROUND_OVERLAY_CLASS,
  CONTENT_GRID_CLASS,
  CONTENT_GRID_WITH_MEDIA_CLASS,
  TEXT_COLUMN_CLASS,
  TEXT_COLUMN_NO_MEDIA_MAX_WIDTH_CLASS,
  CONTAINER_NO_MEDIA_PADDING_CLASS,
  HERO_TEXT_ON_DARK_CLASS,
  TITLE_CLASS,
  SUBTITLE_CLASS,
  CTA_GROUP_CLASS,
  MOBILE_CTA_CLASS,
  IMAGE_CLASS,
  STATS_LAYOUT_CLASS,
  MEDIA_COLUMN_CLASS,
  BREADCRUMB_DESKTOP_REVEAL_CLASS,
  BREADCRUMB_LINK_BASE_CLASS,
  BREADCRUMB_LINK_MOBILE_BASE_CLASS,
  BREADCRUMB_LINK_DARK_CLASS,
  BREADCRUMB_LINK_LIGHT_CLASS,
};
