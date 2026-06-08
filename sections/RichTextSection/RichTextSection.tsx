import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import RichText from '@/components/RichText/RichText';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';

import { BODY_CLASS, TITLE_CLASS, WRAPPER_CLASS } from './RichTextSection.styles';
import type { TRichTextSectionProps } from './RichTextSection.types';

const RichTextSection = ({ data }: TRichTextSectionProps) => {
  const { title, body, options } = data;

  return (
    <SectionWrapper options={options}>
      <Container>
        <Reveal className={WRAPPER_CLASS}>
          {title && <h2 className={TITLE_CLASS}>{title}</h2>}
          <RichText content={body} className={BODY_CLASS} />
        </Reveal>
      </Container>
    </SectionWrapper>
  );
};

export default RichTextSection;
