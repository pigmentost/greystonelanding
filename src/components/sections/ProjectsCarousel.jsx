'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projects, projectsIntro } from '@/data/greystoneData';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';
import { useModal } from '@/context/ModalContext';

export default function ProjectsCarousel() {
  const { openModal } = useModal();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleSelect = useCallback(() => {
    if (emblaApi) setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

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

  const firstVisible = selectedIndex + 1;
  const lastVisible = Math.min(selectedIndex + 3, projects.length);

  return (
    <section id="projects" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
              {projectsIntro.title}
            </h2>
            <p className="mt-3 text-base text-stone-600">{projectsIntro.subtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-stone-500">
              {firstVisible}–{lastVisible} из {projects.length}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Предыдущие проекты"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-[#163E30] transition-colors hover:border-[#206644] hover:bg-[#C9EBD3]"
              >
                <ChevronLeft size={19} strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Следующие проекты"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 text-[#163E30] transition-colors hover:border-[#206644] hover:bg-[#C9EBD3]"
              >
                <ChevronRight size={19} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-5">
            {projects.map((project) => (
              <article
                key={project.id}
                className="min-w-0 shrink-0 grow-0 basis-[85%] sm:basis-[calc((100%_-_1.25rem)/2)] lg:basis-[calc((100%_-_2.5rem)/3)]"
              >
                <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white transition-shadow hover:shadow-lg">
                  <div className="relative">
                    <ImagePlaceholder
                      label={project.imageLabel}
                      aspectRatio="aspect-[4/3]"
                      className="rounded-t-3xl"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#163E30] shadow-sm">
                      {project.area}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-2xl font-semibold text-[#163E30]">{project.name}</h3>
                      <span className="text-sm text-stone-500">{project.bedrooms}</span>
                    </div>
                    <p className="mt-4 text-lg font-medium text-[#206644]">{project.price}</p>

                    <button
                      type="button"
                      onClick={() => openModal('project', { project })}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#206644] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#163E30]"
                    >
                      Подробнее
                      <ArrowRight size={17} strokeWidth={1.8} />
                    </button>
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
