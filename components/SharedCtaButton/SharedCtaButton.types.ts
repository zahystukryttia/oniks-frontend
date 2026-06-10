import type { TSharedButton, TStrapiLink } from '@/models/shared.model';

import type { TButtonSize, TButtonVariant } from '../Button/Button.types';

type TSharedCtaButtonProps = {
  cta: TSharedButton | TStrapiLink;
  variant?: TButtonVariant;
  size?: TButtonSize;
  className?: string;
};

export type { TSharedCtaButtonProps };
