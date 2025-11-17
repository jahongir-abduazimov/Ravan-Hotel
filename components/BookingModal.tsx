"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "@/providers/TranslationProvider";
import type { RoomDictionaryItem } from "@/lib/i18n/dictionaries";
import { applyTemplate, formatCount } from "@/lib/i18n/utils";

interface InitialBookingData {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoomId?: number | null;
  initialData?: InitialBookingData;
}

interface BookingFormData {
  checkIn: string;
  checkOut: string;
  guests: number;
  roomType: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

interface DefaultFormDataParams {
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  roomType?: string;
}

const MAX_GUESTS = 3;
const GUEST_OPTIONS = Array.from({ length: MAX_GUESTS }, (_, index) => index + 1);
const TELEGRAM_BOT_TOKEN = "7952175473:AAEigMf5LeWm6GHpltRs5Hz6WZONc-XCJ-Q";
const TELEGRAM_CHAT_ID = "5050378120";

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  result.setHours(0, 0, 0, 0);
  return result;
}

function parseDate(value: string): Date {
  const segments = value.split("-").map(Number);
  if (segments.length === 3 && segments.every((segment) => !Number.isNaN(segment))) {
    const [year, month, day] = segments;
    return new Date(year, (month ?? 1) - 1, day ?? 1);
  }
  return new Date(value);
}

function buildDefaultFormData(params: DefaultFormDataParams = {}): BookingFormData {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const resolvedCheckIn = params.checkIn?.trim() ? params.checkIn : formatDate(today);
  const baseCheckInDate = params.checkIn?.trim() ? parseDate(params.checkIn) : today;
  const resolvedCheckOut = params.checkOut?.trim()
    ? params.checkOut
    : formatDate(addDays(baseCheckInDate, 1));

  const safeGuestCount = (() => {
    const requestedGuests = params.guests ?? 1;
    if (requestedGuests < 1) return 1;
    if (requestedGuests > MAX_GUESTS) return MAX_GUESTS;
    return requestedGuests;
  })();

  return {
    checkIn: resolvedCheckIn,
    checkOut: resolvedCheckOut,
    guests: safeGuestCount,
    roomType: params.roomType ?? "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  };
}

function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const diffTime = checkOutDate.getTime() - checkInDate.getTime();
  return Math.max(Math.ceil(diffTime / (1000 * 60 * 60 * 24)), 0);
}

function buildTelegramMessage(
  bookingData: BookingFormData,
  selectedRoom: RoomDictionaryItem | undefined,
  nights: number,
  totalPrice: number,
): string {
  const guestLabel = bookingData.guests === 1 ? "guest" : "guests";

  return [
    "<b>🛎️ New booking request</b>",
    "",
    `<b>🗓 Check-in:</b> ${bookingData.checkIn}`,
    `<b>🏁 Check-out:</b> ${bookingData.checkOut}`,
    `<b>👥 Guests:</b> ${bookingData.guests} ${guestLabel}`,
    selectedRoom
      ? `<b>🏨 Room:</b> ${selectedRoom.title} ($${selectedRoom.price}/night)`
      : "<b>🏨 Room:</b> Not selected",
    nights > 0 ? `<b>🌙 Nights:</b> ${nights}` : "",
    totalPrice > 0 ? `<b>💳 Total:</b> $${totalPrice}` : "",
    "",
    `<b>👤 Guest:</b> ${bookingData.firstName} ${bookingData.lastName}`,
    bookingData.email ? `<b>✉️ Email:</b> ${bookingData.email}` : "",
    bookingData.phone ? `<b>📞 Phone:</b> ${bookingData.phone}` : "",
    bookingData.specialRequests
      ? "\n<b>📝 Special requests:</b>\n" + bookingData.specialRequests
      : "\n<b>📝 Special requests:</b> None",
  ]
    .filter(Boolean)
    .join("\n");
}

async function sendBookingToTelegram(
  bookingData: BookingFormData,
  rooms: RoomDictionaryItem[],
) {
  const selectedRoom = rooms.find((room) => room.id === parseInt(bookingData.roomType, 10));
  const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
  const totalPrice = selectedRoom && nights > 0 ? selectedRoom.price * nights : 0;

  const message = buildTelegramMessage(bookingData, selectedRoom, nights, totalPrice);

  const response = await fetch(
    `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: "HTML",
      }),
    },
  );

  if (!response.ok) {
    const errorMessage = `Telegram API error: ${response.status} ${response.statusText}`;
    throw new Error(errorMessage);
  }
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedRoomId,
  initialData,
}: BookingModalProps) {
  const { dictionary } = useTranslation();
  const rooms = dictionary.roomsData;
  const roomsDictionary = dictionary.rooms;
  const [formData, setFormData] = useState<BookingFormData>(() =>
    buildDefaultFormData({
      checkIn: initialData?.checkIn,
      checkOut: initialData?.checkOut,
      guests: initialData?.guests,
      roomType: selectedRoomId?.toString(),
    }),
  );
  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const wasOpenRef = useRef(false);
  useEffect(() => {
    setIsClient(true);
  }, []);


  const bookingDictionary = dictionary.bookingModal;

  const currentRoomOptions = useMemo(
    () => rooms.map((room) => ({ value: room.id.toString(), label: room })),
    [rooms],
  );

  useEffect(() => {
    if (selectedRoomId) {
      setFormData((prev) => ({
        ...prev,
        roomType: selectedRoomId.toString(),
      }));
    }
  }, [selectedRoomId]);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      setFormData(
        buildDefaultFormData({
          checkIn: initialData?.checkIn,
          checkOut: initialData?.checkOut,
          guests: initialData?.guests,
          roomType: selectedRoomId?.toString(),
        }),
      );
    }
    wasOpenRef.current = isOpen;
  }, [isOpen, initialData, selectedRoomId]);

  useEffect(() => {
    if (isOpen) {
      setIsSuccessModalVisible(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "guests" ? parseInt(value, 10) || 1 : value,
    }));

    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }

    if (name === "email" && value.trim()) {
      setErrors((prev) => ({
        ...prev,
        phone: undefined,
      }));
    }

    if (name === "phone" && value.trim()) {
      setErrors((prev) => ({
        ...prev,
        email: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.checkIn) {
      newErrors.checkIn = bookingDictionary.validation.missingCheckIn;
    } else {
      const checkInDate = new Date(formData.checkIn);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (checkInDate < today) {
        newErrors.checkIn = bookingDictionary.validation.pastCheckIn;
      }
    }

    if (!formData.checkOut) {
      newErrors.checkOut = bookingDictionary.validation.missingCheckOut;
    } else if (formData.checkIn) {
      const checkInDate = new Date(formData.checkIn);
      const checkOutDate = new Date(formData.checkOut);
      if (checkOutDate <= checkInDate) {
        newErrors.checkOut = bookingDictionary.validation.invalidCheckOut;
      }
    }

    if (!formData.roomType) {
      newErrors.roomType = bookingDictionary.validation.missingRoomType;
    }

    if (!formData.firstName.trim()) {
      newErrors.firstName = bookingDictionary.validation.missingFirstName;
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = bookingDictionary.validation.missingLastName;
    }

    const hasEmail = formData.email.trim();
    const hasPhone = formData.phone.trim();

    if (!hasEmail && !hasPhone) {
      newErrors.email = bookingDictionary.validation.emailOrPhoneRequired;
      newErrors.phone = bookingDictionary.validation.emailOrPhoneRequired;
    } else {
      if (hasEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = bookingDictionary.validation.invalidEmail;
      }
      if (
        hasPhone &&
        !/^\+?[0-9]{9,15}$/.test(formData.phone.replace(/\s/g, ""))
      ) {
        newErrors.phone = bookingDictionary.validation.invalidPhone;
      }
    }

    if (formData.guests < 1 || formData.guests > MAX_GUESTS) {
      newErrors.guests = applyTemplate(bookingDictionary.validation.guestsOutOfRange, {
        max: MAX_GUESTS.toString(),
      });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await sendBookingToTelegram(formData, rooms);

      setFormData(
        buildDefaultFormData({
          roomType: "",
        }),
      );

      setIsSuccessModalVisible(true);
      onClose();
    } catch (error) {
      console.error("Booking error:", error);
      alert(
        `${bookingDictionary.alerts.submissionError}${error instanceof Error ? `\n${error.message}` : ""
        }`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessModalClose = () => {
    setIsSuccessModalVisible(false);
  };

  const getMinDate = () => formatDate(new Date());

  const getMinCheckOutDate = () => {
    if (formData.checkIn) {
      const checkInDate = parseDate(formData.checkIn);
      return formatDate(addDays(checkInDate, 1));
    }
    return formatDate(addDays(new Date(), 1));
  };

  const nights = calculateNights(formData.checkIn, formData.checkOut);
  const selectedRoom = rooms.find((room) => room.id === parseInt(formData.roomType, 10));
  const total = selectedRoom && nights > 0 ? selectedRoom.price * nights : 0;

  if (!isClient) {
    return null;
  }

  return createPortal(
    <>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 transition-opacity"
            onClick={onClose}
          />

          <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                {bookingDictionary.title}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-800 transition-colors p-2 rounded-full hover:bg-gray-100 cursor-pointer"
                aria-label={bookingDictionary.closeAriaLabel}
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

            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="checkIn"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.checkInLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="checkIn"
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleChange}
                    min={getMinDate()}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 bg-white ${errors.checkIn ? "border-red-500" : "border-gray-300"
                      }`}
                  />
                  {errors.checkIn && (
                    <p className="mt-1 text-sm text-red-500">{errors.checkIn}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkOut"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.checkOutLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    id="checkOut"
                    name="checkOut"
                    value={formData.checkOut}
                    onChange={handleChange}
                    min={getMinCheckOutDate()}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 bg-white ${errors.checkOut ? "border-red-500" : "border-gray-300"
                      }`}
                  />
                  {errors.checkOut && (
                    <p className="mt-1 text-sm text-red-500">{errors.checkOut}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="guests"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.guestsLabel} <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 bg-white ${errors.guests ? "border-red-500" : "border-gray-300"
                      }`}
                  >
                    {GUEST_OPTIONS.map((count) => (
                      <option key={count} value={count}>
                        {formatCount(count, bookingDictionary.units.guests)}
                      </option>
                    ))}
                  </select>
                  {errors.guests && (
                    <p className="mt-1 text-sm text-red-500">{errors.guests}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="roomType"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.roomTypeLabel} <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="roomType"
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 bg-white ${errors.roomType ? "border-red-500" : "border-gray-300"
                      }`}
                  >
                    <option value="">{bookingDictionary.selectRoomPlaceholder}</option>
                    {currentRoomOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label.title} - ${option.label.price}{roomsDictionary.priceSuffix}
                      </option>
                    ))}
                  </select>
                  {errors.roomType && (
                    <p className="mt-1 text-sm text-red-500">{errors.roomType}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.firstNameLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 placeholder:text-gray-500 ${errors.firstName ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder={bookingDictionary.firstNameLabel}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.lastNameLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 placeholder:text-gray-500 ${errors.lastName ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder={bookingDictionary.lastNameLabel}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.emailLabel}{' '}
                    {!formData.phone.trim() && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 placeholder:text-gray-500 ${errors.email ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    {bookingDictionary.phoneLabel}{' '}
                    {!formData.email.trim() && <span className="text-red-500">*</span>}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 placeholder:text-gray-500 ${errors.phone ? "border-red-500" : "border-gray-300"
                      }`}
                    placeholder="+998 90 123 45 67"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="specialRequests"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  {bookingDictionary.specialRequestsLabel}
                </label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F89100] transition-colors text-gray-900 placeholder:text-gray-500"
                  placeholder={bookingDictionary.specialRequestsPlaceholder}
                />
              </div>

              {total > 0 && selectedRoom && (
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">{bookingDictionary.summary.nightsLabel}:</span>
                    <span className="font-semibold text-gray-900">
                      {formatCount(nights, bookingDictionary.units.nights)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700">{bookingDictionary.summary.nightlyRateLabel}:</span>
                    <span className="font-semibold text-gray-900">${selectedRoom.price}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-gray-300">
                    <span className="text-lg font-bold text-gray-800">{bookingDictionary.summary.totalLabel}:</span>
                    <span className="text-xl font-bold text-[#F89100]">${total}</span>
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  {bookingDictionary.cancel}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-6 py-3 bg-[#F89100] text-white rounded-lg font-semibold hover:bg-[#d67d00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? bookingDictionary.submitting : bookingDictionary.submit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isSuccessModalVisible && (
        <div className="fixed inset-0 z-110 flex items-center justify-center bg-black/40 px-4">
          <div className="max-w-md w-full bg-white border border-gray-200 rounded-2xl shadow-xl p-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
              <svg
                className="h-10 w-10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {bookingDictionary.successTitle}
            </h3>
            <p className="text-gray-600 mb-6">
              {bookingDictionary.successMessage}
            </p>
            <button
              type="button"
              onClick={handleSuccessModalClose}
              className="w-full px-6 py-3 bg-[#F89100] text-white rounded-lg font-semibold hover:bg-[#d67d00] transition-colors cursor-pointer"
            >
              {bookingDictionary.successCta}
            </button>
          </div>
        </div>
      )}
    </>,
    document.body,
  );
}
