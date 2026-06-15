import Carousel from '@/components/Carousel/Carousel';
import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';

import CertificateCard from './CertificateCard';
import { HEADER_WRAPPER_CLASS, SUBTITLE_CLASS, TITLE_CLASS } from './CertificatesSection.styles';
import type { TCertificatesSectionProps } from './CertificatesSection.types';

const CertificatesSection = ({ data }: TCertificatesSectionProps) => {
  const { buttonLabel, items, options, subtitle, title } = data;

  if (items.length === 0) {
    return null;
  }

  return (
    <SectionWrapper options={options}>
      <Container>
        <Reveal as="header" className={HEADER_WRAPPER_CLASS}>
          <h2 className={TITLE_CLASS}>{title}</h2>
          {subtitle && <p className={SUBTITLE_CLASS}>{subtitle}</p>}
        </Reveal>

        <Reveal className="md:hidden">
          <Carousel ariaLabel={title} slidesPerView={1} spaceBetween={20}>
            {items.map((item) => (
              <CertificateCard key={item.id} item={item} buttonLabel={buttonLabel} />
            ))}
          </Carousel>
        </Reveal>

        <Reveal as="ul" className="hidden md:flex md:flex-wrap md:justify-center md:gap-x-12 md:gap-y-[54px]">
          {items.map((item) => (
            <li key={item.id} className="cert-grid-item">
              <CertificateCard item={item} buttonLabel={buttonLabel} />
            </li>
          ))}
        </Reveal>
      </Container>
    </SectionWrapper>
  );
};

export default CertificatesSection;
