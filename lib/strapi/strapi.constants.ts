const SECTION_COMPONENT = {
  Hero: 'sections.hero',
  About: 'sections.about',
  ShelterTypes: 'sections.shelter-types',
  Audience: 'sections.audience',
  Advantages: 'sections.advantages',
  UkraineMap: 'sections.ukraine-map',
  Projects: 'sections.projects',
  CtaBanner: 'sections.cta-banner',
} as const;

const STRAPI_CACHE_TAG = {
  Page: 'strapi:page',
  Project: 'strapi:project',
  ShelterType: 'strapi:shelter-type',
  CtaBlock: 'strapi:cta-block',
  GalleryBlock: 'strapi:gallery-block',
  Global: 'strapi:global',
  Article: 'strapi:article',
  Tag: 'strapi:tag',
} as const;

const DEFAULT_REVALIDATE_SECONDS = 259200;

export { SECTION_COMPONENT, STRAPI_CACHE_TAG, DEFAULT_REVALIDATE_SECONDS };
