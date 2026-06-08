const OVERLAY_CLASS =
  'fixed inset-0 z-50 bg-black/80 ' +
  'data-[state=open]:animate-in data-[state=open]:fade-in-0 ' +
  'data-[state=closed]:animate-out data-[state=closed]:fade-out-0';

const CONTENT_CLASS =
  'fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 ' +
  'w-[85vw] max-h-[90vh] aspect-video ' +
  'rounded-lg overflow-hidden bg-black shadow-2xl ' +
  'focus-visible:outline-none ' +
  'data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 ' +
  'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95';

const VIDEO_CLASS =
  'h-full w-full object-cover bg-black ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-lemon';

const CLOSE_CLASS =
  'absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full ' +
  'bg-black/60 text-surface-page transition-colors cursor-pointer ' +
  'hover:bg-black/80 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-lemon focus-visible:ring-offset-2';

export { OVERLAY_CLASS, CONTENT_CLASS, VIDEO_CLASS, CLOSE_CLASS };
