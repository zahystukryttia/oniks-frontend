const WRAPPER_CLASS = 'flex flex-col gap-8 max-w-[680px] mx-auto';

const TITLE_CLASS = 'heading-h2 text-text-primary pt-8';

const BODY_CLASS = [
  // base text
  'text-text-secondary text-[16px] leading-[1.7] font-normal',

  // headings inside rich text (article section headings, not page title)
  '[&_h2]:font-bold [&_h2]:text-[24px] [&_h2]:leading-[1.4] [&_h2]:text-text-primary [&_h2]:mt-10 [&_h2]:mb-4',
  '[&_h3]:font-bold [&_h3]:text-[20px] [&_h3]:leading-[1.4] [&_h3]:text-text-primary [&_h3]:mt-8 [&_h3]:mb-3',

  // bullet list — custom accent-lemon dot, absolute positioned to avoid breaking inline bold
  '[&_ul]:list-none [&_ul]:pl-5 [&_ul]:space-y-3 [&_ul]:my-4',
  '[&_ul>li]:relative [&_ul>li]:pl-4',
  '[&_ul>li]:before:content-[""] [&_ul>li]:before:absolute [&_ul>li]:before:left-0 [&_ul>li]:before:top-[10px]',
  '[&_ul>li]:before:w-2 [&_ul>li]:before:h-2 [&_ul>li]:before:rounded-full [&_ul>li]:before:bg-accent-lemon',

  // ordered list
  '[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-3 [&_ol]:my-4',

  // blockquote — left accent border
  '[&_blockquote]:border-l-[3px] [&_blockquote]:border-accent-lemon',
  '[&_blockquote]:pl-6 [&_blockquote]:py-1 [&_blockquote]:my-6',
  '[&_blockquote]:text-text-primary [&_blockquote]:text-[18px] [&_blockquote]:leading-[1.7]',

  // links
  '[&_a]:text-accent-lemon [&_a]:underline [&_a]:underline-offset-2',
  '[&_a]:hover:text-accent-lemon-hover [&_a]:transition-colors',

  // images
  '[&_img]:rounded-lg [&_img]:w-full [&_img]:my-6',

  // paragraphs spacing
  '[&_p]:my-4 first:[&_p]:mt-0',
].join(' ');

export { WRAPPER_CLASS, TITLE_CLASS, BODY_CLASS };
