import Image from 'next/image';

import Button from '@/components/Button/Button';
import { BUTTON_ON_DARK_PRIMARY_CLASS, BUTTON_ON_DARK_SECONDARY_CLASS } from '@/components/Button/Button.styles';
import Container from '@/components/Container/Container';
import ChevronLeftIcon from '@/components/icons/ChevronLeftIcon';
import Reveal from '@/components/Motion/Reveal';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import StatsList from '@/components/StatsList/StatsList';
import Video from '@/components/Video/Video';
import { FADE_IN, FADE_IN_UP_SUBTLE } from '@/lib/animations/motion.constants';
import { Link } from '@/lib/i18n/navigation';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { cn } from '@/utils/cn.util';

import { DEFAULT_VIDEO_ARIA_LABEL } from './HeroSection.constants';
import {
  BREADCRUMB_DESKTOP_REVEAL_CLASS,
  BREADCRUMB_LINK_BASE_CLASS,
  BREADCRUMB_LINK_DARK_CLASS,
  BREADCRUMB_LINK_LIGHT_CLASS,
  BREADCRUMB_LINK_MOBILE_BASE_CLASS,
  CONTAINER_NO_MEDIA_PADDING_CLASS,
  CONTENT_GRID_CLASS,
  CONTENT_GRID_WITH_MEDIA_CLASS,
  CTA_GROUP_CLASS,
  HERO_BACKGROUND_IMAGE_CLASS,
  HERO_BACKGROUND_OVERLAY_CLASS,
  HERO_DEFAULT_BG_CLASS,
  HERO_HAS_BG_IMAGE_CLASS,
  HERO_PADDING_CLASS,
  HERO_TEXT_ON_DARK_CLASS,
  IMAGE_CLASS,
  MEDIA_COLUMN_CLASS,
  MOBILE_CTA_CLASS,
  STATS_LAYOUT_CLASS,
  SUBTITLE_CLASS,
  TEXT_COLUMN_CLASS,
  TEXT_COLUMN_NO_MEDIA_MAX_WIDTH_CLASS,
  TITLE_CLASS,
} from './HeroSection.styles';
import type { THeroSectionProps } from './HeroSection.types';

const HeroSection = ({ data }: THeroSectionProps) => {
  const {
    backgroundImage,
    breadcrumb,
    media,
    mediaPoster,
    options,
    primaryCta,
    secondaryCta,
    stats,
    subtitle,
    textMaxWidth,
    title,
  } = data;

  const mediaIsVideo = media !== null && isStrapiVideo(media);
  const mediaUrl = media ? resolveStrapiMediaUrl(media.url) : null;
  const posterUrl = mediaPoster ? (resolveStrapiMediaUrl(mediaPoster.url) ?? undefined) : undefined;
  const backgroundUrl = backgroundImage ? resolveStrapiMediaUrl(backgroundImage.url) : null;

  const hasCtas = primaryCta !== null || secondaryCta !== null;
  const hasStats = stats.length > 0;
  const hasMedia = media !== null && mediaUrl !== null;
  const hasBackgroundImage = backgroundUrl !== null;

  const isOnDarkSurface = hasBackgroundImage || options?.backgroundVariant === 'dark';

  const primaryCtaClassName = isOnDarkSurface ? BUTTON_ON_DARK_PRIMARY_CLASS : undefined;
  const secondaryCtaClassName = isOnDarkSurface ? BUTTON_ON_DARK_SECONDARY_CLASS : undefined;

  const breadcrumbLinkClass = isOnDarkSurface ? BREADCRUMB_LINK_DARK_CLASS : BREADCRUMB_LINK_LIGHT_CLASS;

  return (
    <SectionWrapper
      options={options}
      className={cn(
        HERO_PADDING_CLASS,
        !options?.backgroundVariant && !hasBackgroundImage && HERO_DEFAULT_BG_CLASS,
        hasBackgroundImage && HERO_HAS_BG_IMAGE_CLASS
      )}
    >
      {hasBackgroundImage && (
        <>
          <Image
            src={backgroundUrl}
            alt={backgroundImage!.alternativeText ?? ''}
            fill
            priority
            sizes="100vw"
            className={HERO_BACKGROUND_IMAGE_CLASS}
          />
          <div className={HERO_BACKGROUND_OVERLAY_CLASS} aria-hidden />
        </>
      )}
      <Container className={cn(!hasMedia && CONTAINER_NO_MEDIA_PADDING_CLASS)}>
        {breadcrumb && (
          <Reveal className={BREADCRUMB_DESKTOP_REVEAL_CLASS}>
            <Link href={breadcrumb.href} className={cn(BREADCRUMB_LINK_BASE_CLASS, breadcrumbLinkClass)}>
              <ChevronLeftIcon />
              {breadcrumb.label}
            </Link>
          </Reveal>
        )}

        <div className={cn(CONTENT_GRID_CLASS, hasMedia && CONTENT_GRID_WITH_MEDIA_CLASS)}>
          <Reveal
            as="div"
            className={cn(
              TEXT_COLUMN_CLASS,
              !hasMedia && TEXT_COLUMN_NO_MEDIA_MAX_WIDTH_CLASS[textMaxWidth ?? 'narrow'],
              isOnDarkSurface && HERO_TEXT_ON_DARK_CLASS
            )}
            variants={FADE_IN_UP_SUBTLE}
          >
            {breadcrumb && (
              <Link href={breadcrumb.href} className={cn(BREADCRUMB_LINK_MOBILE_BASE_CLASS, breadcrumbLinkClass)}>
                <ChevronLeftIcon />
                {breadcrumb.label}
              </Link>
            )}
            <h1 className={cn(TITLE_CLASS, isOnDarkSurface && HERO_TEXT_ON_DARK_CLASS)}>{title}</h1>
            {subtitle && <p className={cn(SUBTITLE_CLASS, isOnDarkSurface && HERO_TEXT_ON_DARK_CLASS)}>{subtitle}</p>}
            {hasCtas && (
              <div className={CTA_GROUP_CLASS}>
                {primaryCta && (
                  <Button
                    href={primaryCta.href}
                    variant="primary"
                    size="lg"
                    isExternal={primaryCta.isExternal}
                    openInNewTab={primaryCta.openInNewTab}
                    className={primaryCtaClassName}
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
                    className={secondaryCtaClassName}
                  >
                    {secondaryCta.label}
                  </Button>
                )}
              </div>
            )}
          </Reveal>

          {hasMedia && (
            <Reveal as="div" className={MEDIA_COLUMN_CLASS} variants={FADE_IN}>
              {mediaIsVideo && (
                <Video
                  src={mediaUrl}
                  posterUrl={posterUrl}
                  ariaLabel={media!.alternativeText ?? DEFAULT_VIDEO_ARIA_LABEL}
                  className="h-full w-full"
                />
              )}
              {!mediaIsVideo && media && (
                <Image
                  src={mediaUrl}
                  alt={media.alternativeText ?? ''}
                  width={media.width ?? 1200}
                  height={media.height ?? 900}
                  className={IMAGE_CLASS}
                />
              )}
            </Reveal>
          )}
        </div>
        {hasCtas && (
          <div className={MOBILE_CTA_CLASS}>
            {primaryCta && (
              <Button
                href={primaryCta.href}
                variant="primary"
                size="lg"
                isExternal={primaryCta.isExternal}
                openInNewTab={primaryCta.openInNewTab}
                className={primaryCtaClassName}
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
                className={secondaryCtaClassName}
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}

        {hasStats && (
          <Reveal>
            <StatsList
              stats={stats}
              className={STATS_LAYOUT_CLASS}
              isDark={isOnDarkSurface}
              gradientBorder={isOnDarkSurface}
            />
          </Reveal>
        )}
      </Container>
    </SectionWrapper>
  );
};

export default HeroSection;
