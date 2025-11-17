'use client';

import { useTranslation } from '@/providers/TranslationProvider';

export default function Amenities() {
  const { dictionary } = useTranslation();
  const amenities = dictionary.amenities.items;

  return (
    <section id="amenities" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {dictionary.amenities.title}
          </h2>
          <div className="w-20 h-1 bg-[#F89100] mx-auto mb-4" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {dictionary.amenities.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((amenity) => (
            <div
              key={amenity.title}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center"
            >
              <div className="text-5xl mb-4">{amenity.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{amenity.title}</h3>
              <p className="text-gray-600 text-sm">{amenity.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {dictionary.amenities.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold text-[#F89100] mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
