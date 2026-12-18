'use client';

import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

const options = { align: 'start', containScroll: 'trimSnaps' };
const events = ['select', 'reInit', 'slidesInView'];

export default function useCarousel(itemCount, resetKey) {
  const [emblaRef, emblaApi] = useEmblaCarousel(options);
  const [visibleSlides, setVisibleSlides] = useState([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!emblaApi) return;

    function update(api) {
      setVisibleSlides(api.slidesInView());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    }

    events.forEach((event) => emblaApi.on(event, update));
    update(emblaApi);

    return () => events.forEach((event) => emblaApi.off(event, update));
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || resetKey === undefined) return;
    emblaApi.reInit();
    emblaApi.scrollTo(0, true);
  }, [emblaApi, resetKey]);

  const first = visibleSlides.length ? Math.min(...visibleSlides) + 1 : 1;
  const last = visibleSlides.length ? Math.max(...visibleSlides) + 1 : first;

  return {
    emblaRef,
    firstVisible: Math.min(first, itemCount),
    lastVisible: Math.min(last, itemCount),
    canScrollPrev,
    canScrollNext,
    scrollPrev: () => emblaApi?.scrollPrev(),
    scrollNext: () => emblaApi?.scrollNext(),
  };
}
