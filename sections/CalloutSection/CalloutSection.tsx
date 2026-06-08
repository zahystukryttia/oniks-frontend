import Image from 'next/image';

import Button from '@/components/Button/Button';
import { BUTTON_ON_DARK_PRIMARY_CLASS, BUTTON_ON_DARK_SECONDARY_CLASS } from '@/components/Button/Button.styles';
import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { cn } from '@/utils/cn.util';

import {
  BACKGROUND_IMAGE_CLASS,
  BACKGROUND_OVERLAY_CLASS,
  BODY_CLASS,
  BODY_ON_DARK_CLASS,
  CONTENT_CLASS,
  CTA_GROUP_CLASS,
  ROOT_CLASS,
  TITLE_CLASS,
  TITLE_ON_DARK_CLASS,
} from './CalloutSection.styles';
import type { TCalloutSectionProps } from './CalloutSection.types';

const CalloutSection = ({ data }: TCalloutSectionProps) => {
  const { backgroundImage, body, options, primaryCta, secondaryCta, title } = data;

  const backgroundUrl = backgroundImage ? resolveStrapiMediaUrl(backgroundImage.url) : null;
  const hasCtas = primaryCta !== null || secondaryCta !== null;
  const hasBackgroundImage = backgroundUrl !== null;

  const isOnDarkSurface = hasBackgroundImage || options?.backgroundVariant === 'dark';

  return (
    <SectionWrapper options={options} className={ROOT_CLASS}>
      {hasBackgroundImage && (
        <>
          <Image
            src={backgroundUrl}
            alt={backgroundImage!.alternativeText ?? ''}
            fill
            sizes="100vw"
            className={BACKGROUND_IMAGE_CLASS}
          />
          <div className={BACKGROUND_OVERLAY_CLASS} aria-hidden />
        </>
      )}
      <Container>
        <Reveal as="div" className={CONTENT_CLASS}>
          {title && <h2 className={cn(TITLE_CLASS, isOnDarkSurface && TITLE_ON_DARK_CLASS)}>{title}</h2>}
          <p className={cn(BODY_CLASS, isOnDarkSurface && BODY_ON_DARK_CLASS)}>{body}</p>
          {hasCtas && (
            <div className={CTA_GROUP_CLASS}>
              {primaryCta && (
                <Button
                  href={primaryCta.href}
                  variant="primary"
                  size="lg"
                  isExternal={primaryCta.isExternal}
                  openInNewTab={primaryCta.openInNewTab}
                  className={isOnDarkSurface ? BUTTON_ON_DARK_PRIMARY_CLASS : undefined}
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
                  className={isOnDarkSurface ? BUTTON_ON_DARK_SECONDARY_CLASS : undefined}
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </Reveal>
      </Container>
    </SectionWrapper>
  );
};

export default CalloutSection;
