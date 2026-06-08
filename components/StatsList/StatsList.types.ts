import type { TStrapiStatItem } from '@/models/section.model';

type TStatsListProps = {
  stats: TStrapiStatItem[];
  className?: string;
  isDark?: boolean;
  gradientBorder?: boolean;
};

export type { TStatsListProps };
