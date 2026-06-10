import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';

type TStrapiLinkVariant = 'primary' | 'secondary' | 'ghost' | 'link';

type TStrapiLink = {
  id: number;
  label: string;
  href: string;
  variant: TStrapiLinkVariant;
  isExternal: boolean;
  openInNewTab: boolean;
};

type TSharedButtonAction = 'contact_modal';

type TSharedButton = {
  id: number;
  documentId: string;
  name: string;
  label: string;
  href: TNullable<string>;
  variant: TStrapiLinkVariant;
  isExternal: boolean;
  openInNewTab: boolean;
  action: TNullable<TSharedButtonAction>;
};

type TStrapiGeoPoint = {
  id: number;
  lat: number;
  lng: number;
};

type TStrapiSpec = {
  id: number;
  label: string;
  value: string;
  icon: TNullable<TStrapiMedia>;
};

type TComparisonSpecIconKey = 'height' | 'walls' | 'placement' | 'scope';

type TComparisonSpec = {
  id: number;
  iconKey: TComparisonSpecIconKey;
  label: string;
  value: string;
};

type TStrapiShortSpec = {
  text: string;
};

type TStrapiBrandLogo = {
  id: number;
  icon: TStrapiMedia;
  iconDark: TNullable<TStrapiMedia>;
  wordmark: string;
  alt: string;
  href: string;
};

type TStrapiContactPhone = {
  id: number;
  label: TNullable<string>;
  value: string;
};

type TStrapiContactEmail = {
  id: number;
  label: TNullable<string>;
  value: string;
};

type TStrapiContacts = {
  id: number;
  phones: TStrapiContactPhone[];
  emails: TStrapiContactEmail[];
  address: TNullable<string>;
  hours: TNullable<string>;
};

type TStrapiImageWithAlt = {
  id: number;
  image: TStrapiMedia;
  alt: TNullable<string>;
};

export type {
  TStrapiLink,
  TStrapiLinkVariant,
  TSharedButton,
  TSharedButtonAction,
  TStrapiGeoPoint,
  TStrapiSpec,
  TStrapiShortSpec,
  TStrapiBrandLogo,
  TStrapiContactPhone,
  TStrapiContactEmail,
  TStrapiContacts,
  TStrapiImageWithAlt,
  TComparisonSpecIconKey,
  TComparisonSpec,
};
