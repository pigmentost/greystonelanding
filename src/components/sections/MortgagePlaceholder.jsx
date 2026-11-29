'use client';

import { ArrowRight, Percent, Wallet, CalendarDays, Landmark } from 'lucide-react';
import { mortgage } from '@/data/greystoneData';
import { useModal } from '@/context/ModalContext';

const facts = [
  { icon: Percent, label: 'Ставка в примере', value: mortgage?.rate ?? '—' },
  { icon: Wallet, label: 'Стоимость дома', value: mortgage?.amountRange ?? '—' },
  { icon: CalendarDays, label: 'Срок кредита', value: mortgage?.termRange ?? '—' },
  { icon: Landmark, label: 'Лимит в Татарстане', value: mortgage?.limit ?? '—' },
];

export default function MortgagePlaceholder() {
  const { openModal } = useModal();

  return (
    <section className="scroll-mt-20 bg-[#EFF7EF] py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
              {mortgage?.title ?? 'Ипотека на строительство дома'}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
              {mortgage?.description ?? 'Рассчитайте примерный ежемесячный платёж до выбора проекта.'}
            </p>

            <div className="mt-8 rounded-3xl bg-white p-7 shadow-sm">
              <p className="text-lg font-semibold text-[#163E30]">
                {mortgage?.program ?? 'Семейная ипотека'}
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                {mortgage?.programDescription ??
                  'Программа для семей с детьми на строительство частного дома.'}
              </p>

              <dl className="mt-7 grid gap-5 sm:grid-cols-2">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C9EBD3] text-[#206644]">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-stone-400">{label}</dt>
                      <dd className="mt-1 text-sm font-semibold text-[#163E30]">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                onClick={() => openModal('discuss')}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#206644] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#163E30]"
              >
                Подобрать платёж
                <ArrowRight size={17} strokeWidth={1.8} />
              </button>
              <p className="mt-5 text-xs leading-5 text-stone-400">
                {mortgage?.note ?? 'Условия и платёж уточняются банком.'}
              </p>
            </div>
          </div>

          <div className="relative">
            <div
              id="bank-mortgage-widget"
              aria-label="Контейнер для виджета банка"
              className="flex min-h-[440px] items-center justify-center rounded-3xl bg-[#163E30] p-8 shadow-inner lg:min-h-[560px]"
            >
              {/* Сюда вставляется скрипт банка: замените содержимое контейнера на код виджета банка. */}
              <div className="text-center text-white/60">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 text-white/80">
                  <Landmark size={24} strokeWidth={1.5} />
                </div>
                <p className="mt-4 text-lg font-medium text-white/90">Виджет банка</p>
                <p className="mt-2 text-sm">Место подключения расчёта ипотеки</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
