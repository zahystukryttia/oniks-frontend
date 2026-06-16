import type { TRichTextContent } from '@/components/RichText/RichText.types';
import type { TNullable } from '@/types/utility.type';

import type { TGalleryItem } from './galleryItem.model';
import type { TStrapiMedia } from './media.model';
import type { TStrapiProjectItem } from './project.model';
import type { TSharedButton, TStrapiContacts, TStrapiLink } from './shared.model';
import type { TShelterTypeCard } from './shelterType.model';

type TStrapiBackgroundVariant = 'white' | 'gray' | 'dark' | 'darkGray' | 'whiteToGray' | 'grayToWhite';
type TStrapiPaddingScale = 'none' | 'sm' | 'md' | 'lg';

type TStrapiBlockOptions = {
  id: number;
  backgroundVariant: TStrapiBackgroundVariant;
  paddingTop: TStrapiPaddingScale;
  paddingBottom: TStrapiPaddingScale;
  isHidden: boolean;
};

type TStrapiStatItem = {
  id: number;
  value: string;
  label: TNullable<string>;
};

type TStrapiAboutMediaPosition = 'left' | 'right';

type TStrapiAboutContentSurface = 'flat' | 'card';

type TStrapiFeatureItem = {
  id: number;
  icon: TNullable<TStrapiMedia>;
  title: string;
  description: TNullable<string>;
};

type TStrapiSectionMode = 'all' | 'featured' | 'manual';
type TStrapiShelterTypesLayout = 'carousel' | 'list';

type TStrapiHeroTextMaxWidth = 'narrow' | 'wide';

type TStrapiHeroBlock = {
  __component: 'sections.hero';
  id: number;
  title: string;
  subtitle: TNullable<string>;
  textMaxWidth: TNullable<TStrapiHeroTextMaxWidth>;
  backgroundImage: TNullable<TStrapiMedia>;
  media: TNullable<TStrapiMedia>;
  mediaPoster: TNullable<TStrapiMedia>;
  stats: TStrapiStatItem[];
  breadcrumb: TNullable<TStrapiLink>;
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiAboutBlock = {
  __component: 'sections.about';
  id: number;
  title: string;
  body: TNullable<TRichTextContent>;
  media: TNullable<TStrapiMedia>;
  mediaPoster: TNullable<TStrapiMedia>;
  videoUrl: TNullable<string>;
  mediaPosition: TStrapiAboutMediaPosition;
  contentSurface: TStrapiAboutContentSurface;
  cta: TNullable<TSharedButton>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiShelterTypesBlock<TItem = TShelterTypeCard> = {
  __component: 'sections.shelter-types';
  id: number;
  title: string;
  body: TNullable<TRichTextContent>;
  layout: TStrapiShelterTypesLayout;
  featuredLabel: TNullable<string>;
  items: TItem[];
  buttonLabel: TNullable<string>;
  inlineCtaTitle: TNullable<string>;
  inlineCtaSubtitle: TNullable<string>;
  inlineCta: TNullable<TSharedButton>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiShelterComparisonBlock = {
  __component: 'sections.shelter-comparison';
  id: number;
  title: string;
  description: TNullable<string>;
  buttonLabel: TNullable<string>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiShelterTypeRef = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
};

type TStrapiFeaturesCardAlignment = 'center' | 'left';

type TStrapiFeaturesIconSize = 'sm' | 'lg';

type TStrapiFeaturesTypographyVariant = 'compact' | 'large';

type TStrapiFeaturesBlock = {
  __component: 'sections.features';
  id: number;
  title: string;
  subtitle: TNullable<string>;
  cardAlignment: TStrapiFeaturesCardAlignment;
  iconSize: TStrapiFeaturesIconSize;
  typographyVariant: TStrapiFeaturesTypographyVariant;
  items: TStrapiFeatureItem[];
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiMedallionFeaturesBlock = {
  __component: 'sections.medallion-features';
  id: number;
  title: string;
  subtitle: TNullable<string>;
  items: TStrapiFeatureItem[];
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiUkraineMapBlock = {
  __component: 'sections.ukraine-map';
  id: number;
  title: string;
  description: TNullable<string>;
  stats: TStrapiStatItem[];
  ukraineMapImage: TNullable<TStrapiMedia>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiProjectsBlock = {
  __component: 'sections.projects';
  id: number;
  title: TNullable<string>;
  subtitle: TNullable<string>;
  items: TStrapiProjectItem[];
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiGalleryBlock = {
  __component: 'sections.gallery';
  id: number;
  galleryBlock: TNullable<{ id: number; documentId: string; slug: string }>;
  title: TNullable<string>;
  subtitle: TNullable<string>;
  items: TNullable<TGalleryItem[]>;
  viewAllCtaRef: TNullable<TSharedButton>;
  viewAllCta: TNullable<TStrapiLink>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiCtaBlockRef = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  title: string;
  subtitle: TNullable<string>;
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  backgroundImage: TNullable<TStrapiMedia>;
  contacts: TNullable<TStrapiContacts>;
};

type TStrapiCtaBannerBlock = {
  __component: 'sections.cta-banner';
  id: number;
  ctaBlock: TNullable<TStrapiCtaBlockRef>;
  title: TNullable<string>;
  subtitle: TNullable<string>;
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  backgroundImage: TNullable<TStrapiMedia>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiContactFacility = {
  id: number;
  location: string;
};

type TStrapiContactCard = {
  id: number;
  title: TNullable<string>;
  badge: TNullable<string>;
  description: TNullable<string>;
};

type TStrapiContactSectionBlock = {
  __component: 'sections.contact-section';
  id: number;
  phonesLabel: TNullable<string>;
  emailLabel: TNullable<string>;
  facilitiesLabel: TNullable<string>;
  facilities: TNullable<TStrapiContactFacility[]>;
  socialsLabel: TNullable<string>;
  contactCard: TNullable<TStrapiContactCard>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiShelterNavBlock = {
  __component: 'sections.shelter-nav';
  id: number;
  backLabel: TNullable<string>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiCalloutBlock = {
  __component: 'sections.callout';
  id: number;
  title: TNullable<string>;
  body: string;
  backgroundImage: TNullable<TStrapiMedia>;
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiCertificateItem = {
  id: number;
  icon: TNullable<TStrapiMedia>;
  title: string;
  description: TNullable<string>;
  file: TStrapiMedia;
};

type TStrapiCertificatesBlock = {
  __component: 'sections.certificates';
  id: number;
  title: string;
  subtitle: TNullable<string>;
  buttonLabel: string;
  items: TStrapiCertificateItem[];
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiRichTextBlock = {
  __component: 'sections.rich-text';
  id: number;
  title: TNullable<string>;
  body: TRichTextContent;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiProseBlock = {
  __component: 'sections.prose';
  id: number;
  title: TNullable<string>;
  body: TRichTextContent;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiSplitTextBlock = {
  __component: 'sections.split-text';
  id: number;
  title: TNullable<string>;
  body: TNullable<TRichTextContent>;
  options: TNullable<TStrapiBlockOptions>;
};

type TStrapiVideoBlock = {
  __component: 'sections.video';
  id: number;
  video: TNullable<TStrapiMedia>;
  youtubeUrl: TNullable<string>;
  options: TNullable<TStrapiBlockOptions>;
};

type TPageBlock =
  | TStrapiHeroBlock
  | TStrapiAboutBlock
  | TStrapiRichTextBlock
  | TStrapiSplitTextBlock
  | TStrapiVideoBlock
  | TStrapiCertificatesBlock
  | TStrapiShelterTypesBlock
  | TStrapiFeaturesBlock
  | TStrapiMedallionFeaturesBlock
  | TStrapiUkraineMapBlock
  | TStrapiProjectsBlock
  | TStrapiGalleryBlock
  | TStrapiCalloutBlock
  | TStrapiCtaBannerBlock
  | TStrapiShelterComparisonBlock
  | TStrapiContactSectionBlock
  | TStrapiShelterNavBlock
  | TStrapiProseBlock;

export type {
  TStrapiBlockOptions,
  TStrapiBackgroundVariant,
  TStrapiPaddingScale,
  TStrapiStatItem,
  TStrapiAboutMediaPosition,
  TStrapiAboutContentSurface,
  TStrapiFeatureItem,
  TStrapiSectionMode,
  TStrapiHeroBlock,
  TStrapiHeroTextMaxWidth,
  TStrapiAboutBlock,
  TStrapiShelterTypesBlock,
  TStrapiShelterTypesLayout,
  TStrapiShelterComparisonBlock,
  TStrapiShelterTypeRef,
  TStrapiFeaturesBlock,
  TStrapiFeaturesCardAlignment,
  TStrapiFeaturesIconSize,
  TStrapiFeaturesTypographyVariant,
  TStrapiMedallionFeaturesBlock,
  TStrapiUkraineMapBlock,
  TStrapiProjectsBlock,
  TStrapiGalleryBlock,
  TStrapiCtaBlockRef,
  TStrapiCtaBannerBlock,
  TStrapiContactFacility,
  TStrapiContactCard,
  TStrapiContactSectionBlock,
  TStrapiCalloutBlock,
  TStrapiCertificateItem,
  TStrapiCertificatesBlock,
  TStrapiRichTextBlock,
  TStrapiProseBlock,
  TStrapiSplitTextBlock,
  TStrapiVideoBlock,
  TStrapiShelterNavBlock,
  TPageBlock,
};
