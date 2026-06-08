import type { ReactNode } from 'react';
import type { SwiperOptions } from 'swiper/types';

type TCarouselProps = {
  children: ReactNode;
  ariaLabel?: string;
  className?: string;
  slidesPerView?: SwiperOptions['slidesPerView'];
  spaceBetween?: number;
  loop?: boolean;
  breakpoints?: SwiperOptions['breakpoints'];
};

export type { TCarouselProps };
