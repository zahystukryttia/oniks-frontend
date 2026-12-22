import Image from 'next/image';

import Container from '@/components/Container/Container';
import Reveal from '@/components/Motion/Reveal';
import RichText from '@/components/RichText/RichText';
import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import SharedCtaButton from '@/components/SharedCtaButton/SharedCtaButton';
import Video from '@/components/Video/Video';
import YoutubeVideo from '@/components/YoutubeVideo/YoutubeVideo';
import { FADE_IN } from '@/lib/animations/motion.constants';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { isYouTubeUrl } from '@/lib/youtube.util';
import { cn } from '@/utils/cn.util';

import { DEFAULT_VIDEO_ARIA_LABEL } from './AboutSection.constants';
import {
  BODY_CLASS,
  CARD_SURFACE_CLASS,
  CTA_WRAPPER_CLASS,
  GRID_CLASS,
  IMAGE_CLASS,
  MOBILE_CTA_WRAPPER_CLASS,
  MEDIA_COLUMN_CLASS,
  MEDIA_LEFT_CLASS,
  TEXT_COLUMN_CLASS,
  TITLE_CLASS,
} from './AboutSection.styles';
import type { TAboutSectionProps } from './AboutSection.types';

const AboutSection = ({ data }: TAboutSectionProps) => {
  const { body, contentSurface, cta, media, mediaPoster, videoUrl, mediaPosition, options, title } = data;

  const isYoutube = videoUrl !== null && videoUrl !== undefined && isYouTubeUrl(videoUrl);
  const mediaIsVideo = media !== null && isStrapiVideo(media);
  const mediaUrl = media ? resolveStrapiMediaUrl(media.url) : null;
  const posterUrl = mediaPoster ? (resolveStrapiMediaUrl(mediaPoster.url) ?? undefined) : undefined;

  return (
    <SectionWrapper options={options}>
      <Container>
        <div
          className={cn(
            GRID_CLASS,
            contentSurface === 'card' && CARD_SURFACE_CLASS,
            mediaPosition === 'left' && MEDIA_LEFT_CLASS
          )}
        >
          <Reveal as="div" className={TEXT_COLUMN_CLASS}>
            <h2 className={TITLE_CLASS}>{title}</h2>
            {body != null && <RichText content={body} className={BODY_CLASS} />}
            {cta && (
              <div className={CTA_WRAPPER_CLASS}>
                <SharedCtaButton cta={cta} />
              </div>
            )}
          </Reveal>

          <Reveal as="div" className={MEDIA_COLUMN_CLASS} variants={FADE_IN}>
            {isYoutube && videoUrl && <YoutubeVideo videoUrl={videoUrl} posterUrl={posterUrl} />}
            {!isYoutube && mediaIsVideo && mediaUrl && (
              <Video
                src={mediaUrl}
                posterUrl={posterUrl}
                ariaLabel={media!.alternativeText ?? DEFAULT_VIDEO_ARIA_LABEL}
                className="h-full w-full"
              />
            )}
            {!isYoutube && !mediaIsVideo && media && mediaUrl && (
              <Image
                src={mediaUrl}
                alt={media.alternativeText || title}
                width={media.width ?? 1200}
                height={media.height ?? 900}
                className={IMAGE_CLASS}
              />
            )}
          </Reveal>
          {cta && (
            <div className={MOBILE_CTA_WRAPPER_CLASS}>
              <SharedCtaButton cta={cta} />
            </div>
          )}
        </div>
      </Container>
    </SectionWrapper>
  );
};

export default AboutSection;
