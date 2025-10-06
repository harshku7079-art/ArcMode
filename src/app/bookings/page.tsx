"use client";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { readBookings, removeBookingById } from "../../lib/storage";
import { getClassById } from "../../lib/data";
import { useEffect, useState } from "react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState(readBookings());

  useEffect(() => {
    setBookings(readBookings());
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">My bookings</h1>
        {bookings.length === 0 ? (
          <p className="mt-6 opacity-80">No bookings yet.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {bookings.map((b) => {
              const session = getClassById(b.classId);
              return (
                <li key={b.id} className="rounded-xl border border-black/10 dark:border-white/10 p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{session?.title ?? b.classId}</p>
                    <p className="text-sm opacity-80">Booked on {new Date(b.createdAtIso).toLocaleString()}</p>
                  </div>
                  <button
                    className="px-3 py-1.5 rounded-full text-sm bg-black text-white dark:bg-white dark:text-black"
                    onClick={() => {
                      removeBookingById(b.id);
                      setBookings((prev) => prev.filter((x) => x.id !== b.id));
                    }}
                  >
                    Cancel
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </main>
      <Footer />
    </div>
  );
}


