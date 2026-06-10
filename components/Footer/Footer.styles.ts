const ROOT_CLASS = 'mt-auto w-full bg-[#212121] text-text-inverse border-t border-white/80';

const INNER_CLASS = 'flex flex-col gap-8 md:gap-12 pt-12 pb-6';

const TOP_GRID_CLASS = 'flex gap-8 flex-col lg:flex-row items-center lg:items-start lg:justify-between';

const BRAND_COLUMN_CLASS = 'flex flex-col items-center lg:items-start gap-5 lg:col-span-4';

const BRAND_DESCRIPTION_CLASS = 'text-white/80 text-body-sm font-extralight max-w-prose';

const NAV_COLUMNS_WRAPPER_CLASS = 'grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5';

const NAV_COLUMN_CLASS = 'flex flex-col gap-3';

const NAV_TITLE_CLASS = 'text-text-inverse text-body font-bold';

const NAV_TITLE_LINK_CLASS =
  'underline decoration-transparent transition-[text-decoration-color] ' +
  'hover:decoration-white ' +
  'focus-visible:outline-none focus-visible:decoration-white';

const NAV_LIST_CLASS = 'flex flex-col gap-2';

const NAV_LINK_CLASS =
  'text-white/80 text-body-sm font-extralight underline decoration-transparent transition-[color,text-decoration-color] ' +
  'hover:text-text-inverse hover:decoration-white ' +
  'focus-visible:outline-none focus-visible:decoration-white focus-visible:text-text-inverse';

const CONTACTS_COLUMN_CLASS = 'flex flex-col gap-3 lg:col-span-3 items-center md:items-start min-w-[160px]!';

const CONTACTS_TITLE_CLASS = NAV_TITLE_CLASS;

const CONTACTS_LIST_CLASS = 'flex flex-col gap-2 items-center md:items-start';

const CONTACT_LINK_CLASS =
  'text-white/80 text-body-sm font-extralight underline decoration-transparent transition-[color,text-decoration-color] ' +
  'hover:text-text-inverse hover:decoration-white ' +
  'focus-visible:outline-none focus-visible:decoration-white focus-visible:text-text-inverse';

const CONTACT_TEXT_CLASS = 'text-white/70 text-body-sm font-extralight';

const SOCIAL_ROW_CLASS = 'flex flex-wrap items-center gap-3';

const BOTTOM_ROW_CLASS =
  'flex flex-col items-center gap-4 text-white text-body-sm font-extralight ' + 'md:flex-row md:items-center';

const LEGAL_LIST_CLASS = 'flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-end lg:justify-end';

const LEGAL_LINK_CLASS =
  'underline decoration-transparent transition-[color,text-decoration-color] hover:text-text-inverse hover:decoration-white focus-visible:outline-none focus-visible:decoration-white focus-visible:text-text-inverse';

export {
  ROOT_CLASS,
  INNER_CLASS,
  TOP_GRID_CLASS,
  BRAND_COLUMN_CLASS,
  BRAND_DESCRIPTION_CLASS,
  NAV_COLUMNS_WRAPPER_CLASS,
  NAV_COLUMN_CLASS,
  NAV_TITLE_CLASS,
  NAV_TITLE_LINK_CLASS,
  NAV_LIST_CLASS,
  NAV_LINK_CLASS,
  CONTACTS_COLUMN_CLASS,
  CONTACTS_TITLE_CLASS,
  CONTACTS_LIST_CLASS,
  CONTACT_LINK_CLASS,
  CONTACT_TEXT_CLASS,
  SOCIAL_ROW_CLASS,
  BOTTOM_ROW_CLASS,
  LEGAL_LIST_CLASS,
  LEGAL_LINK_CLASS,
};
