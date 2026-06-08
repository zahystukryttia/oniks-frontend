import { getLocale } from 'next-intl/server';

import Button from '@/components/Button/Button';
import Carousel from '@/components/Carousel/Carousel';
import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import RichText from '@/components/RichText/RichText';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import ShelterTypeCard from '@/components/ShelterTypeCard/ShelterTypeCard';
import ShelterTypeListCard from '@/components/ShelterTypeListCard/ShelterTypeListCard';
import { getGlobal } from '@/lib/strapi/strapi.api';

import {
  CAROUSEL_HEADER_CLASS,
  INLINE_CTA_BUTTON_CLASS,
  INLINE_CTA_CLASS,
  INLINE_CTA_CONTENT_CLASS,
  INLINE_CTA_SUBTITLE_CLASS,
  INLINE_CTA_TITLE_CLASS,
  LIST_CLASS,
  LIST_HEADER_CLASS,
  LIST_HEADER_TEXT_CLASS,
  SUBTITLE_CLASS,
  TITLE_CLASS,
} from './ShelterTypesSection.styles';
import type { TShelterTypesSectionProps } from './ShelterTypesSection.types';

const ShelterTypesSection = async ({ data }: TShelterTypesSectionProps) => {
  const {
    items,
    options,
    body,
    title,
    layout,
    featuredLabel,
    buttonLabel,
    inlineCta,
    inlineCtaTitle,
    inlineCtaSubtitle,
  } = data;

  const isList = layout === 'list';

  if (items.length === 0) {
    return null;
  }

  const locale = await getLocale();
  const global = await getGlobal({ locale });
  const shelterListingSlug = global.shelterListingSlug;

  return (
    <SectionWrapper options={options} className={!isList ? 'overflow-hidden' : undefined}>
      <Container>
        {isList ? (
          <>
            <Reveal as="header" className={LIST_HEADER_CLASS}>
              <h2 className={TITLE_CLASS}>{title}</h2>
              {body !== null && (
                <div className={LIST_HEADER_TEXT_CLASS}>
                  <RichText content={body} className={SUBTITLE_CLASS} />
                </div>
              )}
            </Reveal>

            <ul className={LIST_CLASS}>
              {items.map((item, index) => (
                <li key={item.id}>
                  <Reveal>
                    <ShelterTypeListCard
                      item={item}
                      imagePosition={index % 2 === 0 ? 'left' : 'right'}
                      featuredLabel={featuredLabel}
                      shelterHref={shelterListingSlug ? `/${shelterListingSlug}/${item.slug}` : `/${item.slug}`}
                      buttonLabel={buttonLabel}
                    />
                  </Reveal>
                </li>
              ))}
            </ul>

            {inlineCta && (
              <Reveal>
                <div className={INLINE_CTA_CLASS}>
                  <div className={INLINE_CTA_CONTENT_CLASS}>
                    {inlineCtaTitle && <h3 className={INLINE_CTA_TITLE_CLASS}>{inlineCtaTitle}</h3>}
                    {inlineCtaSubtitle && <p className={INLINE_CTA_SUBTITLE_CLASS}>{inlineCtaSubtitle}</p>}
                  </div>
                  <Button
                    href={inlineCta.href}
                    variant={inlineCta.variant}
                    isExternal={inlineCta.isExternal}
                    openInNewTab={inlineCta.openInNewTab}
                    className={INLINE_CTA_BUTTON_CLASS}
                  >
                    {inlineCta.label}
                  </Button>
                </div>
              </Reveal>
            )}
          </>
        ) : (
          <>
            <Reveal as="header" className={CAROUSEL_HEADER_CLASS}>
              <h2 className={TITLE_CLASS}>{title}</h2>
            </Reveal>

            <Reveal>
              <Carousel
                ariaLabel={title}
                slidesPerView={1}
                spaceBetween={20}
                breakpoints={{ 768: { slidesPerView: 2, spaceBetween: 32 } }}
              >
                {items.map((item) => (
                  <ShelterTypeCard
                    key={item.id}
                    item={item}
                    shelterHref={shelterListingSlug ? `/${shelterListingSlug}/${item.slug}` : `/${item.slug}`}
                    buttonLabel={buttonLabel}
                  />
                ))}
              </Carousel>
            </Reveal>
          </>
        )}
      </Container>
    </SectionWrapper>
  );
};

export default ShelterTypesSection;
