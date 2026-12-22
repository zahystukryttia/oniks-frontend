import Image from 'next/image';

import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import StatsList from '@/components/StatsList/StatsList';
import { FADE_IN } from '@/lib/animations/motion.constants';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

import { HEADER_WRAPPER_CLASS, STATS_LAYOUT_CLASS, SUBTITLE_CLASS, TITLE_CLASS } from './UkraineMapSection.styles';
import type { TUkraineMapSectionProps } from './UkraineMapSection.types';

const UkraineMapSection = ({ data }: TUkraineMapSectionProps) => {
  const { description, options, stats, title, ukraineMapImage } = data;

  const ukraineMapUrl = ukraineMapImage ? resolveStrapiMediaUrl(ukraineMapImage.url) : null;
  const hasStats = stats.length > 0;
  const isOnDarkSurface = options?.backgroundVariant === 'dark';

  return (
    <SectionWrapper options={options}>
      <Container className="2xl:max-w-287.5">
        <Reveal as="header" className={HEADER_WRAPPER_CLASS}>
          <h2 className={TITLE_CLASS}>{title}</h2>
          {description && <p className={SUBTITLE_CLASS}>{description}</p>}
        </Reveal>

        {}
        {hasStats && (
          <Reveal>
            <StatsList stats={stats} className={STATS_LAYOUT_CLASS} isDark={isOnDarkSurface} />
          </Reveal>
        )}

        {ukraineMapImage && ukraineMapUrl && (
          <Reveal variants={FADE_IN}>
            <Image
              src={ukraineMapUrl ?? ''}
              alt={ukraineMapImage.alternativeText || title}
              width={ukraineMapImage.width ?? 938}
              height={ukraineMapImage.height ?? 557}
              sizes="(max-width: 768px) 100vw, 940px"
              quality={75}
              className="mx-auto w-234.5"
            />
          </Reveal>
        )}
      </Container>
    </SectionWrapper>
  );
};

export default UkraineMapSection;
