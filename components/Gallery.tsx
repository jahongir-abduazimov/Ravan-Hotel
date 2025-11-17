'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useTranslation } from '@/providers/TranslationProvider';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
    alt: 'Hotel lobby',
    categoryKey: 'interior' as const,
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80',
    alt: 'Hotel room',
    categoryKey: 'rooms' as const,
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80',
    alt: 'Suite room',
    categoryKey: 'rooms' as const,
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80',
    alt: 'Deluxe room',
    categoryKey: 'rooms' as const,
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
    alt: 'Restaurant',
    categoryKey: 'amenities' as const,
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80',
    alt: 'Pool area',
    categoryKey: 'amenities' as const,
  },
];

type CategoryKey = (typeof galleryImages)[number]['categoryKey'];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { dictionary } = useTranslation();

  const categoryLabel = (key: CategoryKey) => dictionary.gallery.categoryLabels[key];

  const selected = selectedImage
    ? galleryImages.find((image) => image.id === selectedImage)
    : null;

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {dictionary.gallery.title}
          </h2>
          <div className="w-20 h-1 bg-[#F89100] mx-auto mb-4" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {dictionary.gallery.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(image.id)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundImage: `url('${image.src}')` }}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-[#F89100] px-3 py-1 rounded-full text-sm font-semibold">
                  {categoryLabel(image.categoryKey)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-[#F89100] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#d67d00] transition-colors shadow-lg cursor-pointer">
            {dictionary.gallery.viewAllButton}
          </button>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl max-h-[90vh]">
            <div className="relative w-full h-full" style={{ maxWidth: '90vw', maxHeight: '90vh' }}>
              <Image
                src={selected.src}
                alt={selected.alt}
                width={1280}
                height={720}
                className="h-auto w-full rounded-lg object-contain"
                priority
              />
            </div>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-colors cursor-pointer"
              aria-label={dictionary.gallery.modalCloseLabel}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
