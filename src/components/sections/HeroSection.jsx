'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { hero } from '@/data/greystoneData';
import { useModal } from '@/context/ModalContext';

export default function HeroSection() {
  const { openModal } = useModal();

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100svh-5rem)] scroll-mt-20 items-center overflow-hidden bg-[#163E30] text-white"
    >
      <Image
        src="/images/hero-house.png"
        alt=""
        fill
        sizes="max(100vw, calc((100svh - 5rem) * 1.778))"
        preload
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0d2a1f]/95 via-[#0d2a1f]/75 to-[#0d2a1f]/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 py-24 lg:px-10 lg:py-32">
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
          {hero.description}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => openModal('estimate')}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9EBD3] px-7 py-3.5 text-base font-semibold text-[#163E30] transition-colors hover:bg-white"
          >
            {hero.primaryButton}
            <ArrowRight size={18} strokeWidth={1.8} />
          </button>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 px-7 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10"
          >
            {hero.secondaryButton}
            <ArrowRight size={18} strokeWidth={1.8} />
          </a>
        </div>
      </div>
    </section>
  );
}
