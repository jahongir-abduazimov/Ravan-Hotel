'use client';

import { useState } from 'react';
import { useTranslation } from '@/providers/TranslationProvider';
import { getFaqContent } from '@/lib/seo/content';

export default function Faq() {
  const { locale } = useTranslation();
  const faq = getFaqContent(locale);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <section id="faq" className="bg-gray-50 py-20 max-w-7xl mx-auto">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-[#F89100]">
            {faq.subtitle}
          </span>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            {faq.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            {faq.description}
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faq.items.map((item) => {
            const isOpen = openQuestion === item.question;
            return (
              <article
                key={item.question}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-shadow hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenQuestion(isOpen ? null : item.question)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-xl font-bold transition-transform ${
                      isOpen ? 'rotate-45 bg-[#F89100] text-white' : 'text-[#F89100]'
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-gray-100 bg-gray-50 px-6 py-5 text-base leading-relaxed text-gray-700">
                    {item.answer}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
