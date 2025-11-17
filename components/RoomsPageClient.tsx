'use client';

import { useEffect, useMemo, useState, startTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Rooms from '@/components/Rooms';
import Footer from '@/components/Footer';
import { useTranslation } from '@/providers/TranslationProvider';
import { formatCount } from '@/lib/i18n/utils';
import {
  buildDefaultFilters,
  computeMinimumCheckout,
  DerivedFilters,
  extractFiltersFromSearchParams,
  formatDateToInput,
} from '@/lib/rooms/filters';

interface RoomsPageClientProps {
  initialFilters: DerivedFilters;
}

export default function RoomsPageClient({ initialFilters }: RoomsPageClientProps) {
  const { locale, dictionary } = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();

  const defaults = useMemo(() => buildDefaultFilters(initialFilters), [initialFilters]);

  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [guests, setGuests] = useState(defaults.guests);

  const today = useMemo(() => {
    const current = new Date();
    current.setHours(0, 0, 0, 0);
    return formatDateToInput(current);
  }, []);

  useEffect(() => {
    const paramsObject: Record<string, string | undefined> = {};
    searchParams.forEach((value, key) => {
      paramsObject[key] = value;
    });

    const extracted = extractFiltersFromSearchParams(paramsObject);
    startTransition(() => {
      if (extracted.checkIn) {
        setCheckIn(extracted.checkIn);
      }
      if (extracted.checkOut) {
        setCheckOut(extracted.checkOut);
      }
      if (typeof extracted.guests === 'number') {
        setGuests(extracted.guests);
      }
    });
  }, [searchParams]);

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    const minCheckout = computeMinimumCheckout(value);
    if (!checkOut || new Date(checkOut) <= new Date(value)) {
      setCheckOut(minCheckout);
    }
  };

  const handleCheckOutChange = (value: string) => {
    setCheckOut(value);
  };

  const handleSearch = () => {
    if (checkIn && checkOut) {
      const params = new URLSearchParams({
        checkIn,
        checkOut,
        guests: guests.toString(),
      });
      router.push(`/${locale}/rooms?${params.toString()}`);
    } else {
      alert(dictionary.roomsPage.validationMessage);
    }
  };

  const guestOptions = [1, 2, 3];

  return (
    <main className="relative min-h-screen bg-white">
      <div className="absolute inset-x-0 top-0 h-96 bg-linear-to-r from-[#0B284E] via-[#132F63] to-[#1a3980] bg-[url('/img/hero-bg.webp')] bg-cover bg-bottom" aria-hidden="true" />
      <Header />
      <div className="relative z-10 pt-20">
        <div className="pb-12 pt-10">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="mx-auto max-w-4xl rounded-2xl bg-white/95 p-6 shadow-2xl backdrop-blur-sm md:p-8">
              <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
                {dictionary.roomsPage.bookingTitle}
              </h2>
              <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-4">
                <div className="flex flex-col">
                  <label className="mb-2 text-left text-sm font-medium text-gray-700">
                    {dictionary.roomsPage.filterCheckInLabel}
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(event) => handleCheckInChange(event.target.value)}
                    min={today}
                    className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F89100]"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-left text-sm font-medium text-gray-700">
                    {dictionary.roomsPage.filterCheckOutLabel}
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(event) => handleCheckOutChange(event.target.value)}
                    min={computeMinimumCheckout(checkIn)}
                    className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F89100]"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="mb-2 text-left text-sm font-medium text-gray-700">
                    {dictionary.roomsPage.filterGuestsLabel}
                  </label>
                  <select
                    value={guests}
                    onChange={(event) => setGuests(Number(event.target.value))}
                    className="w-full cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#F89100]"
                  >
                    {guestOptions.map((number) => (
                      <option key={number} value={number}>
                        {formatCount(number, dictionary.bookingModal.units.guests)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col">
                  <button
                    onClick={handleSearch}
                    className="w-full whitespace-nowrap rounded-lg bg-[#F89100] px-6 py-3 font-semibold text-white shadow-lg transition-colors hover:bg-[#d67d00]"
                  >
                    {dictionary.roomsPage.searchButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Rooms filterParams={{ checkIn, checkOut, guests }} />
      </div>
      <Footer />
    </main>
  );
}
