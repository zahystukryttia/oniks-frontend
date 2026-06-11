'use client';

import { useState } from 'react';

type TYoutubeEmbedProps = {
  src: string;
  className?: string;
};

const YoutubeEmbed = ({ src, className = 'h-full w-full' }: TYoutubeEmbedProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full bg-black">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white" />
        </div>
      )}
      <iframe
        key={src}
        src={src}
        className={className}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="YouTube video"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

export default YoutubeEmbed;
