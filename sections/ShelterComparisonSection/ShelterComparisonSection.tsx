import { getLocale } from 'next-intl/server';

import Button from '@/components/Button/Button';
import Carousel from '@/components/Carousel/Carousel';
import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { getGlobal, getShelterTypesForComparison } from '@/lib/strapi/strapi.api';
import type { TComparisonSpec } from '@/models/shared.model';
import type { TShelterType } from '@/models/shelterType.model';

import ComparisonSpecIcon from './ComparisonSpecIcon';
import {
  CARD_CLASS,
  CARD_HEADER_CLASS,
  CARD_HEADER_TITLE_CLASS,
  CTA_AREA_CLASS,
  CTA_BUTTON_CLASS,
  DESCRIPTION_CLASS,
  DESKTOP_GRID_CLASS,
  HEADER_CLASS,
  MOBILE_CAROUSEL_CLASS,
  SPEC_ICON_CLASS,
  SPEC_LABEL_CLASS,
  SPEC_ROW_CLASS,
  SPEC_VALUE_CLASS,
  SPECS_CLASS,
  TITLE_CLASS,
} from './ShelterComparisonSection.styles';
import type { TShelterComparisonSectionProps } from './ShelterComparisonSection.types';

const ShelterComparisonSection = async ({ data }: TShelterComparisonSectionProps) => {
  const { title, description, buttonLabel, options } = data;

  const locale = await getLocale();
  const [shelters, global] = await Promise.all([getShelterTypesForComparison({ locale }), getGlobal({ locale })]);

  if (shelters.length === 0) {
    return null;
  }

  const shelterListingSlug = global.shelterListingSlug;

  return (
    <SectionWrapper options={options}>
      <Container>
        <Reveal as="header" className={HEADER_CLASS}>
          <h2 className={TITLE_CLASS}>{title}</h2>
          {description && <p className={DESCRIPTION_CLASS}>{description}</p>}
        </Reveal>

        {}
        <div className={MOBILE_CAROUSEL_CLASS}>
          <Carousel ariaLabel={title} slidesPerView={1.1} spaceBetween={12}>
            {shelters.map((shelter) => (
              <ShelterCard
                key={shelter.id}
                shelter={shelter}
                ctaLabel={buttonLabel}
                shelterHref={shelterListingSlug ? `/${shelterListingSlug}/${shelter.slug}` : `/${shelter.slug}`}
              />
            ))}
          </Carousel>
        </div>

        {}
        <div
          className={DESKTOP_GRID_CLASS}
          style={{ gridTemplateColumns: `repeat(${shelters.length}, minmax(0, 1fr))` }}
        >
          {shelters.map((shelter, index) => (
            <Reveal key={shelter.id} delay={index * 0.08}>
              <ShelterCard
                shelter={shelter}
                ctaLabel={buttonLabel}
                shelterHref={shelterListingSlug ? `/${shelterListingSlug}/${shelter.slug}` : `/${shelter.slug}`}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
};

type TShelterCardProps = {
  shelter: TShelterType;
  ctaLabel: string | null;
  shelterHref: string;
};

const ShelterCard = ({ shelter, ctaLabel, shelterHref }: TShelterCardProps) => {
  const { name, comparisonSpecs } = shelter;

  return (
    <div className={CARD_CLASS}>
      <div className={CARD_HEADER_CLASS}>
        <h3 className={CARD_HEADER_TITLE_CLASS}>{name}</h3>
      </div>

      <ul className={SPECS_CLASS}>
        {comparisonSpecs.map((spec) => (
          <li key={spec.id}>
            <SpecRow spec={spec} />
          </li>
        ))}
      </ul>

      {ctaLabel && (
        <div className={CTA_AREA_CLASS}>
          <Button href={shelterHref} variant="secondary" className={CTA_BUTTON_CLASS}>
            {ctaLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

type TSpecRowProps = {
  spec: TComparisonSpec;
};

const SpecRow = ({ spec }: TSpecRowProps) => {
  const { iconKey, label, value } = spec;

  return (
    <div className={SPEC_ROW_CLASS}>
      <span className={SPEC_ICON_CLASS}>
        <ComparisonSpecIcon iconKey={iconKey} />
      </span>
      <p className={SPEC_LABEL_CLASS}>{label}</p>
      <p className={SPEC_VALUE_CLASS}>{value}</p>
    </div>
  );
};

export default ShelterComparisonSection;
