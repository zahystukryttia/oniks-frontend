'use client';

import { Children, isValidElement, useId, useRef, useState } from 'react';
import type { Swiper as TSwiperInstance } from 'swiper';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import { cn } from '@/utils/cn.util';

import { BULLET_ACTIVE_CLASS, BULLET_CLASS, DEFAULT_LOOP, DEFAULT_SPACE_BETWEEN } from './Carousel.constants';
import {
  ARROW_BUTTON_BASE_CLASS,
  ARROW_NEXT_CLASS,
  ARROW_PREV_CLASS,
  BOTTOM_CONTROLS_CLASS,
  MOBILE_ARROW_BUTTON_CLASS,
  PAGINATION_CLASS,
  ROOT_CLASS,
  SWIPER_CLASS,
} from './Carousel.styles';
import type { TCarouselProps } from './Carousel.types';

const Carousel = ({
  children,
  ariaLabel,
  className,
  slidesPerView,
  spaceBetween = DEFAULT_SPACE_BETWEEN,
  loop = DEFAULT_LOOP,
  breakpoints,
}: TCarouselProps) => {
  const swiperRef = useRef<TSwiperInstance | null>(null);
  const safeId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const paginationContainerClass = `carousel-pagination-${safeId}`;
  const paginationSelector = `.${paginationContainerClass}`;

  const [isInitialized, setIsInitialized] = useState(false);

  const slides = Children.toArray(children).filter(isValidElement);

  if (slides.length === 0) {
    return null;
  }

  const handlePrev = () => {
    swiperRef.current?.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.slideNext();
  };

  return (
    <div className={cn(ROOT_CLASS, className)}>
      <button
        type="button"
        onClick={handlePrev}
        className={cn(ARROW_BUTTON_BASE_CLASS, ARROW_PREV_CLASS)}
        aria-label="Previous slide"
      >
        <ArrowIcon direction="left" />
      </button>

      <Swiper
        modules={[Pagination]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onAfterInit={() => {
          setIsInitialized(true);
        }}
        pagination={{
          el: paginationSelector,
          clickable: true,
          bulletClass: BULLET_CLASS,
          bulletActiveClass: BULLET_ACTIVE_CLASS,
        }}
        slidesPerView={slidesPerView}
        spaceBetween={spaceBetween}
        loop={loop}
        breakpoints={breakpoints}
        a11y={{ enabled: true }}
        className={cn(SWIPER_CLASS, 'transition-opacity duration-300', isInitialized ? 'opacity-100' : 'opacity-0')}
        aria-label={ariaLabel}
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.key ?? undefined} className="flex h-auto! items-stretch">
            {slide}
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        type="button"
        onClick={handleNext}
        className={cn(ARROW_BUTTON_BASE_CLASS, ARROW_NEXT_CLASS)}
        aria-label="Next slide"
      >
        <ArrowIcon direction="right" />
      </button>

      {}
      <div className={BOTTOM_CONTROLS_CLASS}>
        <button type="button" onClick={handlePrev} className={MOBILE_ARROW_BUTTON_CLASS} aria-label="Previous slide">
          <ArrowIcon direction="left" />
        </button>
        <div className={cn(paginationContainerClass, PAGINATION_CLASS)} />
        <button type="button" onClick={handleNext} className={MOBILE_ARROW_BUTTON_CLASS} aria-label="Next slide">
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
