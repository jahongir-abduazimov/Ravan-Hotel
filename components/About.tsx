'use client';

import { useTranslation } from '@/providers/TranslationProvider';

export default function About() {
  const { dictionary } = useTranslation();
  const features = dictionary.about.features;

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80')",
              }}
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              {dictionary.about.title}
            </h2>
            <div className="w-20 h-1 bg-[#F89100] mb-6" />
            <p className="text-lg text-gray-600 mb-4 leading-relaxed">
              {dictionary.about.descriptionOne}
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {dictionary.about.descriptionTwo}
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              {features.map((feature) => (
                <div className="flex items-start space-x-4" key={feature.title}>
                  <div className="bg-[#F89100] rounded-full p-3">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{feature.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
