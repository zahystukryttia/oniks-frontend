import type { TStrapiVideoBlock } from '@/models/section.model';

type TVideoSectionProps = {
  data: TStrapiVideoBlock;
};

type TVideoPlayerProps = {
  src: string;
};

export type { TVideoSectionProps, TVideoPlayerProps };
