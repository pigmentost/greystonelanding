'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { houseAnatomy } from '@/data/greystoneData';
import ProjectImage from '@/components/ui/ProjectImage';

function getPopupTransform(x) {
  if (x < 25) return 'translate(0, -100%)';
  if (x > 75) return 'translate(-100%, -100%)';
  return 'translate(-50%, -100%)';
}

export default function HouseAnatomy() {
  const [activeId, setActiveId] = useState(null);
  const points = houseAnatomy?.points ?? [];
  const activePoint = points.find((point) => point.id === activeId);

  return (
    <section className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
          {houseAnatomy?.title ?? 'Из чего построен ваш дом'}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600">
          {houseAnatomy?.hint ??
            'Наведите на точку, чтобы узнать о технологии. На телефоне нажмите на точку.'}
        </p>

        <div className="relative mx-auto mt-10 max-w-[1100px]">
          <ProjectImage
            projectId="gs-160"
            alt="Визуализация дома GS-160 с узлами конструкции"
            sizes="(min-width: 1180px) 1100px, 100vw"
            className="rounded-3xl"
          />

          {points.map((point) => (
            <button
              key={point.id}
              type="button"
              aria-label={point.title}
              aria-expanded={activeId === point.id}
              onMouseEnter={() => setActiveId(point.id)}
              onMouseLeave={() =>
                setActiveId((current) => (current === point.id ? null : current))
              }
              onFocus={() => setActiveId(point.id)}
              onBlur={() => setActiveId((current) => (current === point.id ? null : current))}
              onClick={() => setActiveId(point.id)}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="relative flex h-9 w-9 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#206644]/25" />
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#206644] text-white shadow-lg transition-transform hover:scale-110">
                  <Plus size={17} strokeWidth={2} />
                </span>
              </span>
            </button>
          ))}

          {activePoint && (
            <div
              className="pointer-events-none absolute z-20 w-64 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-stone-200"
              style={{
                left: `${activePoint.x}%`,
                top: `calc(${activePoint.y}% - 24px)`,
                transform: getPopupTransform(activePoint.x),
              }}
              role="status"
            >
              <p className="text-base font-semibold text-[#163E30]">{activePoint.title}</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">{activePoint.text}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
