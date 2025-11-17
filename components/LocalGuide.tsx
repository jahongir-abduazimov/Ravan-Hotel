'use client';

import { useTranslation } from '@/providers/TranslationProvider';
import { getLocalGuideContent } from '@/lib/seo/content';

export default function LocalGuide() {
  const { locale } = useTranslation();
  const guide = getLocalGuideContent(locale);

  return (
    <section id="location" className="bg-white py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wide text-[#F89100]">
              {guide.subtitle}
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              {guide.title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              {guide.intro}
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {guide.highlights.map((highlight) => (
                <article
                  key={highlight.title}
                  className="rounded-2xl border border-gray-100 bg-white p-6 shadow-lg transition-transform hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {highlight.title}
                    </h3>
                    <span className="rounded-full bg-[#0B284E]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0B284E]">
                      {highlight.distance}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {highlight.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-[#0B284E] p-8 text-white shadow-2xl">
            <h3 className="text-2xl font-semibold">{guide.tipsTitle}</h3>
            <ul className="mt-6 space-y-4">
              {guide.tips.map((tip) => (
                <li key={tip.title} className="rounded-2xl bg-white/10 p-4">
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#F89100]">
                    {tip.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {tip.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl bg-white/10 p-6">
              <p className="text-sm text-white/80">{guide.ctaDescription}</p>
              <a
                href={guide.ctaHref}
                className="mt-4 inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0B284E] transition-colors hover:bg-[#F89100] hover:text-white"
              >
                {guide.ctaLabel}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
