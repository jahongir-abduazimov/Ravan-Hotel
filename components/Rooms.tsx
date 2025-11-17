'use client';

import { useMemo, useState } from 'react';
import BookingModal from './BookingModal';
import { useTranslation } from '@/providers/TranslationProvider';
import type { RoomDictionaryItem } from '@/lib/i18n/dictionaries';
import { applyTemplate, formatCount } from '@/lib/i18n/utils';

interface FilterParams {
  checkIn?: string;
  checkOut?: string;
  guests?: number | null;
}

interface RoomsProps {
  filterParams?: FilterParams;
}

function getAmenityIcon(amenity: string) {
  const normalized = amenity.toLowerCase();

  if (normalized.includes('wi-fi') || normalized.includes('wifi')) return '📶';
  if (normalized.includes('tv')) return '📺';
  if (normalized.includes('air') && normalized.includes('condition')) return '❄️';
  if (normalized.includes('konditsion')) return '❄️';
  if (normalized.includes('mini') && normalized.includes('bar')) return '🍾';
  if (normalized.includes('balcon')) return '🌅';
  if (normalized.includes('dush') || normalized.includes('shower')) return '🚿';
  if (normalized.includes('jakuzi') || normalized.includes('jacuzzi')) return '🛁';
  if (normalized.includes('yashash') || normalized.includes('living') || normalized.includes('lounge')) return '🛋️';
  if (normalized.includes('premium')) return '⭐';
  if (normalized.includes('spa')) return '💆';
  if (normalized.includes('fitness') || normalized.includes('fitnes')) return '🏋️';
  return '✨';
}

export default function Rooms({ filterParams }: RoomsProps = {}) {
  const { dictionary } = useTranslation();
  const rooms = dictionary.roomsData;
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);
  const [expandedRooms, setExpandedRooms] = useState<Set<number>>(new Set());
  const [currentImageIndex, setCurrentImageIndex] = useState<Record<number, number>>({});

  const filteredRooms = useMemo(() => {
    if (!filterParams?.guests) {
      return rooms;
    }
    return rooms.filter((room) => room.guests >= (filterParams.guests ?? 0));
  }, [filterParams, rooms]);

  const toggleExpand = (roomId: number) => {
    setExpandedRooms((previous) => {
      const next = new Set(previous);
      if (next.has(roomId)) {
        next.delete(roomId);
      } else {
        next.add(roomId);
      }
      return next;
    });
  };

  const renderFilterNotice = () => {
    if (!filterParams?.guests) {
      return null;
    }

    const formattedGuests = formatCount(
      filterParams.guests!,
      dictionary.bookingModal.units.guests,
    );

    return (
      <div className="mb-6 bg-[#F89100]/10 border border-[#F89100]/30 rounded-lg p-4">
        <p className="text-gray-700 text-sm">
          <span className="font-semibold">{dictionary.rooms.filterApplied}</span>{' '}
          {applyTemplate(dictionary.rooms.filterGuestsTemplate, {
            label: formattedGuests,
          })}
          {filterParams.checkIn && filterParams.checkOut && (
            <span className="ml-4">
              {applyTemplate(dictionary.rooms.filterDateRangeTemplate, {
                checkIn: filterParams.checkIn,
                checkOut: filterParams.checkOut,
              })}
            </span>
          )}
        </p>
      </div>
    );
  };

  const renderRoomCard = (room: RoomDictionaryItem) => {
    const isExpanded = expandedRooms.has(room.id);
    const images = room.images ?? [room.image];
    const currentIndex = currentImageIndex[room.id] ?? 0;
    const hasMultipleImages = images.length > 1;

    return (
      <div
        key={room.id}
        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group border border-gray-100"
      >
        <div className="relative h-56 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url('${images[currentIndex]}')` }}
          />

          {room.isPopular && (
            <div className="absolute top-3 left-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              {dictionary.rooms.popularBadge}
            </div>
          )}

          {hasMultipleImages && (
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1.5">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() =>
                    setCurrentImageIndex((prev) => ({ ...prev, [room.id]: index }))
                  }
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex ? 'bg-white w-6' : 'bg-white/50'
                  }`}
                  aria-label={`Image ${index + 1}`}
                />
              ))}
            </div>
          )}

          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {room.amenities.slice(0, 5).map((amenity, index) => (
              <div
                key={index}
                className="bg-white/90 backdrop-blur-sm rounded-full p-2 text-lg shadow-md"
                title={amenity}
              >
                {getAmenityIcon(amenity)}
              </div>
            ))}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="text-lg font-bold text-gray-800 leading-tight flex-1">
              {room.title}
            </h3>
            <button
              onClick={() => toggleExpand(room.id)}
              className="shrink-0 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center cursor-pointer"
              aria-label={
                isExpanded
                  ? dictionary.rooms.expandAriaLabel.collapse
                  : dictionary.rooms.expandAriaLabel.expand
              }
            >
              <svg
                className={`w-5 h-5 text-gray-600 transition-transform ${
                  isExpanded ? 'rotate-180' : ''
                }`}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="font-medium">
                {applyTemplate(dictionary.rooms.guestsLabelTemplate, {
                  count: room.guests.toString(),
                  label: formatCount(room.guests, dictionary.bookingModal.units.guests),
                })}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 4h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
              <span className="font-medium">{room.size}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              <span className="font-medium">
                {applyTemplate(dictionary.rooms.roomsCountLabelTemplate, {
                  count: (room.roomsCount ?? 1).toString(),
                  label: (room.roomsCount ?? 1).toString(),
                })}
              </span>
            </div>
          </div>

          {isExpanded && (
            <div className="mb-4 pt-4 border-t border-gray-200">
              <p className="text-gray-600 text-sm mb-3 leading-relaxed">{room.description}</p>
              <div className="mb-3">
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  {dictionary.rooms.detailsHeader}
                </p>
                <p className="text-sm text-gray-600">{room.beds}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">
                  {dictionary.rooms.amenitiesLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 px-2.5 py-1 rounded-md text-xs"
                    >
                      <span>{getAmenityIcon(amenity)}</span>
                      <span>{amenity}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-gray-500">{dictionary.rooms.priceLabel}</p>
                <p className="text-2xl font-bold text-[#F89100]">
                  ${room.price}
                  <span className="text-sm font-normal text-gray-600">
                    {dictionary.rooms.priceSuffix}
                  </span>
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setSelectedRoomId(room.id);
                setIsBookingModalOpen(true);
              }}
              className="w-full bg-[#F89100] text-white py-3 rounded-lg font-semibold hover:bg-[#d67d00] transition-colors cursor-pointer shadow-md hover:shadow-lg"
            >
              {dictionary.rooms.bookCta}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {dictionary.rooms.sectionTitle}
          </h2>
          <div className="w-20 h-1 bg-[#F89100] mx-auto mb-4" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {dictionary.rooms.sectionSubtitle}
          </p>
        </div>

        {renderFilterNotice()}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRooms.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-600 text-lg mb-4">
                {dictionary.rooms.noResultsTitle}
              </p>
              <p className="text-gray-500">{dictionary.rooms.noResultsSubtitle}</p>
            </div>
          ) : (
            filteredRooms.map((room) => renderRoomCard(room))
          )}
        </div>
      </div>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => {
          setIsBookingModalOpen(false);
          setSelectedRoomId(null);
        }}
        selectedRoomId={selectedRoomId}
      />
    </section>
  );
}
