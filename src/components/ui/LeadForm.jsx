'use client';

import Script from 'next/script';

const YANDEX_FORM_ID = '6b0c0ceeba5f02320e7ff0a7';

export default function LeadForm({
  description = 'Оставьте контакты — мы свяжемся с вами в ближайшее время.',
}) {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl">
      <Script src="https://forms.yandex.ru/_static/embed.js" strategy="afterInteractive" />

      {description && <p className="mb-4 text-sm leading-6 text-stone-600">{description}</p>}

      <iframe
        src={`https://forms.yandex.ru/u/${YANDEX_FORM_ID}?iframe=1`}
        name={`ya-form-${YANDEX_FORM_ID}`}
        title="Форма заявки GREYSTONE"
        frameBorder="0"
        width="100%"
        className="block w-full min-h-[380px] border-0"
      />
    </div>
  );
}
