'use client';

import { useState } from 'react';

import Button from '@/components/Button/Button';
import { BUTTON_SIZE } from '@/components/Button/Button.constants';
import Carousel from '@/components/Carousel/Carousel';
import Container from '@/components/Container/Container';
import GalleryModal from '@/components/GalleryModal/GalleryModal';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';

import { CTA_WRAPPER_CLASS, HEADER_WRAPPER_CLASS, SUBTITLE_CLASS, TITLE_CLASS } from './GallerySection.styles';
import type { TGallerySectionProps } from './GallerySection.types';
import GallerySlide from './GallerySlide';

const GallerySection = ({ data }: TGallerySectionProps) => {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const { galleryBlock, options } = data;

  const title = data.title ?? galleryBlock?.title ?? null;
  const subtitle = data.subtitle ?? galleryBlock?.subtitle ?? null;
  const items = data.items?.length ? data.items : (galleryBlock?.items ?? []);
  const viewAllCta =
    data.viewAllCtaRef ?? data.viewAllCta ?? galleryBlock?.viewAllCtaRef ?? galleryBlock?.viewAllCta ?? null;

  if (items.length === 0 || !title) {
    return null;
  }

  return (
    <>
      <SectionWrapper options={options}>
        <Container>
          <Reveal as="header" className={HEADER_WRAPPER_CLASS}>
            <h2 className={TITLE_CLASS}>{title}</h2>
            {subtitle && <p className={SUBTITLE_CLASS}>{subtitle}</p>}
          </Reveal>

          <Carousel
            ariaLabel={title}
            slidesPerView={1}
            spaceBetween={20}
            breakpoints={{ 1024: { slidesPerView: 2, spaceBetween: 20 } }}
          >
            {items.map((item, index) => (
              <GallerySlide key={item.id} item={item} onClick={() => setModalIndex(index)} />
            ))}
          </Carousel>

          {viewAllCta && (
            <Reveal as="div" className={CTA_WRAPPER_CLASS}>
              <Button
                href={viewAllCta.href}
                size={BUTTON_SIZE.Lg}
                variant={viewAllCta.variant}
                isExternal={viewAllCta.isExternal}
                openInNewTab={viewAllCta.openInNewTab}
              >
                {viewAllCta.label}
              </Button>
            </Reveal>
          )}
        </Container>
      </SectionWrapper>

      {modalIndex !== null && (
        <GalleryModal
          key={modalIndex}
          items={items}
          initialIndex={modalIndex}
          isOpen
          onClose={() => setModalIndex(null)}
        />
      )}
    </>
  );
};

export default GallerySection;
