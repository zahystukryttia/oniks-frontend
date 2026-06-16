import SectionWrapper from '@/components/SectionWrapper/SectionWrapper';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';

import VideoPlayer from './VideoPlayer';
import { SECTION_CLASS } from './VideoSection.styles';
import type { TVideoSectionProps } from './VideoSection.types';
import YoutubeBackground from './YoutubeBackground';

const VideoSection = ({ data }: TVideoSectionProps) => {
  const { video, youtubeUrl, options } = data;

  if (youtubeUrl) {
    return (
      <SectionWrapper options={options} className={SECTION_CLASS}>
        <YoutubeBackground youtubeUrl={youtubeUrl} />
      </SectionWrapper>
    );
  }

  if (!video?.url) return null;

  const videoUrl = resolveStrapiMediaUrl(video.url)!;

  return (
    <SectionWrapper options={options} className={SECTION_CLASS}>
      <VideoPlayer src={videoUrl} />
    </SectionWrapper>
  );
};

export default VideoSection;
