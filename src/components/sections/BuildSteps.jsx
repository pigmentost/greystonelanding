'use client';

import { useState } from 'react';
import { buildSteps, buildStepsIntro } from '@/data/greystoneData';
import ImagePlaceholder from '@/components/ui/ImagePlaceholder';

export default function BuildSteps() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = buildSteps ?? [];
  const intro = buildStepsIntro ?? {
    title: 'Как мы строим ваш дом',
    subtitle: 'От выбора и проверки участка до готового дома и вручения ключей.',
  };
  const activeStep = steps[activeIndex] ?? {};

  return (
    <section className="scroll-mt-20 bg-[#EFF7EF] py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
          {intro.title}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600">{intro.subtitle}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
          <ol className="space-y-2">
            {steps.map((step, index) => (
              <li key={step.number}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-current={index === activeIndex ? 'step' : undefined}
                  className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left transition-colors ${
                    index === activeIndex
                      ? 'bg-[#206644] text-white shadow-sm'
                      : 'bg-white text-[#163E30] hover:bg-[#C9EBD3]'
                  }`}
                >
                  <span
                    className={`text-sm font-semibold ${index === activeIndex ? 'text-white/70' : 'text-[#206644]'}`}
                  >
                    {step.number}
                  </span>
                  <span className="text-sm font-medium leading-5">{step.title}</span>
                </button>
              </li>
            ))}
          </ol>

          <div>
            <div key={`image-${activeIndex}`} className="fade-in relative overflow-hidden rounded-3xl">
              <ImagePlaceholder
                label={activeStep.imageLabel ?? 'Фото этапа строительства'}
                aspectRatio="aspect-[16/10]"
                className="rounded-3xl"
              />
              <div
                className="pointer-events-none absolute inset-0 transition-colors duration-500"
                style={{ backgroundColor: activeStep.tint ?? 'rgba(32, 102, 68, 0.16)' }}
                aria-hidden="true"
              />
            </div>

            <div key={`text-${activeIndex}`} className="fade-in mt-6 rounded-3xl bg-white p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#206644]">
                {activeStep.number ? `Этап ${activeStep.number}` : 'Этап строительства'}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-[#163E30]">
                {activeStep.title ?? ''}
              </h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {activeStep.description ?? ''}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
