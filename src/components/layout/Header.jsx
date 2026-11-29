'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { company, navigation } from '@/data/greystoneData';
import { useModal } from '@/context/ModalContext';

export default function Header() {
  const { openModal } = useModal();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-6 px-5 lg:px-10">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="GREYSTONE — наверх">
          <span className="text-xl font-bold tracking-[0.16em] text-[#163E30] sm:text-2xl">
            GREYSTONE
          </span>
          <span className="hidden text-[11px] leading-tight text-stone-500 xl:block">
            строительство
            <br />
            кирпичных домов
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Основная навигация">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-stone-700 transition-colors hover:text-[#206644]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden text-right md:block">
            <a
              href={`tel:${company.phoneHref}`}
              className="block text-base font-semibold text-[#163E30] transition-colors hover:text-[#206644]"
            >
              {company.phone}
            </a>
            <span className="text-xs text-stone-500">Telegram или MAX</span>
          </div>

          <button
            type="button"
            onClick={() => openModal('discuss')}
            className="hidden rounded-full bg-[#206644] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#163E30] sm:inline-flex"
          >
            Обсудить проект
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#163E30] transition-colors hover:bg-stone-100 lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-stone-100 bg-white px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-stone-700 transition-colors hover:bg-stone-50 hover:text-[#206644]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={`tel:${company.phoneHref}`}
            className="mt-4 block px-3 text-lg font-semibold text-[#163E30]"
          >
            {company.phone}
          </a>
          <span className="block px-3 text-xs text-stone-500">Telegram или MAX</span>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openModal('discuss');
            }}
            className="mt-4 w-full rounded-full bg-[#206644] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#163E30]"
          >
            Обсудить проект
          </button>
        </div>
      )}
    </header>
  );
}
