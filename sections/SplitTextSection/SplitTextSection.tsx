import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import RichText from '@/components/RichText/RichText';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { cn } from '@/utils/cn.util';

import { SPLIT_TEXT_CLASS, SPLIT_TEXT_SURFACE_CLASS } from './SplitTextSection.styles';
import type { TSplitTextSectionProps } from './SplitTextSection.types';

const SplitTextSection = ({ data }: TSplitTextSectionProps) => {
  const { title, body, options } = data;

  if (title === null && body === null) {
    return null;
  }

  const surface = options?.backgroundVariant === 'dark' ? 'dark' : 'light';
  const styles = SPLIT_TEXT_SURFACE_CLASS[surface];

  return (
    <SectionWrapper options={options}>
      <Container>
        <Reveal className={cn(SPLIT_TEXT_CLASS.root, styles.border)}>
          {title !== null && <h2 className={cn(SPLIT_TEXT_CLASS.title, styles.title)}>{title}</h2>}
          {body !== null && <RichText content={body} className={cn(SPLIT_TEXT_CLASS.body, styles.body)} />}
        </Reveal>
      </Container>
    </SectionWrapper>
  );
};

export default SplitTextSection;
