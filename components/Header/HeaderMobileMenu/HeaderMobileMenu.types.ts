import type { TStrapiNavItem } from '@/models/global.model';
import type { TStrapiContacts, TStrapiLink } from '@/models/shared.model';
import type { TNullable } from '@/types/utility.type';

type THeaderMobileMenuProps = {
  items: TStrapiNavItem[];
  cta: TNullable<TStrapiLink>;
  contacts: TNullable<TStrapiContacts>;
  menuLabel: string;
  className?: string;
};

export type { THeaderMobileMenuProps };
