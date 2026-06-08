import { cn } from '@/utils/cn.util';

import { BADGE_CLASS } from './Badge.styles';
import type { TBadgeProps } from './Badge.types';

const Badge = ({ children, className }: TBadgeProps) => <span className={cn(BADGE_CLASS, className)}>{children}</span>;

export default Badge;
