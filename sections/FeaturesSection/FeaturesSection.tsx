import Button from '@/components/Button/Button';
import Carousel from '@/components/Carousel/Carousel';
import Container from '@/components/Container/Container';
import FeatureCard from '@/components/FeatureCard/FeatureCard';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { cn } from '@/utils/cn.util';

import {
  CTA_GROUP_CLASS,
  GRID_CLASS,
  GRID_CLASS_FOUR_UP,
  HEADER_WRAPPER_CLASS,
  SUBTITLE_CLASS,
  TITLE_CLASS,
} from './FeaturesSection.styles';
import type { TFeaturesSectionProps } from './FeaturesSection.types';

const FeaturesSection = ({ data }: TFeaturesSectionProps) => {
  const { cardAlignment, iconSize, items, options, primaryCta, secondaryCta, subtitle, title, typographyVariant } =
    data;

  const isDark = options?.backgroundVariant === 'dark';
  const hasCtas = primaryCta !== null || secondaryCta !== null;

  if (items.length === 0) {
    return null;
  }

  const gridClass = items.length === 4 ? GRID_CLASS_FOUR_UP : GRID_CLASS;

  return (
    <SectionWrapper options={options}>
      <Container>
        <Reveal as="header" className={HEADER_WRAPPER_CLASS}>
          <h2 className={cn(TITLE_CLASS, isDark && 'text-text-inverse')}>{title}</h2>
          {subtitle && <p className={cn(SUBTITLE_CLASS, isDark && 'text-text-inverse/70')}>{subtitle}</p>}
        </Reveal>

        <Reveal className="md:hidden">
          <Carousel ariaLabel={title} slidesPerView={1} spaceBetween={20}>
            {items.map((item) => (
              <FeatureCard
                key={item.id}
                item={item}
                alignment={cardAlignment}
                iconSize={iconSize}
                typographyVariant={typographyVariant}
                isDark={isDark}
              />
            ))}
          </Carousel>
        </Reveal>

        <Reveal as="ul" className={cn(gridClass, 'hidden md:grid')}>
          {items.map((item) => (
            <li key={item.id}>
              <FeatureCard
                item={item}
                alignment={cardAlignment}
                iconSize={iconSize}
                typographyVariant={typographyVariant}
                isDark={isDark}
              />
            </li>
          ))}
        </Reveal>

        {hasCtas && (
          <Reveal as="div" className={CTA_GROUP_CLASS}>
            {primaryCta && (
              <Button
                href={primaryCta.href}
                variant="primary"
                size="lg"
                isExternal={primaryCta.isExternal}
                openInNewTab={primaryCta.openInNewTab}
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button
                href={secondaryCta.href}
                variant="secondary"
                size="lg"
                isExternal={secondaryCta.isExternal}
                openInNewTab={secondaryCta.openInNewTab}
              >
                {secondaryCta.label}
              </Button>
            )}
          </Reveal>
        )}
      </Container>
    </SectionWrapper>
  );
};

export default FeaturesSection;
