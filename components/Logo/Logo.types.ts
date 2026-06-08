import type { TStrapiBrandLogo } from '@/models/shared.model';
import type { TValueOf } from '@/types/utility.type';

import type { LOGO_VARIANT } from './Logo.constants';

type TLogoVariant = TValueOf<typeof LOGO_VARIANT>;

type TLogoProps = {
  brandLogo: TStrapiBrandLogo;
  variant?: TLogoVariant;
  className?: string;
  priority?: boolean;
};

export type { TLogoVariant, TLogoProps };
