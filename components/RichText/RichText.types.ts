import type { BlocksContent } from '@strapi/blocks-react-renderer';

import type { TValueOf } from '@/types/utility.type';

import type { RICH_TEXT_FORMAT } from './RichText.constants';

type TRichTextFormat = TValueOf<typeof RICH_TEXT_FORMAT>;

type TRichTextContent = BlocksContent | string;

type TRichTextProps = {
  content: TRichTextContent;
  className?: string;
};

export type { TRichTextFormat, TRichTextContent, TRichTextProps };
