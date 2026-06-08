import type { ReactNode } from 'react';

type TVideoModalProps = {
  src: string;
  posterUrl?: string;
  ariaLabel: string;
  children: ReactNode;
  loop?: boolean;
};

export type { TVideoModalProps };
