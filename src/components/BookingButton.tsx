"use client";
import { useState } from "react";
import { addBooking } from "../lib/storage";
import type { ClassSession, Booking } from "../lib/data";

export function BookingButton({ session, user }: { session: ClassSession; user: { name: string; email: string } }) {
  const [status, setStatus] = useState<"idle" | "booked">("idle");

  const onBook = () => {
    const booking: Booking = {
      id: `${session.id}-${Date.now()}`,
      classId: session.id,
      userName: user.name,
      userEmail: user.email,
      createdAtIso: new Date().toISOString(),
    };
    addBooking(booking);
    setStatus("booked");
  };

  return (
    <button
      onClick={onBook}
      disabled={status === "booked"}
      className="px-4 py-2 rounded-full bg-black text-white dark:bg-white dark:text-black disabled:opacity-60"
    >
      {status === "booked" ? "Booked" : "Book Now"}
    </button>
  );
}


