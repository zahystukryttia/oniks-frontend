import type { TTag } from '@/models/article.model';

type TBlogFiltersProps = {
  tags: TTag[];
  activeTags: string[];
};

export type { TBlogFiltersProps };
