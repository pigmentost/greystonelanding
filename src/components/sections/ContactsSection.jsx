'use client';

import { ArrowRight, Check, Clock, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { company, contacts } from '@/data/greystoneData';
import LeadForm from '@/components/ui/LeadForm';

export default function ContactsSection() {
  return (
    <section id="contacts" className="scroll-mt-20 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#163E30] sm:text-4xl lg:text-5xl">
              {contacts?.title ?? 'Остались вопросы?'}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
              {contacts?.description ??
                'Приглашаем в офис или на онлайн-встречу. Оставьте имя и телефон, чтобы договориться о встрече.'}
            </p>

            <div className="mt-9 space-y-5">
              <a
                href={`tel:${company?.phoneHref ?? ''}`}
                className="flex items-start gap-4 group"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C9EBD3] text-[#206644] transition-colors group-hover:bg-[#206644] group-hover:text-white">
                  <Phone size={20} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-stone-400">
                    Телефон GREYSTONE
                  </span>
                  <span className="mt-1 block text-xl font-semibold text-[#163E30]">
                    {company?.phone ?? '+7 (917) 245-61-18'}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C9EBD3] text-[#206644]">
                  <MapPin size={20} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-stone-400">
                    Адрес офиса
                  </span>
                  <span className="mt-1 block text-base font-medium text-[#163E30]">
                    {contacts?.office ?? company?.address ?? 'Казань'}
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#C9EBD3] text-[#206644]">
                  <Clock size={20} strokeWidth={1.7} />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-stone-400">
                    График работы
                  </span>
                  <span className="mt-1 block text-base font-medium text-[#163E30]">
                    {company?.workHours ?? 'Ежедневно, 09:00–20:00'}
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={company?.telegram ?? 'https://t.me/'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#206644] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#163E30]"
              >
                <Send size={17} strokeWidth={1.8} />
                Telegram
              </a>
              <a
                href={company?.max ?? 'https://max.ru/'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#206644] px-6 py-3 text-sm font-medium text-[#163E30] transition-colors hover:bg-[#C9EBD3]"
              >
                <MessageCircle size={17} strokeWidth={1.8} />
                MAX
              </a>
            </div>

            <div className="mt-10 rounded-3xl bg-[#EFF7EF] p-7">
              <p className="text-base font-semibold text-[#163E30]">
                Что обсудим на встрече
              </p>
              <ul className="mt-4 space-y-3">
                {(contacts?.topics ?? []).map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-stone-600">
                    <Check size={17} strokeWidth={2} className="mt-0.5 shrink-0 text-[#206644]" />
                    {topic}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-full bg-[#163E30] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#206644]"
                >
                  {contacts?.ctaOffice ?? 'Записаться в офис'}
                  <ArrowRight size={16} strokeWidth={1.8} />
                </a>
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#163E30] transition-colors hover:bg-[#C9EBD3]"
                >
                  {contacts?.ctaSite ?? 'Приехать на стройку'}
                  <ArrowRight size={16} strokeWidth={1.8} />
                </a>
              </div>
            </div>
          </div>

          <div
            id="contact-form"
            className="scroll-mt-24 rounded-3xl bg-[#163E30] p-7 shadow-xl sm:p-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9EBD3]">
              Записаться на встречу
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
              Приглашаем в офис или на онлайн-встречу
            </h3>

            <div className="mt-8 rounded-2xl bg-white p-6 sm:p-7">
              <LeadForm
                description={contacts?.description}
                buttonLabel="Записаться на встречу"
                source="contacts"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
