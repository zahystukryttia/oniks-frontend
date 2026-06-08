import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

import VideoPlayer from './VideoPlayer';
import { SECTION_CLASS } from './VideoSection.styles';
import type { TVideoSectionProps } from './VideoSection.types';

const VideoSection = ({ data }: TVideoSectionProps) => {
  const { video } = data;

  if (!video?.url) return null;

  const videoUrl = resolveStrapiMediaUrl(video.url)!;

  return (
    <SectionWrapper className={SECTION_CLASS}>
      <VideoPlayer src={videoUrl} />
    </SectionWrapper>
  );
};

export default VideoSection;
