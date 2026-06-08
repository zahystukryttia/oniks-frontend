import type { TValueOf } from '@/types/utility.type';

import type { CONTAINER_SIZE } from './Container.constants';

type TContainerSize = TValueOf<typeof CONTAINER_SIZE>;

export type { TContainerSize };
