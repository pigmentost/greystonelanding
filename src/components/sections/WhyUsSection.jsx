'use client';

import { ArrowRight, Check, Home, Ruler, Shield, Wallet } from 'lucide-react';
import { whyUs } from '@/data/greystoneData';
import { useModal } from '@/context/ModalContext';

const icons = [Shield, Ruler, Wallet, Home];

export default function WhyUsSection() {
  const { openModal } = useModal();

  return (
    <section id="about" className="scroll-mt-20 bg-[#C9EBD3] py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
          {whyUs.title}
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-[#206644] p-8 text-white shadow-sm lg:row-span-2 lg:p-10">
            <div className="space-y-8">
              {whyUs.stats.map((stat) => (
                <div key={stat.label} className="border-b border-white/20 pb-6 last:border-0 last:pb-0">
                  <p className="text-4xl font-semibold tracking-tight sm:text-5xl">{stat.value}</p>
                  <p className="mt-2 text-lg font-medium">{stat.label}</p>
                  <p className="mt-2 text-sm leading-6 text-white/70">{stat.description}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => openModal('discuss')}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#163E30] transition-colors hover:bg-[#C9EBD3]"
            >
              {whyUs.cta}
              <ArrowRight size={17} strokeWidth={1.8} />
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
            {whyUs.advantages.map((advantage, index) => {
              const Icon = icons[index % icons.length];
              return (
                <article
                  key={advantage.title}
                  className="rounded-3xl bg-white p-7 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C9EBD3] text-[#206644]">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-[#163E30]">{advantage.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">{advantage.description}</p>
                  <p className="mt-5 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#206644]">
                    <Check size={14} strokeWidth={2} />
                    Проверено временем
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
