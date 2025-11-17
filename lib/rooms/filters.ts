export interface DerivedFilters {
  checkIn?: string;
  checkOut?: string;
  guests?: number | null;
}

/** Formats a Date object into the yyyy-mm-dd string expected by date inputs. */
export function formatDateToInput(date: Date): string {
  return date.toISOString().split('T')[0] ?? '';
}

/** Normalizes a provided date string, falling back to a default date when necessary. */
export function normalizeDate(value: string | undefined, fallback?: Date): string {
  if (!value) {
    return fallback ? formatDateToInput(fallback) : '';
  }
  return value;
}

/**
 * Computes the base set of filters applied to the rooms listing page, making sure
 * the check-out date is always after the check-in date and defaulting to one guest.
 */
export function buildDefaultFilters(filters: DerivedFilters) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkIn = normalizeDate(filters.checkIn, today);

  const initialCheckOut = (() => {
    if (filters.checkOut) {
      const checkInDate = new Date(checkIn);
      const checkOutDate = new Date(filters.checkOut);
      if (checkOutDate <= checkInDate) {
        checkInDate.setDate(checkInDate.getDate() + 1);
        return formatDateToInput(checkInDate);
      }
      return filters.checkOut;
    }
    const fallback = new Date(checkIn);
    fallback.setDate(fallback.getDate() + 1);
    return formatDateToInput(fallback);
  })();

  return {
    checkIn,
    checkOut: initialCheckOut,
    guests: filters.guests ?? 1,
  };
}

/** Ensures the minimum check-out date is always at least one day after check-in. */
export function computeMinimumCheckout(checkIn: string): string {
  if (!checkIn) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    return formatDateToInput(tomorrow);
  }
  const checkInDate = new Date(checkIn);
  checkInDate.setDate(checkInDate.getDate() + 1);
  checkInDate.setHours(0, 0, 0, 0);
  return formatDateToInput(checkInDate);
}

/**
 * Derives the initial filters from URL search parameters on the server so that the
 * client component can hydrate with a consistent state.
 */
export function extractFiltersFromSearchParams(
  params: Record<string, string | string[] | undefined>,
): DerivedFilters {
  const checkInValue = params.checkIn;
  const checkOutValue = params.checkOut;
  const guestsValue = params.guests;

  const checkIn = Array.isArray(checkInValue) ? checkInValue[0] : checkInValue;
  const checkOut = Array.isArray(checkOutValue) ? checkOutValue[0] : checkOutValue;
  const guestsRaw = Array.isArray(guestsValue) ? guestsValue[0] : guestsValue;

  const guests = guestsRaw ? Number.parseInt(guestsRaw, 10) : null;

  return {
    checkIn: checkIn ?? undefined,
    checkOut: checkOut ?? undefined,
    guests: Number.isNaN(guests) ? null : guests,
  };
}
