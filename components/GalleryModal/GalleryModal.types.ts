import type { ReactNode } from 'react';

import type { TGalleryItem } from '@/models/galleryItem.model';

type TModalTag = { id: number; label: string };

type TGalleryModalProps = {
  items: TGalleryItem[];
  initialIndex?: number;
  ariaLabel?: string;
  title?: string;
  tags?: TModalTag[];
} & (
  | { children: ReactNode; isOpen?: never; onClose?: never }
  | { children?: never; isOpen: boolean; onClose: () => void }
);

export type { TModalTag, TGalleryModalProps };
