import StatCounter from '@/components/Motion/StatCounter';
import { cn } from '@/utils/cn.util';

import {
  STAT_ITEM_CLASS,
  STAT_LABEL_CLASS,
  STAT_LABEL_DARK_CLASS,
  STAT_VALUE_CLASS,
  STAT_VALUE_DARK_CLASS,
  STATS_GRADIENT_BORDER_CLASS,
} from './StatsList.styles';
import type { TStatsListProps } from './StatsList.types';

const StatsList = ({ stats, className, isDark = false, gradientBorder = false }: TStatsListProps) => {
  if (stats.length === 0) {
    return null;
  }

  return (
    <ul className={cn(className, gradientBorder && STATS_GRADIENT_BORDER_CLASS)}>
      {stats.map((stat) => (
        <li key={stat.id} className={STAT_ITEM_CLASS}>
          <StatCounter value={stat.value} className={cn(STAT_VALUE_CLASS, isDark && STAT_VALUE_DARK_CLASS)} />
          {stat.label && <span className={cn(STAT_LABEL_CLASS, isDark && STAT_LABEL_DARK_CLASS)}>{stat.label}</span>}
        </li>
      ))}
    </ul>
  );
};

export default StatsList;
