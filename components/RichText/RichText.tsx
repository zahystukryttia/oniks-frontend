import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer';
import ReactMarkdown from 'react-markdown';

import { cn } from '@/utils/cn.util';

import { RICH_TEXT_FORMAT } from './RichText.constants';
import { ROOT_CLASS } from './RichText.styles';
import type { TRichTextContent, TRichTextFormat, TRichTextProps } from './RichText.types';

const detectFormat = (content: TRichTextContent): TRichTextFormat => {
  if (Array.isArray(content)) {
    return content.length === 0 ? RICH_TEXT_FORMAT.Empty : RICH_TEXT_FORMAT.Blocks;
  }

  if (typeof content === 'string') {
    return content.trim() === '' ? RICH_TEXT_FORMAT.Empty : RICH_TEXT_FORMAT.Markdown;
  }

  return RICH_TEXT_FORMAT.Empty;
};

const RichText = ({ className, content }: TRichTextProps) => {
  const format = detectFormat(content);

  if (format === RICH_TEXT_FORMAT.Empty) {
    return null;
  }

  if (format === RICH_TEXT_FORMAT.Blocks) {
    return (
      <div className={cn(ROOT_CLASS, className)}>
        <BlocksRenderer content={content as BlocksContent} />
      </div>
    );
  }

  return (
    <div className={cn(ROOT_CLASS, className)}>
      <ReactMarkdown>{content as string}</ReactMarkdown>
    </div>
  );
};

export default RichText;
