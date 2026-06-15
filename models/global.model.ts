import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';
import type { TStrapiSeo } from './seo.model';
import type {
  TSharedButton,
  TStrapiBrandLogo,
  TStrapiContactPhone,
  TStrapiContacts,
  TStrapiLink,
} from './shared.model';
import type { TStrapiSocialLink } from './social.model';

type TStrapiNavSubitem = {
  id: number;
  label: string;
  href: string;
  isExternal: boolean;
};

type TStrapiNavItem = {
  id: number;
  label: string;
  href: string;
  isExternal: boolean;
  children: TStrapiNavSubitem[];
};

type TStrapiHeader = {
  id: number;
  logoOverride: TNullable<TStrapiBrandLogo>;
  items: TStrapiNavItem[];
  cta: TNullable<TSharedButton>;
};

type TStrapiTopBanner = {
  id: number;
  phone: TStrapiContactPhone;
};

type TStrapiFooterColumn = {
  id: number;
  title: string;
  titleHref: TNullable<string>;
  items: TStrapiNavItem[];
};

type TStrapiFooter = {
  id: number;
  logoOverride: TNullable<TStrapiBrandLogo>;
  description: TNullable<string>;
  columns: TStrapiFooterColumn[];
  copyright: TNullable<string>;
  legalLinks: TStrapiLink[];
  contactsOverride: TNullable<TStrapiContacts>;
  contactsColumnTitle: TNullable<string>;
  contactsColumnTitleHref: TNullable<string>;
  socialsColumnTitle: TNullable<string>;
};

/** Shared contact form copy stored in Global — used by ContactModal and ContactSection. */
type TStrapiContactFormData = {
  id: number;
  title: TNullable<string>;
  description: TNullable<string>;
  submitLabel: TNullable<string>;
  successMessage: TNullable<string>;
};

type TGlobal = {
  id: number;
  documentId: string;
  siteName: string;
  logo: TStrapiBrandLogo;
  favicon: TNullable<TStrapiMedia>;
  defaultOgImage: TNullable<TStrapiMedia>;
  defaultSeo: TNullable<TStrapiSeo>;
  topBanner: TNullable<TStrapiTopBanner>;
  header: TNullable<TStrapiHeader>;
  footer: TNullable<TStrapiFooter>;
  contacts: TNullable<TStrapiContacts>;
  socials: TStrapiSocialLink[];
  shelterListingSlug: TNullable<string>;
  homeSlug: TNullable<string>;
  /** Shared copy for the contact form modal and the Contacts page section. */
  contactForm: TNullable<TStrapiContactFormData>;
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type {
  TGlobal,
  TStrapiContactFormData,
  TStrapiTopBanner,
  TStrapiHeader,
  TStrapiFooter,
  TStrapiFooterColumn,
  TStrapiNavItem,
  TStrapiNavSubitem,
};
