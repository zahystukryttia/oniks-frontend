const ROOT_CLASS = 'relative';

const LIST_CLASS = 'flex items-center gap-2';

const LINK_CLASS =
  'inline-flex items-center rounded-md px-3 py-2 ' +
  'text-[14px] leading-[1.43] font-extralight text-text-primary transition-colors ' +
  'hover:bg-surface-muted ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon focus-visible:ring-offset-2';

const LINK_ACTIVE_CLASS = 'font-semibold';

const TRIGGER_CLASS = `${LINK_CLASS} group gap-1 data-[state=open]:bg-surface-muted`;

const TRIGGER_CHEVRON_CLASS = 'h-3.5 w-3.5 text-text-secondary transition-transform group-data-[state=open]:rotate-180';

const CONTENT_CLASS =
  'absolute top-full left-0 pt-2 ' +
  'data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in-0 data-[motion^=from-]:slide-in-from-top-1 ' +
  'data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out-0 data-[motion^=to-]:slide-out-to-top-1';

const CONTENT_CARD_CLASS = 'min-w-[145px] rounded-md border border-primary-main/10 bg-surface-card p-1 shadow-lg';

const CONTENT_LIST_CLASS = 'flex flex-col';

const SUBLINK_CLASS =
  'flex w-full items-center rounded-md px-3 py-2 ' +
  'text-body-sm leading-[1.43] font-extralight text-text-primary transition-colors ' +
  'hover:bg-surface-muted ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon';

export {
  ROOT_CLASS,
  LIST_CLASS,
  LINK_CLASS,
  LINK_ACTIVE_CLASS,
  TRIGGER_CLASS,
  TRIGGER_CHEVRON_CLASS,
  CONTENT_CLASS,
  CONTENT_CARD_CLASS,
  CONTENT_LIST_CLASS,
  SUBLINK_CLASS,
};
