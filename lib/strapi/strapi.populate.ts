const sharedSeoPopulate = {
  populate: {
    metaImage: true,
    metaSocial: { populate: { image: true } },
  },
} as const;

const brandLogoPopulate = { populate: '*' } as const;

const galleryBlockPopulate = {
  items: { populate: { file: true, cover: true } },
  viewAllCtaRef: true,
  viewAllCta: { populate: '*' },
} as const;

const navItemPopulate = { populate: '*' } as const;

const homePagePopulate = {
  seo: sharedSeoPopulate,
  localizations: true,
  blocks: {
    on: {
      'sections.hero': { populate: '*' },
      'sections.about': { populate: '*' },
      'sections.shelter-types': {
        populate: {
          items: {
            populate: {
              image: true,
              shortSpecs: true,
              shelterClassification: true,
            },
          },
          inlineCta: true,
          options: true,
        },
      },
      'sections.shelter-comparison': {
        populate: { options: true },
      },
      'sections.features': {
        populate: {
          items: { populate: { icon: true } },
          primaryCta: true,
          secondaryCta: true,
          options: true,
        },
      },
      'sections.medallion-features': {
        populate: {
          items: { populate: { icon: true } },
          primaryCta: true,
          secondaryCta: true,
          options: true,
        },
      },
      'sections.ukraine-map': {
        populate: {
          stats: true,
          ukraineMapImage: true,
          options: true,
        },
      },
      'sections.projects': {
        populate: {
          items: { populate: { gallery: { populate: { file: true, cover: true } }, tags: true, shelterType: true } },
          options: true,
        },
      },
      'sections.gallery': {
        populate: {
          galleryBlock: true,
          items: { populate: { file: true, cover: true } },
          viewAllCtaRef: true,
          viewAllCta: { populate: '*' },
          options: true,
        },
      },
      'sections.cta-banner': {
        populate: {
          ctaBlock: {
            populate: {
              primaryCta: true,
              secondaryCta: true,
              backgroundImage: true,
              contacts: { populate: '*' },
            },
          },
          primaryCta: true,
          secondaryCta: true,
          backgroundImage: true,
          options: true,
        },
      },
      'sections.contact-section': {
        populate: { options: true, facilities: true, contactCard: true },
      },
      'sections.callout': {
        populate: {
          backgroundImage: true,
          primaryCta: true,
          secondaryCta: true,
          options: true,
        },
      },
      'sections.rich-text': {
        populate: { options: true },
      },
      'sections.prose': {
        populate: { options: true },
      },
      'sections.split-text': {
        populate: { options: true },
      },

      'sections.video': {
        populate: {
          video: true,
        },
      },
      'sections.certificates': {
        populate: {
          items: { populate: { icon: true, file: true } },
          options: true,
        },
      },
    },
  },
} as const;

const globalPopulate = {
  logo: brandLogoPopulate,
  favicon: true,
  defaultOgImage: true,
  defaultSeo: sharedSeoPopulate,
  topBanner: { populate: '*' },
  header: {
    populate: {
      logoOverride: brandLogoPopulate,
      items: navItemPopulate,
      cta: true,
    },
  },
  footer: {
    populate: {
      logoOverride: brandLogoPopulate,
      columns: { populate: { items: navItemPopulate } },
      legalLinks: { populate: '*' },
      contactsOverride: { populate: '*' },
    },
  },
  contacts: { populate: '*' },
  socials: { populate: { icon: true } },
  contactForm: true,
} as const;

const shelterTypeListPopulate = {
  image: true,
  shortSpecs: true,
  shelterClassification: true,
} as const;

const shelterTypeDetailPopulate = {
  seo: sharedSeoPopulate,
  blocks: {
    on: {
      'sections.hero': { populate: '*' },
      'sections.about': { populate: '*' },
      'sections.rich-text': { populate: { options: true } },
      'sections.prose': { populate: { options: true } },
      'sections.split-text': { populate: { options: true } },
      'sections.video': {
        populate: { video: true },
      },
      'sections.features': {
        populate: {
          items: { populate: { icon: true } },
          primaryCta: true,
          secondaryCta: true,
          options: true,
        },
      },
      'sections.medallion-features': {
        populate: {
          items: { populate: { icon: true } },
          primaryCta: true,
          secondaryCta: true,
          options: true,
        },
      },
      'sections.projects': {
        populate: {
          items: { populate: { gallery: { populate: { file: true, cover: true } }, tags: true, shelterType: true } },
          options: true,
        },
      },
      'sections.gallery': {
        populate: {
          galleryBlock: true,
          items: { populate: { file: true, cover: true } },
          viewAllCtaRef: true,
          viewAllCta: { populate: '*' },
          options: true,
        },
      },
      'sections.cta-banner': {
        populate: {
          ctaBlock: {
            populate: {
              primaryCta: true,
              secondaryCta: true,
              backgroundImage: true,
              contacts: { populate: '*' },
            },
          },
          primaryCta: true,
          secondaryCta: true,
          backgroundImage: true,
          options: true,
        },
      },
      'sections.contact-section': {
        populate: { options: true, facilities: true, contactCard: true },
      },
      'sections.callout': {
        populate: {
          backgroundImage: true,
          primaryCta: true,
          secondaryCta: true,
          options: true,
        },
      },
      'sections.certificates': {
        populate: {
          items: { populate: { icon: true, file: true } },
          options: true,
        },
      },
      'sections.shelter-types': {
        populate: {
          items: {
            populate: {
              image: true,
              shortSpecs: true,
              shelterClassification: true,
            },
          },
          inlineCta: true,
          options: true,
        },
      },
      'sections.ukraine-map': {
        populate: {
          stats: true,
          ukraineMapImage: true,
          options: true,
        },
      },
      'sections.shelter-comparison': {
        populate: { options: true },
      },
      'sections.shelter-nav': {
        populate: { options: true },
      },
    },
  },
} as const;

const shelterTypeComparisonPopulate = {
  comparisonSpecs: true,
} as const;

const articleListPopulate = {
  coverImage: true,
  tags: true,
} as const;

const articleDetailPopulate = {
  coverImage: true,
  tags: true,
  gallery: { populate: { file: true, cover: true } },
  seo: sharedSeoPopulate,
} as const;

export {
  homePagePopulate,
  globalPopulate,
  galleryBlockPopulate,
  shelterTypeListPopulate,
  shelterTypeDetailPopulate,
  shelterTypeComparisonPopulate,
  articleListPopulate,
  articleDetailPopulate,
};
