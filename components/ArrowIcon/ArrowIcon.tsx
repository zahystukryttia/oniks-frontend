import { cn } from '@/utils/cn.util';

import type { TArrowIconProps } from './ArrowIcon.types';

const ArrowIcon = ({ direction, className }: TArrowIconProps) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn(direction === 'left' ? 'rotate-180' : undefined, className)}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.07715 0.244003C6.40257 -0.0813342 6.92946 -0.0813342 7.25488 0.244003L13.0889 6.07701C13.1189 6.10706 13.1454 6.13953 13.1699 6.17271C13.2719 6.31083 13.3329 6.48101 13.333 6.66588C13.333 6.79271 13.3036 6.91279 13.2529 7.02037C13.213 7.10538 13.1591 7.1855 13.0889 7.25572L7.25488 13.0887C6.92949 13.4139 6.40254 13.4139 6.07715 13.0887C5.75179 12.7633 5.75174 12.2354 6.07715 11.91L10.4873 7.49889H0.833008C0.372771 7.49889 0 7.12612 0 6.66588C0.000212604 6.20582 0.372902 5.83287 0.833008 5.83287H10.4873L6.07715 1.42174C5.75179 1.09629 5.75174 0.569415 6.07715 0.244003Z"
      fill="currentColor"
    />
  </svg>
);

export default ArrowIcon;
