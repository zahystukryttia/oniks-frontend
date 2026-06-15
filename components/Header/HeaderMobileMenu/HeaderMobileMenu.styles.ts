const TRIGGER_CLASS =
  'flex items-center justify-center gap-3 rounded-full text-text-primary transition-colors cursor-pointer ' +
  'hover:bg-surface-muted ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon focus-visible:ring-offset-2';

const OVERLAY_CLASS = 'fixed inset-0 z-50 bg-black/50 backdrop-blur-sm';

const CONTENT_CLASS =
  'fixed inset-y-0 right-0 z-50 flex w-full md:w-[360px] flex-col gap-4 bg-surface-page p-6 shadow-xl';

const HEADER_ROW_CLASS = 'flex items-center justify-between';

const NAV_LIST_CLASS = 'flex flex-col gap-1';

const NAV_ITEM_CLASS = 'flex flex-col';

const NAV_LINK_CLASS =
  'rounded-lg px-3 py-3 text-lg font-medium text-text-primary transition-colors ' +
  'hover:bg-surface-muted ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon';

const NAV_GROUP_LABEL_CLASS = 'px-3 pt-3 pb-1 text-xs font-bold uppercase tracking-wide text-text-secondary';

const NAV_SUBLINK_CLASS =
  'rounded-lg px-6 py-2.5 text-button text-text-primary transition-colors ' +
  'hover:bg-surface-muted ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon';

const DIVIDER_CLASS = 'h-px w-full bg-primary-main/10 mt-6';

const CTA_WRAPPER_CLASS = 'flex flex-col gap-3';

const CONTACTS_LIST_CLASS = 'flex flex-col gap-2 text-body-sm text-text-secondary';

const CONTACT_LINK_CLASS =
  'transition-colors hover:text-text-primary focus-visible:outline-none focus-visible:underline';

export {
  TRIGGER_CLASS,
  OVERLAY_CLASS,
  CONTENT_CLASS,
  HEADER_ROW_CLASS,
  NAV_LIST_CLASS,
  NAV_ITEM_CLASS,
  NAV_LINK_CLASS,
  NAV_GROUP_LABEL_CLASS,
  NAV_SUBLINK_CLASS,
  DIVIDER_CLASS,
  CTA_WRAPPER_CLASS,
  CONTACTS_LIST_CLASS,
  CONTACT_LINK_CLASS,
};
