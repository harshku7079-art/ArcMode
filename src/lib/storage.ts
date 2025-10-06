import type { Booking } from "./data";

const BOOKINGS_KEY = "arcmode.bookings.v1";

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function readBookings(): Booking[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function writeBookings(bookings: Booking[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function addBooking(newBooking: Booking): void {
  const current = readBookings();
  writeBookings([newBooking, ...current]);
}

export function removeBookingById(bookingId: string): void {
  const current = readBookings();
  writeBookings(current.filter((b) => b.id !== bookingId));
}


