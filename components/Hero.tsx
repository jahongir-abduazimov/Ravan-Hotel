"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/providers/TranslationProvider";
import { formatCount } from "@/lib/i18n/utils";

export default function Hero() {
  const router = useRouter();
  const { locale, dictionary } = useTranslation();

  const formatDate = (date: Date) => date.toISOString().split("T")[0];

  const getToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return formatDate(today);
  };

  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return formatDate(tomorrow);
  };

  const [checkIn, setCheckIn] = useState(getToday());
  const [checkOut, setCheckOut] = useState(getTomorrow());
  const [guests, setGuests] = useState(1);

  const getMinCheckOutDate = (date?: string) => {
    const effectiveCheckIn = date ?? checkIn;
    if (!effectiveCheckIn) {
      return getToday();
    }
    const checkInDate = new Date(effectiveCheckIn);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    checkInDate.setHours(0, 0, 0, 0);

    if (checkInDate.getTime() === today.getTime()) {
      return getTomorrow();
    }

    checkInDate.setDate(checkInDate.getDate() + 1);
    return formatDate(checkInDate);
  };

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    const minCheckout = getMinCheckOutDate(value);
    if (!checkOut || new Date(checkOut) <= new Date(value)) {
      setCheckOut(minCheckout);
    }
  };

  const handleCheckOutChange = (value: string) => {
    setCheckOut(value);
  };

  const guestOptions = [1, 2, 3];

  const handleSearch = () => {
    if (checkIn && checkOut) {
      const params = new URLSearchParams({
        checkIn,
        checkOut,
        guests: guests.toString(),
      });
      router.push(`/${locale}/rooms?${params.toString()}`);
    } else {
      alert(dictionary.hero.searchAlert);
    }
  };

  const guestLabel = (count: number) => formatCount(count, dictionary.bookingModal.units.guests);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-r from-[#F89100] to-[#ffa533] overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/50 z-10" />
      <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('/img/hero-bg.webp')]" />

      <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center text-white pt-32 pb-20">
        <div className="mb-12 md:mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            {dictionary.hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-4 font-light">
            {dictionary.hero.subtitle}
          </p>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            {dictionary.hero.description}
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {dictionary.hero.bookingTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="flex flex-col">
              <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                {dictionary.hero.checkIn}
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(event) => handleCheckInChange(event.target.value)}
                min={getToday()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] text-gray-900 bg-white cursor-pointer"
              />
            </div>
            <div className="flex flex-col">
              <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                {dictionary.hero.checkOut}
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(event) => handleCheckOutChange(event.target.value)}
                min={getMinCheckOutDate()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] text-gray-900 bg-white cursor-pointer"
              />
            </div>
            <div className="flex flex-col">
              <label className="block text-gray-700 text-sm font-medium mb-2 text-left">
                {dictionary.hero.guests}
              </label>
              <select
                value={guests}
                onChange={(event) => setGuests(Number(event.target.value))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] text-gray-900 bg-white appearance-none cursor-pointer"
              >
                {guestOptions.map((count) => (
                  <option key={count} value={count}>
                    {guestLabel(count)}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col">
              <button
                onClick={handleSearch}
                className="w-full bg-[#F89100] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#d67d00] transition-colors shadow-lg cursor-pointer whitespace-nowrap"
              >
                {dictionary.hero.search}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
