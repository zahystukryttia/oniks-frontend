'use client';

import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import ProjectListItem from '@/components/ProjectListItem/ProjectListItem';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';

import { DIVIDER_CLASS, HEADER_WRAPPER_CLASS, SUBTITLE_CLASS, TITLE_CLASS } from './ProjectsSection.styles';
import type { TProjectsSectionProps } from './ProjectsSection.types';

const ProjectsSection = ({ data }: TProjectsSectionProps) => {
  const { title, subtitle, items = [], options } = data;

  if (items.length === 0) {
    return null;
  }

  return (
    <SectionWrapper options={options}>
      <Container>
        {(title || subtitle) && (
          <Reveal as="header" className={HEADER_WRAPPER_CLASS}>
            {title && <h2 className={TITLE_CLASS}>{title}</h2>}
            {subtitle && <p className={SUBTITLE_CLASS}>{subtitle}</p>}
          </Reveal>
        )}

        <div className={DIVIDER_CLASS}>
          {items.map((item, index) => (
            <Reveal key={item.id} amount={0.1}>
              <ProjectListItem item={item} isReversed={index % 2 !== 0} />
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default ProjectsSection;
