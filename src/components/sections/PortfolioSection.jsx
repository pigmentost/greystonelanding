'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { builtHouses, portfolioIntro } from '@/data/greystoneData';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import { useModal } from '@/context/ModalContext';

const filters = [
  { id: 'all', label: portfolioIntro?.filters?.[0] ?? 'Все' },
  { id: 'one', label: portfolioIntro?.filters?.[1] ?? 'Одноэтажные', floors: 1 },
  { id: 'two', label: portfolioIntro?.filters?.[2] ?? 'Двухэтажные', floors: 2 },
];

export default function PortfolioSection() {
  const { openModal } = useModal();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const houses = builtHouses ?? [];
  const visibleHouses = houses.filter((house) => {
    const currentFilter = filters.find((filter) => filter.id === activeFilter);
    return !currentFilter?.floors || house.floors === currentFilter.floors;
  });

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
  });

  const handleSelect = useCallback(() => {
    if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(0);
  }, [emblaApi, activeFilter]);

  useEffect(() => {
    if (!emblaApi) return undefined;
    emblaApi.on('select', handleSelect);
    emblaApi.on('reInit', handleSelect);
    return () => {
      emblaApi.off('select', handleSelect);
      emblaApi.off('reInit', handleSelect);
    };
  }, [emblaApi, handleSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const firstVisible = visibleHouses.length ? selectedIndex + 1 : 0;
  const lastVisible = Math.min(selectedIndex + 2, visibleHouses.length);

  return (
    <section id="built-homes" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
              {portfolioIntro?.title ?? 'Реализованные проекты'}
            </h2>
            <p className="mt-3 text-base text-stone-600">
              {portfolioIntro?.subtitle ?? 'Посмотрите, как выглядят дома после завершения строительства.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openModal('discuss')}
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#206644] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#163E30]"
          >
            {portfolioIntro?.cta ?? 'Подобрать проект'}
            <ArrowRight size={17} strokeWidth={1.8} />
          </button>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр по этажности">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                aria-pressed={activeFilter === filter.id}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-[#163E30] text-white'
                    : 'bg-[#EFF7EF] text-[#163E30] hover:bg-[#C9EBD3]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-stone-500">
              {firstVisible}–{lastVisible} из {visibleHouses.length}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Предыдущие объекты"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-[#163E30] transition-colors hover:border-[#206644] hover:bg-[#C9EBD3]"
              >
                <ChevronLeft size={19} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Следующие объекты"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-[#163E30] transition-colors hover:border-[#206644] hover:bg-[#C9EBD3]"
              >
                <ChevronRight size={19} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {visibleHouses.map((house) => (
              <article
                key={house.id}
                className="min-w-0 shrink-0 grow-0 basis-[85%] sm:basis-[calc((100%_-_1.25rem)/2)]"
              >
                <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white transition-shadow hover:shadow-lg">
                  <div className="relative">
                    <ImagePlaceholder
                      label={house.imageLabel}
                      aspectRatio="aspect-[4/3]"
                      className="rounded-t-3xl"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#163E30] shadow-sm">
                      {house.floors === 1 ? '1 этаж' : '2 этажа'}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-2xl font-semibold text-[#163E30]">{house.title}</h3>
                    <p className="mt-2 text-sm text-stone-500">
                      {house.location} • {house.area}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-stone-600">{house.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
