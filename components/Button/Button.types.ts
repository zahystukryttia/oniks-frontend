import type { TValueOf } from '@/types/utility.type';

import type { BUTTON_SIZE, BUTTON_VARIANT } from './Button.constants';

type TButtonVariant = TValueOf<typeof BUTTON_VARIANT>;

type TButtonSize = TValueOf<typeof BUTTON_SIZE>;

export type { TButtonVariant, TButtonSize };
